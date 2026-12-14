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

- Keep dashboard and insights calculations in the browser-safe `src/lib/dashboard.ts` module, derived from the existing plan store, so both pages agree without changing saved data.
- Keep daily actions on `/dashboard` and read-only secondary statistics and scheduled-day history on `/insights`; history is not a completion-time audit log because tasks do not store completion timestamps.
- Plans sync per signed-in user via one `user_plan_state` JSON row (src/lib/sync.ts) with localStorage as the offline cache; keeps the existing store API unchanged for every page.
- Generate `/sitemap.xml` from explicit route `staticData.sitemap` decisions in a TanStack server route so public pages stay discoverable without exposing user-specific pages.
- Generate task-specific YouTube searches client-side from the saved goal and task, and reuse them on the roadmap and dashboard so no video API or saved-plan schema change is needed.
- Gate roadmap creation in both the new-goal screen and the AI server function; keep the pending form answers and intended action in per-tab session storage until sign-in completes.
