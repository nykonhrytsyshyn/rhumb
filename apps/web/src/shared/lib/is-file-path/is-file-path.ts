const FILE = /\.[a-z0-9]+$/i;

export function isFilePath(pathname: string): boolean {
  return FILE.test(pathname.replace(/\/+$/, ""));
}
