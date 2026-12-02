import type { ComponentProps, JSX } from "react";

export function DocsTable(props: ComponentProps<"table">): JSX.Element {
  return (
    <div className="docs-table">
      <table {...props} />
    </div>
  );
}
