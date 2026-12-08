  (() => {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    const darkStyles = document.querySelector('#dark-theme');
    const storageKey = '2wings-color-theme';
    let choice;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') choice = saved;
    } catch {
      // The theme can still be changed when storage is unavailable.
    }

    const isDark = () => choice ? choice === 'dark' : systemTheme.matches;
    const themeMedia = () => choice ? (isDark() ? 'all' : 'not all') : systemTheme.media;
    darkStyles.media = themeMedia();

    document.addEventListener('DOMContentLoaded', () => {
      const button = document.querySelector('.theme-toggle');
      const logoSource = document.querySelector('.foot picture source');

      function updateTheme() {
        const media = themeMedia();
        darkStyles.media = media;
        logoSource.media = media;
        const action = isDark() ? 'Switch to light mode' : 'Switch to dark mode';
        button.setAttribute('aria-label', action);
        button.title = action;
      }

      button.addEventListener('click', () => {
        choice = isDark() ? 'light' : 'dark';
        updateTheme();
        try {
          localStorage.setItem(storageKey, choice);
        } catch {
          // Keep the current selection for this visit.
        }
      });
      systemTheme.addEventListener('change', updateTheme);
      updateTheme();
      button.hidden = false;
    });
  })();
