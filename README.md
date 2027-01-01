# CodeCrew

A LeetCode journal with a seven-day calendar, a yearly activity heatmap, topic-based problem lists with member notes, day/night themes with interactive night snowfall, difficulty statistics and Markdown export.

[Visit CodeCrew](https://xinyudg.github.io/CodeCrew/) · [中文更新日志](CHANGELOG.md)

## Check-ins
Day 1 is December 29, 2026 in Hong Kong. Each seven-day period starts on the anniversary of that weekday. A study day counts toward a streak after at least one problem is saved. The sample board is read-only and opens only on request.

## Hosting
For an existing deployment, run `supabase/today-only.sql` followed by `supabase/garden.sql` in the Supabase SQL editor before publishing the updated frontend. For new projects run `supabase/setup.sql` first. The first migration locks dates using the Hong Kong calendar. The second adds the garden, per-account invitations and collection functions. Both preserve historical records.

On localhost, open `/?garden-preview=1` to try planting and check-ins in a separate browser-only store. In shared mode, plant names and growth summaries are public. Each user can grow one plant at a time. Each check-in day reverses one drought level before growth resumes. Seeds, sprouts and seedlings die after three consecutive missed days. Growing plants die after four. Budding plants can recover from all four drought levels. Replanting retires a dead plant. Collecting a mature plant saves its statistics after 14 growth days.

Serve docs/ as a static directory, or select main and /docs under GitHub Pages. Without cloud settings this is a browser-only preview; sample records are separate and are never uploaded.

For a shared site, run supabase/setup.sql in a dedicated Supabase project. Enable GitHub OAuth using the callback URL shown in Supabase, set the project's site and redirect URLs to the published Pages URL including the trailing slash, and configure docs/config.js with only your project URL and publishable key. Never commit the OAuth secret, database password, or a privileged server key.

In cloud mode anyone can read profiles and submitted records including notes. Signing in creates a public GitHub handle on the board. Database policies restrict edits to the owner. No automatic import of local records.

The browser distribution of @supabase/supabase-js 2.121.0 is included under its MIT license.
