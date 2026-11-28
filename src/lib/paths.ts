// Builds links that work both locally and on GitHub Pages (where the site
// lives under /<repo-name>/). Always use this instead of writing "/notes/...".
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}
