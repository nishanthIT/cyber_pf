// Default to the portfolio palette, preserving an explicit light-mode choice.
try {
    if (localStorage.getItem('theme') !== 'light') {
        document.documentElement.setAttribute('data-dark-mode', '');
        localStorage.setItem('theme', 'dark');
    }
} catch (_) {
    document.documentElement.setAttribute('data-dark-mode', '');
}
