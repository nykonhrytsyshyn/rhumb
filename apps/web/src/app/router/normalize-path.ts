import { isFilePath } from "@shared/lib/is-file-path";

export function withTrailingSlash(pathname: string): string {
  return pathname.endsWith("/") || isFilePath(pathname)
    ? pathname
    : `${pathname}/`;
}

export function withoutTrailingSlash(pathname: string): string {
  return isFilePath(pathname) ? pathname.replace(/\/+$/, "") : pathname;
}
