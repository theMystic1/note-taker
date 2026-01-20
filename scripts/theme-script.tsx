export const ThemeScript = () => {
  const code = `
    (function () {
      try {
        const theme = document.cookie
          .split('; ')
          .find(row => row.startsWith('theme='))
          ?.split('=')[1];

        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const resolvedTheme =
          theme === 'dark' ||
          (theme === 'system' && systemDark)
            ? 'dark'
            : 'light';

        document.documentElement.classList.add(resolvedTheme);
        document.documentElement.classList.remove(resolvedTheme === 'dark' ? 'light' : 'dark');
      } catch (_) {}
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
};
