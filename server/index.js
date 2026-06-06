import express from 'express';
import cors from 'cors';
import puppeteer from 'puppeteer';
import fs from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const app = express();
const PORT = 3001;

// Enable CORS from the Vite frontend
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.use(express.json());

// Load axe-core script source for browser injection
let axeSource = '';
try {
  const axePath = require.resolve('axe-core/axe.min.js');
  axeSource = fs.readFileSync(axePath, 'utf8');
} catch (err) {
  console.error("Failed to load axe-core script:", err);
}

// Clean target URL helper
const cleanUrl = (target) => {
  let urlStr = target.trim();
  if (!/^https?:\/\//i.test(urlStr)) {
    urlStr = 'https://' + urlStr;
  }
  return new URL(urlStr).toString();
};

// POST Endpoint for Accessibility Scan
app.post('/api/scan', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  let targetUrl = '';
  try {
    targetUrl = cleanUrl(url);
  } catch (err) {
    return res.status(400).json({ error: 'Invalid URL format. Please supply a valid domain (e.g. google.com).' });
  }

  console.log(`Starting accessibility audit for: ${targetUrl}`);

  let browser = null;
  try {
    // Launch headless chromium
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu'
      ]
    });

    const page = await browser.newPage();
    
    // Set custom user agent and viewport size
    await page.setUserAgent('AccessBridgeAuditor/1.0 (Headless Accessibility Scanner)');
    await page.setViewport({ width: 1280, height: 800 });

    // Navigate to target site with 30s timeout
    await page.goto(targetUrl, {
      waitUntil: 'networkidle2',
      timeout: 30000
    });

    // Inject axe-core library into browser DOM context
    await page.evaluate(axeSource);

    // Run accessibility scan against WCAG 2.1 Level AA criteria
    const axeResults = await page.evaluate(async () => {
      return await window.axe.run(document, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa']
        }
      });
    });

    await browser.close();
    browser = null;

    // Process and format the results
    const findings = [];
    let errorCount = 0;
    let warningCount = 0;
    let passCount = 0;

    // Helper to format WCAG criteria tags
    const formatWcagRule = (tags) => {
      const wcagTags = tags.filter(t => t.startsWith('wcag') && !isNaN(parseInt(t.replace('wcag', ''))));
      if (wcagTags.length > 0) {
        // Map common rule tags to standard descriptions
        const rule = wcagTags[0].replace('wcag', '');
        const formatted = rule.split('').join('.');
        return `WCAG ${formatted}`;
      }
      return 'WCAG 2.1 AA';
    };

    // 1. Process Violations (Errors)
    axeResults.violations.forEach((v, vIdx) => {
      v.nodes.forEach((n, nIdx) => {
        errorCount++;
        findings.push({
          id: `err-${v.id}-${nIdx}`,
          category: 'error',
          code: v.id.replace(/-/g, ' ').toUpperCase(),
          ruleId: v.id,
          desc: v.help,
          fix: n.failureSummary || `Fix elements matching selector: ${n.target.join(', ')}`,
          severity: v.impact === 'critical' || v.impact === 'serious' ? 'Critical' : 'Medium',
          wcag: formatWcagRule(v.tags),
          html: n.html || '',
          target: n.target || []
        });
      });
    });

    // 2. Process Incomplete Checks (Warnings)
    axeResults.incomplete.forEach((w, wIdx) => {
      w.nodes.forEach((n, nIdx) => {
        warningCount++;
        findings.push({
          id: `warn-${w.id}-${nIdx}`,
          category: 'warning',
          code: w.id.replace(/-/g, ' ').toUpperCase(),
          ruleId: w.id,
          desc: w.help,
          fix: n.failureSummary || 'Needs manual inspection of markup nodes.',
          severity: 'Medium',
          wcag: formatWcagRule(w.tags),
          html: n.html || '',
          target: n.target || []
        });
      });
    });

    // 3. Process Passed Checks
    axeResults.passes.forEach((p, pIdx) => {
      p.nodes.forEach((n, nIdx) => {
        passCount++;
        // Limit total passes in report to prevent payload overload
        if (passCount <= 30) {
          findings.push({
            id: `pass-${p.id}-${nIdx}`,
            category: 'pass',
            code: p.id.replace(/-/g, ' ').toUpperCase(),
            desc: p.help,
            fix: 'Rule successfully verified across DOM nodes.',
            severity: 'Passed',
            wcag: formatWcagRule(p.tags)
          });
        }
      });
    });

    // Calculate dynamic audit score
    const totalRules = errorCount + passCount;
    let score = 100;
    if (totalRules > 0) {
      score = Math.round((passCount / totalRules) * 100);
      // Cap a minimum score of 15 if violations exist to incentivize fixes
      if (errorCount > 0 && score > 98) {
        score = 95;
      }
    }

    console.log(`Scan completed for ${targetUrl}. Score: ${score}. Errors: ${errorCount}. Warnings: ${warningCount}. Passes: ${passCount}`);

    return res.json({
      url: targetUrl,
      timestamp: new Date().toISOString(),
      score,
      errorCount,
      warningCount,
      passCount,
      findings
    });

  } catch (err) {
    console.error(`Audit crashed for ${targetUrl}:`, err.message);
    if (browser) {
      try {
        await browser.close();
      } catch (closeErr) {
        console.error("Failed to force close browser:", closeErr);
      }
    }
    return res.status(500).json({ 
      error: `Could not complete scan: ${err.message}. Please double check that the website allows robot requests and resolves properly.` 
    });
  }
});

app.listen(PORT, () => {
  console.log(`AccessBridge Live Audit Service listening on port ${PORT}`);
});
