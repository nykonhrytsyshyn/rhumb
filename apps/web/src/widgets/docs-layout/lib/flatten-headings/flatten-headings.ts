import type { TocHeading } from "*.md";

export function flattenHeadings(
  headings: readonly TocHeading[],
): readonly TocHeading[] {
  return headings.flatMap((heading) => [
    heading,
    ...flattenHeadings(heading.children),
  ]);
}
