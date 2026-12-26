<!--suppress HtmlDeprecatedAttribute -->
<h1 align="center">Accessibility</h1>

<div align="center">
  <h6>
    <a rel="noopener noreferrer" href="../README.md">Readme</a>
    ·
    <a rel="noopener noreferrer" href="CODE_OF_CONDUCT.md">Code of Conduct</a>
    ·
    <a rel="noopener noreferrer" href="CONTRIBUTING.md">Contributing</a>
    ·
    <a rel="noopener noreferrer" href="SECURITY.md">Security Policy</a>
    ·
    <a rel="noopener noreferrer" href="SUPPORT.md">Support</a>
    ·
    <a rel="noopener noreferrer" href="RELEASING.md">Releasing</a>
    ·
    <a rel="noopener noreferrer" href="../LICENSE.md">License</a>
  </h6>
</div>

Rhumb aims to make creating standard-conforming flowcharts usable with
different input methods, assistive technologies and display preferences.

## What Is Supported

| Area               | Details                                                                                                              |
|--------------------|----------------------------------------------------------------------------------------------------------------------|
| **Plain-text input** | Diagrams are authored in plain Mermaid-like text and can be edited in any text editor or validated with `@nykon/rhumb-cli` |
| **Keyboard navigation** | Web editor controls (tabs, menus, dialogs, selects, accordions, switches and sliders) use `@base-ui/react` primitives with ARIA attributes and focus management; custom sliders (comparison divider and color picker) support arrow keys, `Home`/`End` and `Shift` steps |
| **Canvas controls** | Zoom in, zoom out, fit to screen, grid toggle and fullscreen are available as labeled toolbar buttons in addition to pointer and wheel gestures |
| **Reduced motion** | Respects `prefers-reduced-motion: reduce` across CSS transitions, scroll behavior, WebGL hero/gradient animations and physics scenes |
| **Themes & contrast** | Supports light, dark and system themes (`prefers-color-scheme`), plus export color presets (`print`, `paper`, `dark`, `blueprint`, `clear`) and custom colors |
| **Languages**      | Both the interface and the documentation are available in English and Ukrainian                                      |

## Known Limitations

- **Rendered SVG diagram**: On the canvas, the rendered flowchart is exposed as
  a single image (`role="img"`) rather than an interactive node-by-node graph for
  screen readers. The source code in the **Code** tab serves as the accessible
  structural representation.
- **Custom color contrast**: When using custom export colors, contrast depends
  on the chosen ink, fill and page values.
- **Formal audit**: No formal WCAG conformance audit has been completed yet.

## Reporting Accessibility Issues

If you encounter a barrier when using the editor, documentation or CLI, please
let us know:

- [Open an issue](https://github.com/nykonhrytsyshyn/rhumb/issues) with the
  browser, OS, assistive technology (if applicable) and steps to reproduce
- Or email <contact@nykon.me>

#

<h6 align="center">
  Accessibility is a big priority for Rhumb.<br />
  If you have ideas or feedback, please reach out.
</h6>
