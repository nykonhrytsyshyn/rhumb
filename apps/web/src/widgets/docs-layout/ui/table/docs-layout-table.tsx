import type { ComponentProps, JSX } from "react";

export function DocsLayoutTable(props: ComponentProps<"table">): JSX.Element {
  return (
    <div className="docs-table">
      <table {...props} />
    </div>
  );
}
