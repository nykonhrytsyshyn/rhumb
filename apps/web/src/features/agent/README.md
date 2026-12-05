# Agent foundation

No interface yet. What is here lets a panel, an external browser agent or a test
drive the editor.

- `@shared/agent`: the action registry. An action has a name, a risk (`read`,
  `write`, `destructive`), a JSON Schema for its input and a `run`. Input is
  validated before `run`; destructive actions need `approve`; writes call
  `beforeWrite` first.
- `pages/editor/agent`: the editor's actions (`diagram_*`, `profile_*`,
  `export_*`, `library_*`). They are in the registry while the editor is on
  screen and read the page's live state through `editorBridge`.
- `features/agent`: `docs_list` and `docs_read` (the site's own Markdown),
  providers for Anthropic and OpenAI-compatible services, `runAgent` (the tool
  loop), `AgentSession` (history, approval of destructive actions, undo of the
  diagram text and standard), `KeyVault`, settings and `bindWebMcp`.

A panel needs: `saveAgentSettings({ providerId, model, baseUrl })`,
`keyVault().set(providerId, key, remember)`, then `useAgentSession()`: render
`messages`, call `send`, show `approval` (call `approval.respond(true|false)`),
`undo`, `abort`.

The browser calls the service directly, so the address must be in `connect-src`
of the CSP (`public/_headers`). A custom address needs that header changed too.
