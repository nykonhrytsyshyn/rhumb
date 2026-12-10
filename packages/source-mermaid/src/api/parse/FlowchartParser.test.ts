import { describe, expect, it } from "vitest";

import { DiagramSyntaxError } from "@rhumb/kernel";

import { FlowchartParser } from "./FlowchartParser";

const parser = new FlowchartParser();

describe("FlowchartParser", () => {
  it("reads the direction and treats TD as TB", () => {
    expect(parser.parse("flowchart TD\nA").direction).toBe("TB");
    expect(parser.parse("graph LR\nA").direction).toBe("LR");
    expect(parser.parse("flowchart BT\nA").direction).toBe("BT");
    expect(parser.parse("flowchart RL\nA").direction).toBe("RL");
    expect(parser.parse("flowchart\nA").direction).toBe("TB");
  });

  it("maps node shapes to semantic kinds", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "a([Start])",
        "b[Action]",
        "c{Condition?}",
        "d[/Input/]",
        "e[\\Output\\]",
        "f{{Preparation}}",
        "g[[Subprogram]]",
        "h((1))",
        "i(End)",
      ].join("\n"),
    );
    expect(diagram.nodes.map((node) => node.kind)).toEqual([
      "terminator",
      "process",
      "decision",
      "io",
      "io",
      "preparation",
      "predefinedProcess",
      "connector",
      "terminator",
    ]);
    expect(diagram.nodes[2]?.label).toBe("Condition?");
  });

  it("parses chained links with labels in every notation", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A --> B --> C",
        "C -->|Yes| D",
        "C -- No --> E",
        "E -.-> F",
        "F ==> G",
        "G --- H",
      ].join("\n"),
    );
    expect(
      diagram.edges.map((edge) => [edge.from, edge.to, edge.label]),
    ).toEqual([
      ["A", "B", undefined],
      ["B", "C", undefined],
      ["C", "D", "Yes"],
      ["C", "E", "No"],
      ["E", "F", undefined],
      ["F", "G", undefined],
      ["G", "H", undefined],
    ]);
    expect(diagram.edges.map((edge) => edge.line)).toEqual([
      "solid",
      "solid",
      "solid",
      "solid",
      "dashed",
      "thick",
      "solid",
    ]);
    expect(diagram.edges.at(-1)?.arrow).toBe(false);
    expect(diagram.edges[0]?.arrow).toBe(true);
  });

  it("supports quoted labels, line breaks, comments and semicolons", () => {
    const diagram = parser.parse(
      'flowchart TD\nA["First<br/>line"]; B %% comment\nA --> B',
    );
    expect(diagram.nodes[0]?.label).toBe("First\nline");
    expect(diagram.nodes).toHaveLength(2);
    expect(diagram.edges).toHaveLength(1);
  });

  it("lets a later definition override the label and shape", () => {
    const diagram = parser.parse("flowchart TD\nA --> B\nA{Вопрос}");
    expect(diagram.nodes[0]).toEqual({
      id: "A",
      kind: "decision",
      label: "Вопрос",
    });
  });

  it("reports syntax problems with a line number", () => {
    expect(() => parser.parse("")).toThrow(DiagramSyntaxError);
    expect(() => parser.parse("sequenceDiagram")).toThrow(/Line 1/);
    expect(() => parser.parse("flowchart TD\nA[open")).toThrow(/Line 2/);
    expect(() => parser.parse("flowchart TD\nA -->")).toThrow(
      /Expected a node identifier/,
    );
    expect(() => parser.parse("flowchart TD\nA B")).toThrow(/Expected a link/);
    expect(() => parser.parse('flowchart TD\nA["x')).toThrow(/Unterminated/);
    expect(() => parser.parse('flowchart TD\nA["x" y]')).toThrow(
      /Expected "]"/,
    );
    expect(() => parser.parse("flowchart TD\nclassDef a fill:#fff")).toThrow(
      /not supported/,
    );
    expect(() => parser.parse("flowchart TD\nsubgraph S\nA")).toThrow(
      /Missing "end"/,
    );
  });
});

