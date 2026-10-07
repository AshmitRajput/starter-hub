<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Prototype architecture
- Keep simulated wallet, holdings, orders and watchlist in a shared React provider; all screens must share one in-memory practice session without real money or authentication.
- Use TanStack leaf routes inside the shared mobile shell, with PIN gating at the shell; navigation must retain the practice session.
- Keep pure practice trading rules separate from views and cover monetary invariants with unit tests; presentation must not bypass balance and ownership validation.
- Define Groww visual roles in the global CSS tokens; use the shared Button and Dialog controls for consistent interactions.
- Keep the Starter journey in the shared practice provider and mount its full-screen overlay once in the existing phone shell, not in a leaf page, and share the practice portfolio between journey and Holdings so every route shares one ephemeral demo session.
- Keep one seeded market-price clock in the practice provider and derive all displayed prices and portfolio valuations from it, so navigation cannot create divergent sample markets.
- Use dedicated product leaf routes with shared dismissible demo sheets; keep the original PIN entry skippable so no product page is blocked.
