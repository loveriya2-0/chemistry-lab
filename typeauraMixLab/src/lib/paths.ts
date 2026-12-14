/**
 * Resolve a root-relative path against Astro's configured base path.
 *
 * GitHub Pages project sites are served from a sub-path (for example
 * `/chemistry-lab/`). Internal links written as `/labs` would otherwise jump
 * to the domain root. `import.meta.env.BASE_URL` is `/` locally and the
 * configured base in a Pages build, so this helper keeps both working.
 */
const base = import.meta.env.BASE_URL;
const prefix = base.endsWith('/') ? base.slice(0, -1) : base;

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!prefix) return path;
  return `${prefix}${path}`;
}

export default withBase;