describe("FlowchartParser input hardening", () => {
  const BUDGET_MS = 500;

  function elapsed(source: string): number {
    const start = Date.now();

    try {
      parser.parse(source);
    } catch (error) {
      if (!(error instanceof DiagramSyntaxError)) {
        throw error;
      }
    }

    return Date.now() - start;
  }

  it("strips comments in linear time even with many '%%' and a bare CR", () => {
    expect(
      elapsed(`flowchart TD\nA-->B ${"%%".repeat(20_000)}\r x`),
    ).toBeLessThan(BUDGET_MS);
  });

  it("rejects a long run of spaces after a link opener in linear time", () => {
    for (const tail of ["", "a"]) {
      expect(
        elapsed(`flowchart TD\nA --${" ".repeat(50_000)}${tail}`),
      ).toBeLessThan(BUDGET_MS);
    }
  });

  it("rejects long runs of dots, dashes and equals signs in linear time", () => {
    const runs = [".", "-", "=", "-.", ". "].map((unit) => unit.repeat(50_000));

    for (const run of runs) {
      expect(elapsed(`flowchart TD\nA -- x ${run}`)).toBeLessThan(BUDGET_MS);
      expect(elapsed(`flowchart TD\nA -${run}`)).toBeLessThan(BUDGET_MS);
      expect(elapsed(`flowchart TD\nA ${run} B`)).toBeLessThan(BUDGET_MS);
    }
  });

  it("keeps parsing every link style", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A --> B",
        "B --- C",
        "C ==> D",
        "D === E",
        "E -.-> F",
        "F -..-> G",
        "G -.- H",
        "H --->|yes| I",
      ].join("\n"),
    );

    expect(
      diagram.edges.map(({ line, arrow }) => `${line}:${String(arrow)}`),
    ).toEqual([
      "solid:true",
      "solid:false",
      "thick:true",
      "thick:false",
      "dashed:true",
      "dashed:true",
      "dashed:false",
      "solid:true",
    ]);
  });

  it("keeps parsing labelled links, including embedded dashes", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A -- some -- text --> B",
        "C == hi ==> D",
        "E -. maybe .-> F",
      ].join("\n"),
    );

    expect(diagram.edges.map((edge) => edge.label)).toEqual([
      "some -- text",
      "hi",
      "maybe",
    ]);
  });
});

