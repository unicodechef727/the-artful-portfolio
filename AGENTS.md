<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep theme preferences in the dedicated theme toggle, reading browser storage only after hydration; this preserves SSR safety and allows switching without storage access.
- Define portfolio palettes through global semantic tokens and apply exclusive theme classes on the document root; this keeps every section and shared control consistent, including sky gradients and decoration.
- Keep experience slides in a dedicated component using the shared Embla carousel; this provides consistent swipe navigation and isolates motion controls from portfolio content.
- Keep horizontal carousel gestures compatible with vertical page scrolling, and pause rotation after manual navigation; this lets touch users read their chosen slide without interruption.
- Keep the introductory photo slideshow in its own component with CDN asset pointers and the shared Embla carousel; this isolates media controls and avoids committing photo binaries.
- Keep clouds shared across all themes in a lightweight CSS depth-layer component with palette-specific tokens, opposite drift directions, pause and reduced-motion support; this preserves readable content without a WebGL dependency.
- Keep the searchable skills board in its own component driven by one skill list with category filters; this keeps filtering logic isolated from portfolio content.
- Keep meeting booking rules (days, hours, slot length, notice) as pure functions in src/lib/booking.ts, with calendar calls in booking.server.ts behind server functions that re-check the slot before creating the event; the browser never sees calendar details or keys and cannot book an unoffered time.
