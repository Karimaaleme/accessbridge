import React, { createContext, useContext, useState, useEffect } from 'react';

export type ContrastTheme = 'default' | 'dark' | 'light' | 'high-contrast-dark' | 'high-contrast-light' | 'monochrome';
export type AccessibilityProfile = 'default' | 'vision' | 'cognitive' | 'motor' | 'blind';

interface AccessibilitySettings {
  fontSizeLevel: number; // 0, 1, 2, 3, 4
  contrastTheme: ContrastTheme;
  readingGuideEnabled: boolean;
  dyslexicFontEnabled: boolean;
  highlightLinksEnabled: boolean;
  highlightHeadingsEnabled: boolean;
  keyboardFocusEnabled: boolean;
  screenReaderEnabled: boolean;
  pauseAnimationsEnabled: boolean;
  activeProfile: AccessibilityProfile;
}

interface AccessibilityContextProps extends AccessibilitySettings {
  setFontSizeLevel: (level: number) => void;
  setContrastTheme: (theme: ContrastTheme) => void;
  setReadingGuideEnabled: (enabled: boolean) => void;
  setDyslexicFontEnabled: (enabled: boolean) => void;
  setHighlightLinksEnabled: (enabled: boolean) => void;
  setHighlightHeadingsEnabled: (enabled: boolean) => void;
  setKeyboardFocusEnabled: (enabled: boolean) => void;
  setScreenReaderEnabled: (enabled: boolean) => void;
  setPauseAnimationsEnabled: (enabled: boolean) => void;
  applyProfile: (profile: AccessibilityProfile) => void;
  resetAll: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextProps | undefined>(undefined);

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontSizeLevel: 0,
  contrastTheme: 'default',
  readingGuideEnabled: false,
  dyslexicFontEnabled: false,
  highlightLinksEnabled: false,
  highlightHeadingsEnabled: false,
  keyboardFocusEnabled: false,
  screenReaderEnabled: false,
  pauseAnimationsEnabled: false,
  activeProfile: 'default',
};

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('accessbridge_settings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load accessibility settings from localStorage", e);
    }
    return DEFAULT_SETTINGS;
  });

  const updateSetting = <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings((prev) => {
      const next = { ...prev, [key]: value };
      if (key !== 'activeProfile') {
        next.activeProfile = 'default'; // Reset profile selection if any individual setting changes
      }
      localStorage.setItem('accessbridge_settings', JSON.stringify(next));
      return next;
    });
  };

  const applyProfile = (profile: AccessibilityProfile) => {
    let nextSettings: AccessibilitySettings = { ...DEFAULT_SETTINGS, activeProfile: profile };

    switch (profile) {
      case 'vision':
        nextSettings = {
          ...DEFAULT_SETTINGS,
          fontSizeLevel: 3, // Very large text
          contrastTheme: 'high-contrast-light',
          highlightLinksEnabled: true,
          highlightHeadingsEnabled: true,
          activeProfile: profile,
        };
        break;
      case 'cognitive':
        nextSettings = {
          ...DEFAULT_SETTINGS,
          readingGuideEnabled: true,
          dyslexicFontEnabled: true,
          pauseAnimationsEnabled: true,
          activeProfile: profile,
        };
        break;
      case 'motor':
        nextSettings = {
          ...DEFAULT_SETTINGS,
          keyboardFocusEnabled: true,
          highlightLinksEnabled: true,
          fontSizeLevel: 1, // Slightly larger targets
          activeProfile: profile,
        };
        break;
      case 'blind':
        nextSettings = {
          ...DEFAULT_SETTINGS,
          screenReaderEnabled: true,
          contrastTheme: 'high-contrast-dark',
          fontSizeLevel: 2,
          activeProfile: profile,
        };
        break;
      case 'default':
      default:
        nextSettings = { ...DEFAULT_SETTINGS, activeProfile: 'default' };
        break;
    }

    setSettings(nextSettings);
    localStorage.setItem('accessbridge_settings', JSON.stringify(nextSettings));
  };

  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS);
    localStorage.setItem('accessbridge_settings', JSON.stringify(DEFAULT_SETTINGS));
  };

  // Sync settings with DOM class overrides
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    // Reset contrast classes first
    body.classList.remove(
      'contrast-high-dark',
      'contrast-high-light',
      'contrast-monochrome',
      'dark'
    );
    html.classList.remove('dark');

    // Apply themes
    if (settings.contrastTheme === 'high-contrast-dark') {
      body.classList.add('contrast-high-dark');
    } else if (settings.contrastTheme === 'high-contrast-light') {
      body.classList.add('contrast-high-light');
    } else if (settings.contrastTheme === 'monochrome') {
      body.classList.add('contrast-monochrome');
    } else if (settings.contrastTheme === 'dark') {
      body.classList.add('dark');
      html.classList.add('dark');
    } else if (settings.contrastTheme === 'light') {
      body.classList.remove('dark');
      html.classList.remove('dark');
    } else {
      // Default branding (sleek dark mode as base is default for startup feel!)
      // Wait, let's keep dark mode as the sleek professional dark blue SaaS dashboard, 
      // but let users select themes. So default is sleek dark-blue, 'light' is gorgeous white/cyan.
      body.classList.remove('dark');
    }

    // Apply Dyslexia font
    if (settings.dyslexicFontEnabled) {
      body.classList.add('dyslexic');
    } else {
      body.classList.remove('dyslexic');
    }

    // Apply Animations stopper
    if (settings.pauseAnimationsEnabled) {
      body.classList.add('pause-animations');
    } else {
      body.classList.remove('pause-animations');
    }

    // Apply Highlight Links
    if (settings.highlightLinksEnabled) {
      body.classList.add('highlight-links');
    } else {
      body.classList.remove('highlight-links');
    }

    // Apply Highlight Headings
    if (settings.highlightHeadingsEnabled) {
      body.classList.add('highlight-headings');
    } else {
      body.classList.remove('highlight-headings');
    }

    // Apply Keyboard Nav Vis
    if (settings.keyboardFocusEnabled) {
      body.classList.add('keyboard-guide');
    } else {
      body.classList.remove('keyboard-guide');
    }

    // Handle font sizes on html element
    // Level 0: 100%, Level 1: 115%, Level 2: 130%, Level 3: 145%, Level 4: 160%
    const fontSizeMap = ['100%', '115%', '130%', '145%', '160%'];
    html.style.fontSize = fontSizeMap[settings.fontSizeLevel];

  }, [settings]);

  return (
    <AccessibilityContext.Provider
      value={{
        ...settings,
        setFontSizeLevel: (level) => updateSetting('fontSizeLevel', level),
        setContrastTheme: (theme) => updateSetting('contrastTheme', theme),
        setReadingGuideEnabled: (enabled) => updateSetting('readingGuideEnabled', enabled),
        setDyslexicFontEnabled: (enabled) => updateSetting('dyslexicFontEnabled', enabled),
        setHighlightLinksEnabled: (enabled) => updateSetting('highlightLinksEnabled', enabled),
        setHighlightHeadingsEnabled: (enabled) => updateSetting('highlightHeadingsEnabled', enabled),
        setKeyboardFocusEnabled: (enabled) => updateSetting('keyboardFocusEnabled', enabled),
        setScreenReaderEnabled: (enabled) => updateSetting('screenReaderEnabled', enabled),
        setPauseAnimationsEnabled: (enabled) => updateSetting('pauseAnimationsEnabled', enabled),
        applyProfile,
        resetAll,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