describe("FlowchartParser block syntax", () => {
  const parser = new FlowchartParser();

  function kindOf(source: string): string | undefined {
    return parser.parse(`flowchart TD\n${source}`).nodes[0]?.kind;
  }

  it("reads the short forms of every standard block", () => {
    const forms: readonly (readonly [string, string])[] = [
      ["A[)x(]", "storedData"],
      ["A[#x#]", "internalStorage"],
      ["A(@x@)", "sequentialStorage"],
      ["A[(x)]", "directStorage"],
      ["A[~x~]", "document"],
      ["A[~~x~~]", "paperTape"],
      ["A[^x^]", "manualInput"],
      ["A[:x:]", "card"],
      ["A(=x=)", "display"],
      ["A[\\x/]", "manualOperation"],
      ["A[=]", "parallel"],
      ["A{^i: x^}", "loopStart"],
      ["A{_i_}", "loopEnd"],
      ["A(>x>)", "transfer"],
      ["A[*x*]", "comment"],
    ];

    for (const [form, kind] of forms) {
      const companion =
        kind === "comment"
          ? "\nB"
          : kind === "loopStart"
            ? "\nZ{_i_}"
            : kind === "loopEnd"
              ? "\nZ{^i^}"
              : "";
      const link = kind === "comment" ? `${form} -.- B` : form;
      const found = parser
        .parse(`flowchart TD\n${link}${companion}`)
        .nodes.find((node) => node.id === "A");

      expect(found?.kind, form).toBe(kind);
    }
  });

  it("keeps the old forms and tells slashes apart by their closer", () => {
    expect(kindOf("A[/x/]")).toBe("io");
    expect(kindOf("A[\\x\\]")).toBe("io");
    expect(kindOf("A[\\x/]")).toBe("manualOperation");
    expect(kindOf("A[x]")).toBe("process");
    expect(kindOf("A(x)")).toBe("terminator");
  });

  it("leaves a label that only starts like a short form as a process", () => {
    expect(kindOf("A[~x]")).toBe("process");
    expect(parser.parse("flowchart TD\nA[~x]").nodes[0]?.label).toBe("~x");
    expect(kindOf('A["~x~"]')).toBe("process");
    expect(
      parser.parse("flowchart TD\nA[~x] --> B[~y~]").nodes.map((n) => n.kind),
    ).toEqual(["process", "document"]);
  });

  it("reads Mermaid shape names and Rhumb aliases", () => {
    const shape = (name: string): string | undefined =>
      kindOf(`A@{ shape: ${name}, label: "x" }`);

    expect(shape("doc")).toBe("document");
    expect(shape("sl-rect")).toBe("manualInput");
    expect(shape("trap-t")).toBe("manualOperation");
    expect(shape("win-pane")).toBe("internalStorage");
    expect(shape("bow-rect")).toBe("storedData");
    expect(shape("h-cyl")).toBe("directStorage");
    expect(shape("notch-rect")).toBe("card");
    expect(shape("flag")).toBe("paperTape");
    expect(shape("curv-trap")).toBe("display");
    expect(shape("fork")).toBe("parallel");
    expect(() => shape("bolt")).toThrow(/Unknown shape/);
    expect(shape("tri")).toBe("transfer");
    expect(shape("seq-store")).toBe("sequentialStorage");
    expect(() => shape("hourglass")).toThrow(/Unknown shape "hourglass"/);
  });

  it("reads node properties and merges them into an existing block", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A[Process] --> B",
        'A@{ ref: "X84", ident: "P1", desc: "out" }',
        'B@{ shape: docs, label: "Reports", stack: 4 }',
      ].join("\n"),
    );

    expect(diagram.nodes[0]).toEqual({
      id: "A",
      kind: "process",
      label: "Process",
      ref: "X84",
      ident: "P1",
      desc: "out",
    });
    expect(diagram.nodes[1]).toMatchObject({
      kind: "document",
      label: "Reports",
      stack: 4,
    });
    expect(
      parser.parse("flowchart TD\nA@{ shape: docs }").nodes[0]?.stack,
    ).toBe(3);
  });

  it("reads properties spread over several lines and with a semicolon inside", () => {
    const diagram = parser.parse(
      'flowchart TD\nA@{\n  shape: doc\n  label: "a; b %% c"\n}\nB',
    );

    expect(diagram.nodes[0]).toMatchObject({
      kind: "document",
      label: "a; b %% c",
    });
    expect(diagram.nodes).toHaveLength(2);
  });

  it("keeps ; and %% inside quoted labels", () => {
    const [node] = parser.parse('flowchart TD\nA["x; y %% z"]').nodes;

    expect(node?.label).toBe("x; y %% z");
  });

  it("rejects wrong properties", () => {
    const bad =
      (body: string): (() => unknown) =>
      () =>
        parser.parse(`flowchart TD\nA@{ ${body} }`);

    expect(bad("size: 3")).toThrow(/Unknown key "size"/);
    expect(bad("stack: 0")).toThrow(/whole number/);
    expect(bad("loop: i")).toThrow(/loop blocks only/);
    expect(() => parser.parse("flowchart TD\nA[x]@{ shape: doc }")).toThrow(
      /shape twice/,
    );
    expect(() => parser.parse("flowchart TD\nA(>x>)@{ ref: r }")).toThrow(
      /cannot carry/,
    );
    expect(() => parser.parse("flowchart TD\nA@{ label: x")).toThrow(
      /Missing closing "}"/,
    );
  });

  it("pairs the parts of a loop by name", () => {
    const diagram = parser.parse(
      "flowchart TD\nA{^i: i=1..n^} --> B --> C{_i_}",
    );

    expect(diagram.nodes.map((node) => node.loop)).toEqual([
      "i",
      undefined,
      "i",
    ]);
    expect(() => parser.parse("flowchart TD\nA{^i: x^} --> B")).toThrow(
      /loop "i" has no end/,
    );
    expect(() => parser.parse("flowchart TD\nB --> C{_j_}")).toThrow(
      /loop "j" has no start/,
    );
    expect(
      parser
        .parse(
          'flowchart TD\nA@{ shape: loop-start, loop: "k", label: "x" } --> B@{ shape: loop-end, loop: "k" }',
        )
        .nodes.map((n) => n.loop),
    ).toEqual(["k", "k"]);
  });

  it("reads frames, nested frames and the blocks inside them", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A --> B",
        'subgraph outer ["Outer"]',
        "  B",
        "  subgraph inner",
        "    C --> D",
        "  end",
        "end",
        "D --> E",
      ].join("\n"),
    );

    expect(diagram.groups).toEqual([
      { id: "outer", title: "Outer", parent: undefined },
      { id: "inner", title: undefined, parent: "outer" },
    ]);
    expect(
      Object.fromEntries(diagram.nodes.map((node) => [node.id, node.group])),
    ).toEqual({
      A: undefined,
      B: "outer",
      C: "inner",
      D: "inner",
      E: undefined,
    });
    expect(() => parser.parse("flowchart TD\nsubgraph S\nend")).toThrow(
      /holds no blocks/,
    );
    expect(() => parser.parse("flowchart TD\nend")).toThrow(
      /without a subgraph/,
    );
    expect(() =>
      parser.parse("flowchart TD\nsubgraph S\nA\nend\nsubgraph T\nA\nend"),
    ).toThrow(/already in the frame "S"/);
  });

  it("links comments to blocks and frames as dashed lines without arrows", () => {
    const diagram = parser.parse(
      [
        "flowchart TD",
        "A --> B",
        "subgraph S",
        "  C",
        "end",
        "N1[*note*] --- A",
        "S ==> N2[*other*]",
      ].join("\n"),
    );
    const links = diagram.edges.filter(
      (edge) => edge.from !== "A" || edge.to !== "B",
    );

    expect(links).toHaveLength(2);
    expect(links.every((edge) => edge.line === "dashed" && !edge.arrow)).toBe(
      true,
    );
    expect(() => parser.parse("flowchart TD\nA\nN[*x*]")).toThrow(/not linked/);
    expect(() =>
      parser.parse("flowchart TD\nA --> B\nsubgraph S\nC\nend\nA -.- S"),
    ).toThrow(/Only a comment/);
    expect(() => parser.parse("flowchart TD\nA\nN[*x*] -->|why| A")).toThrow(
      /takes no label/,
    );
  });

  it("marks a line labelled with dots as an omission", () => {
    const [edge] = parser.parse("flowchart TD\nA -->|...| B").edges;

    expect(edge).toMatchObject({ skip: true, label: undefined });
  });

  it("marks a line labelled with a tilde as a communication link", () => {
    const [edge] = parser.parse("flowchart TD\nA -->|~| B").edges;

    expect(edge).toMatchObject({
      channel: true,
      skip: false,
      label: undefined,
    });
  });

  it("reads the side of a comment and refuses it elsewhere", () => {
    const diagram = parser.parse(
      "flowchart TD\nA\nN[*x*] @{ side: left } -.- A",
    );

    expect(diagram.nodes.find((node) => node.id === "N")?.side).toBe("left");
    expect(() => parser.parse("flowchart TD\nA@{ side: left }")).toThrow(
      /comments only/,
    );
    expect(() =>
      parser.parse("flowchart TD\nA\nN[*x*] @{ side: up } -.- A"),
    ).toThrow(/right, left, top or bottom/);
  });

  it("reads the legend of a transfer and keeps a letter to one meaning", () => {
    const diagram = parser.parse(
      'flowchart TD\nA(>P>) @{ legend: "permanent" } --> B(>P>)',
    );

    expect(diagram.nodes[0]).toMatchObject({
      kind: "transfer",
      legend: "permanent",
    });
    expect(() => parser.parse('flowchart TD\nA@{ legend: "x" }')).toThrow(
      /transfers of control only/,
    );
    expect(() =>
      parser.parse(
        'flowchart TD\nA(>P>) @{ legend: "a" } --> B(>P>) @{ legend: "b" }',
      ),
    ).toThrow(/already stands for "a"/);
  });
  describe("chains with &", () => {
    it("links every block on one side to every block on the other", () => {
      const diagram = parser.parse(
        "flowchart TD\nfork[=] --> a & b\na & b --> join[=]",
      );

      expect(diagram.edges.map((edge) => `${edge.from}>${edge.to}`)).toEqual([
        "fork>a",
        "fork>b",
        "a>join",
        "b>join",
      ]);
    });

    it("takes the label and the line of the link for each pair", () => {
      const diagram = parser.parse("flowchart TD\na & b ==>|go| c & d");

      expect(diagram.edges).toHaveLength(4);
      expect(
        diagram.edges.every(
          (edge) => edge.label === "go" && edge.line === "thick",
        ),
      ).toBe(true);
    });

    it("works inside a longer chain and with shapes", () => {
      const diagram = parser.parse(
        'flowchart TD\na["x & y"] & b{z} --> c --> d',
      );

      expect(diagram.edges.map((edge) => `${edge.from}>${edge.to}`)).toEqual([
        "a>c",
        "b>c",
        "c>d",
      ]);
      expect(diagram.nodes[0]?.label).toBe("x & y");
    });

    it("needs a block after the &", () => {
      expect(() => parser.parse("flowchart TD\na & --> b")).toThrow(
        /Expected a node identifier/,
      );
    });
  });

  describe("hyphens in identifiers", () => {
    it("reads a hyphen between two characters as part of the name", () => {
      const diagram = parser.parse(
        'flowchart TD\nstep-1["Read"] --> step-2["Write"]',
      );

      expect(diagram.nodes.map((node) => node.id)).toEqual([
        "step-1",
        "step-2",
      ]);
    });

    it("still reads a link that touches the names", () => {
      const diagram = parser.parse(
        "flowchart TD\na-->b\nb---c\nc-.->d\nd==>e\ne-->|x|f-g",
      );

      expect(diagram.nodes.map((node) => node.id)).toEqual([
        "a",
        "b",
        "c",
        "d",
        "e",
        "f-g",
      ]);
      expect(diagram.edges).toHaveLength(5);
    });

    it("works for frames too", () => {
      const diagram = parser.parse(
        "flowchart TD\nsubgraph stage-1 [Stage]\na\nend",
      );

      expect(diagram.groups[0]?.id).toBe("stage-1");
    });
  });

  describe("labels written without spaces", () => {
    it("reads --Yes--> like -- Yes -->", () => {
      const spaced = parser.parse("flowchart TD\nA -- Yes --> B");
      const tight = parser.parse("flowchart TD\nA--Yes-->B");

      expect(tight.edges).toEqual(spaced.edges);
      expect(tight.edges[0]?.label).toBe("Yes");
    });

    it("reads the dashed and thick forms and a plain link", () => {
      const diagram = parser.parse(
        "flowchart TD\nA-.maybe.->B\nB==done==>C\nC--note---D",
      );

      expect(diagram.edges.map((edge) => [edge.line, edge.arrow])).toEqual([
        ["dashed", true],
        ["thick", true],
        ["solid", false],
      ]);
      expect(diagram.edges.map((edge) => edge.label)).toEqual([
        "maybe",
        "done",
        "note",
      ]);
    });

    it("keeps a single hyphen inside the label", () => {
      const diagram = parser.parse("flowchart TD\nA--x-y-->B");

      expect(diagram.edges[0]?.label).toBe("x-y");
    });

    it("does not take a link token for a label", () => {
      const diagram = parser.parse(
        "flowchart TD\nA-->B\nB--->C\nC-.->D\nD===E",
      );

      expect(diagram.edges.map((edge) => edge.label)).toEqual([
        undefined,
        undefined,
        undefined,
        undefined,
      ]);
    });
  });

  describe("quotes inside text", () => {
    it('reads \\" and #quot; as a quote in a label', () => {
      const diagram = parser.parse(
        'flowchart TD\na["Print \\"Hello\\""] --> b["Say #quot;Hi#quot;"]',
      );

      expect(diagram.nodes[0]?.label).toBe('Print "Hello"');
      expect(diagram.nodes[1]?.label).toBe('Say "Hi"');
    });

    it("reads them in the values of @{ ... } too", () => {
      const diagram = parser.parse(
        'flowchart TD\na@{ label: "Say \\"Hi\\"", ident: "x" }',
      );

      expect(diagram.nodes[0]?.label).toBe('Say "Hi"');
      expect(diagram.nodes[0]?.ident).toBe("x");
    });

    it("keeps a ; and %% inside a label that holds a quote", () => {
      const diagram = parser.parse('flowchart TD\na["x \\"; %% y\\""] --> b');

      expect(diagram.nodes[0]?.label).toBe('x "; %% y"');
      expect(diagram.edges).toHaveLength(1);
    });

    it("takes a backslash before the closing quote as text", () => {
      const diagram = parser.parse('flowchart TD\na["C:\\dir\\"] --> b');

      expect(diagram.nodes[0]?.label).toBe("C:\\dir\\");
      expect(diagram.edges).toHaveLength(1);
    });

    it("lets a quoted link label hold a pipe", () => {
      const diagram = parser.parse(
        'flowchart TD\na -->|"x | y"| b\nb --> |"say \\"hi\\""| c\nc --> |plain| d',
      );

      expect(diagram.edges.map((edge) => edge.label)).toEqual([
        "x | y",
        'say "hi"',
        "plain",
      ]);
    });
  });

  describe("frames with only a title", () => {
    it("takes the title from the text and names the frame itself", () => {
      const diagram = parser.parse(
        'flowchart TD\nsubgraph "Stage 1"\na --> b\nend',
      );

      expect(diagram.groups).toEqual([
        { id: "frame 1", title: "Stage 1", parent: undefined },
      ]);
      expect(diagram.nodes.every((node) => node.group === "frame 1")).toBe(
        true,
      );
    });

    it("also takes unquoted words and numbers frames in turn", () => {
      const diagram = parser.parse(
        "flowchart TD\nsubgraph First stage\na\nend\nsubgraph Second\nb\nend\nsubgraph Third stage\nc\nend",
      );

      expect(diagram.groups.map((group) => group.title)).toEqual([
        "First stage",
        undefined,
        "Third stage",
      ]);
      expect(diagram.groups.map((group) => group.id)).toEqual([
        "frame 1",
        "Second",
        "frame 3",
      ]);
    });

    it("still asks for a name when the brackets do not close", () => {
      expect(() =>
        parser.parse("flowchart TD\nsubgraph a [Title\nb\nend"),
      ).toThrow(/Expected a frame/);
    });
  });
  describe("the braces of Mermaid", () => {
    const comment = (shape: string, extra = ""): string | undefined =>
      parser
        .parse(
          `flowchart TD\nA\nN@{ shape: ${shape}, label: "x"${extra} } -.- A`,
        )
        .nodes.find((node) => node.id === "N")?.side;

    it("puts the comment on the side its brace faces away from", () => {
      expect(comment("brace-l")).toBe("right");
      expect(comment("brace-r")).toBe("left");
    });

    it("leaves the side open for the other names of a comment", () => {
      expect(comment("brace")).toBeUndefined();
      expect(comment("comment")).toBeUndefined();
    });

    it("lets an explicit side win", () => {
      expect(comment("brace-l", ", side: top")).toBe("top");
    });
  });
  describe("a direction inside a frame", () => {
    it("says that the whole diagram follows its first line", () => {
      const source =
        'flowchart TD\nsubgraph s ["Part"]\ndirection LR\na --> b\nend';

      expect(() => parser.parse(source)).toThrow(
        /"direction" is not supported: the whole diagram.*"flowchart LR"/,
      );
      expect(() => parser.parse(source)).toThrow(/Line 3/);
    });
  });
  describe("arrowheads at the start of a line", () => {
    const edge = (link: string) => {
      const found = parser.parse(`flowchart TD\nA ${link} B`).edges[0];

      return found === undefined
        ? undefined
        : [found.line, found.arrowStart, found.arrow, found.label];
    };

    it("reads the two-way tokens", () => {
      expect(edge("<-->")).toEqual(["solid", true, true, undefined]);
      expect(edge("<-.->")).toEqual(["dashed", true, true, undefined]);
      expect(edge("<==>")).toEqual(["thick", true, true, undefined]);
      expect(edge("<---->")).toEqual(["solid", true, true, undefined]);
    });

    it("reads the reverse tokens", () => {
      expect(edge("<--")).toEqual(["solid", true, false, undefined]);
      expect(edge("<-.-")).toEqual(["dashed", true, false, undefined]);
      expect(edge("<==")).toEqual(["thick", true, false, undefined]);
    });

    it("reads a label between pipes or between the dashes", () => {
      expect(edge("<-->|x|")).toEqual(["solid", true, true, "x"]);
      expect(edge("<-- x -->")).toEqual(["solid", true, true, "x"]);
      expect(edge("<-- x ---")).toEqual(["solid", true, false, "x"]);
      expect(edge("<--x-->")).toEqual(["solid", true, true, "x"]);
      expect(edge("<== x ==>")).toEqual(["thick", true, true, "x"]);
      expect(edge("<-. x .->")).toEqual(["dashed", true, true, "x"]);
    });

    it("keeps the blocks in the order they are written", () => {
      const diagram = parser.parse("flowchart TD\nA <-- B");

      expect([diagram.edges[0]?.from, diagram.edges[0]?.to]).toEqual([
        "A",
        "B",
      ]);
    });

    it("leaves ordinary lines without a head at the start", () => {
      expect(edge("-->")).toEqual(["solid", false, true, undefined]);
      expect(edge("---")).toEqual(["solid", false, false, undefined]);
    });

    it("works with & and chains", () => {
      const diagram = parser.parse("flowchart TD\nA & B <--> C <-- D");

      expect(diagram.edges.map((e) => [e.arrowStart, e.arrow])).toEqual([
        [true, true],
        [true, true],
        [true, false],
      ]);
    });

    it("gives a line of a comment no heads", () => {
      const diagram = parser.parse(
        'flowchart TD\nA\nN@{ shape: comment, label: "x" } <--> A',
      );

      expect(diagram.edges[0]?.arrowStart).toBe(false);
      expect(diagram.edges[0]?.arrow).toBe(false);
    });

    it("still asks for a link after a stray <", () => {
      expect(() => parser.parse("flowchart TD\nA < B")).toThrow(
        /Expected a link such as -->/,
      );
      expect(() => parser.parse("flowchart TD\nA <- B")).toThrow(
        /Expected a link such as -->/,
      );
    });
  });
  describe("circle and cross ends", () => {
    const edge = (link: string) => {
      const found = parser.parse(`flowchart TD\nA ${link} B`).edges[0];

      return found === undefined
        ? undefined
        : [
            found.line,
            found.arrow,
            found.endMark,
            found.arrowStart,
            found.startMark,
            found.label,
          ];
    };

    it("reads a circle or a cross at the end", () => {
      expect(edge("--o")).toEqual([
        "solid",
        true,
        "circle",
        false,
        undefined,
        undefined,
      ]);
      expect(edge("--x")).toEqual([
        "solid",
        true,
        "cross",
        false,
        undefined,
        undefined,
      ]);
      expect(edge("-.-o")).toEqual([
        "dashed",
        true,
        "circle",
        false,
        undefined,
        undefined,
      ]);
      expect(edge("==x")).toEqual([
        "thick",
        true,
        "cross",
        false,
        undefined,
        undefined,
      ]);
    });

    it("reads a mark at the start, with any end", () => {
      expect(edge("o--o")).toEqual([
        "solid",
        true,
        "circle",
        true,
        "circle",
        undefined,
      ]);
      expect(edge("x--x")).toEqual([
        "solid",
        true,
        "cross",
        true,
        "cross",
        undefined,
      ]);
      expect(edge("o-->")).toEqual([
        "solid",
        true,
        undefined,
        true,
        "circle",
        undefined,
      ]);
      expect(edge("<--x")).toEqual([
        "solid",
        true,
        "cross",
        true,
        undefined,
        undefined,
      ]);
      expect(edge("x--")).toEqual([
        "solid",
        false,
        undefined,
        true,
        "cross",
        undefined,
      ]);
    });

    it("reads labels in every form", () => {
      expect(edge("--o|t|")).toEqual([
        "solid",
        true,
        "circle",
        false,
        undefined,
        "t",
      ]);
      expect(edge("-- t --x")).toEqual([
        "solid",
        true,
        "cross",
        false,
        undefined,
        "t",
      ]);
      expect(edge("--t--o")).toEqual([
        "solid",
        true,
        "circle",
        false,
        undefined,
        "t",
      ]);
      expect(edge("o-- t --x")).toEqual([
        "solid",
        true,
        "cross",
        true,
        "circle",
        "t",
      ]);
    });

    it("takes a letter that starts a word for a name, not for an end", () => {
      const diagram = parser.parse("flowchart TD\nA --- other\nA --> xray");

      expect(diagram.nodes.map((node) => node.id)).toEqual([
        "A",
        "other",
        "xray",
      ]);
      expect(diagram.edges.map((e) => e.endMark)).toEqual([
        undefined,
        undefined,
      ]);
    });

    it("asks for a block when the mark is the last thing", () => {
      expect(() => parser.parse("flowchart TD\nA --o")).toThrow(
        /Expected a node identifier/,
      );
    });

    it("works with & and a chain", () => {
      const diagram = parser.parse("flowchart TD\nA & B --o C --x D");

      expect(diagram.edges.map((e) => e.endMark)).toEqual([
        "circle",
        "circle",
        "cross",
      ]);
    });

    it("gives the line of a comment no marks", () => {
      const diagram = parser.parse(
        'flowchart TD\nA\nN@{ shape: comment, label: "x" } o--o A',
      );

      expect(diagram.edges[0]?.endMark).toBeUndefined();
      expect(diagram.edges[0]?.startMark).toBeUndefined();
      expect(diagram.edges[0]?.arrow).toBe(false);
    });
  });

  describe("what is not supported", () => {
    it("says so for an invisible link", () => {
      expect(() => parser.parse("flowchart TD\nA ~~~ B")).toThrow(
        /Line 2: An invisible link \("~~~"\) is not supported/,
      );
    });

    it("says so for the name of a link", () => {
      expect(() => parser.parse("flowchart TD\nA e1@--> B")).toThrow(
        /Edge identifiers such as "e1@-->" are not supported/,
      );
      expect(() => parser.parse("flowchart TD\nA e-1@--o B")).toThrow(
        /Edge identifiers/,
      );
    });

    it("keeps the plain message for anything else", () => {
      expect(() => parser.parse("flowchart TD\nA @ B")).toThrow(
        /Expected a link such as -->/,
      );
    });

    it("does not take node properties for a link name", () => {
      const diagram = parser.parse(
        'flowchart TD\nA@{ shape: rect, label: "x" } --> B',
      );

      expect(diagram.edges).toHaveLength(1);
    });
  });
});
