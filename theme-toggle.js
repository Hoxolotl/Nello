// Light/dark theme toggle for the Nello page, same mechanism as the muze-nl
// sites (assets/site.js there): saved choice in localStorage, else
// prefers-color-scheme; sets data-theme on <html> and the ds-darkmode /
// ds-lightmode classes The DS and assets/theme.css react to.

const root = document.documentElement
const themeButton = document.querySelector('.muze-theme-toggle')
const lightPreference = window.matchMedia?.('(prefers-color-scheme: light)')
let savedTheme
try {
  savedTheme = localStorage.getItem('nello-theme')
} catch {
  /* storage is optional */
}

function applyTheme() {
  const theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : lightPreference?.matches ? 'light' : 'dark'
  root.dataset.theme = theme
  root.classList.remove('ds-darkmode-auto')
  root.classList.toggle('ds-darkmode', theme === 'dark')
  root.classList.toggle('ds-lightmode', theme === 'light')
}

applyTheme()
lightPreference?.addEventListener?.('change', applyTheme)
themeButton?.addEventListener('click', () => {
  savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme()
  try {
    localStorage.setItem('nello-theme', savedTheme)
  } catch {
    /* keep this page's choice */
  }
})
