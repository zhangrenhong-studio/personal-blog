const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => {
  if (!path.startsWith('/')) return path;
  return `${base}${path}`;
};

export const basePath = base || '/';
