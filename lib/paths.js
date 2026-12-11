export function withBasePath(path) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const normalizedBase = basePath.endsWith('/')
    ? basePath.slice(0, -1)
    : basePath;

  if (
    typeof path !== 'string' ||
    !path.startsWith('/') ||
    path.startsWith('//') ||
    !normalizedBase ||
    path === normalizedBase ||
    path.startsWith(normalizedBase + '/')
  ) {
    return path;
  }

  return normalizedBase + path;
}
