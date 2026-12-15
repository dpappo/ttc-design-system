// The portable build provides the same public files as embedded data URLs.
declare global {
  interface Window {
    TTC_FILES?: Record<string, string>
  }
}
export function asset(path: string) {
  return window.TTC_FILES?.[path] ?? './' + path
}

export const magazineUrl = window.TTC_FILES ? './Transfer.html' : './transfer/'
export const repositoryUrl = 'https://github.com/dpappo/ttc-design-system'
