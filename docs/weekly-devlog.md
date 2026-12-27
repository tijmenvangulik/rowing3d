# Weekly AI devlog job

The Metatron job `rowing-weekly-devlog` maintains Stillwater's illustrated devlog.
The job uses `openai-codex/gpt-6.2-astra`, not the interactive default model.

## Schedule

The job starts each Saturday at 14:33 AST (UTC−04:00), or 18:33 UTC.
The first scheduled date is 2 January 2027.
The start is four hours before the stated weekly quota reset at 18:33 AST.
The calendar uses `Etc/GMT+4` to keep AST fixed through daylight-saving changes.
The schedule does not inspect or change the provider's actual quota window.
Check `pi-schedule list` for the current enabled or paused state.

## Editorial direction

Read `AGENTS.md`, the design checklist, the map history and the illustrated notes before writing.
Build on `docs/devlog/monsoon/index.html` and its existing experiments.
The index at `blog/index.html` links to that entry. Keep one source for each article.
Write about the ride, visible choices, effort, experiments and recorded rider feedback.
Use real views from the playable original rides.
Distinguish playable features from proposals. The Lock Flight remains a proposal.
Do not write deployment reports, release announcements or invented progress.
Publish a weekly release only when substantive content warrants an update.
A release here means a checked push to `main` and a GitHub Pages deployment, not a version tag or announcement.
If no substantive development warrants an update, leave tracked files unchanged and record the outcome privately.
The runner skips the commit, push and deployment checks when the AI turn leaves no changes.
Do not publish quota information, logs, credentials, private conversations or private reasoning in the devlog.

## Procedure

The job runs in `/synq/metatron/repos/rowing`.
The job refuses a dirty checkout or a branch other than `main`.
The job pulls `origin/main` with `--ff-only` before starting the AI turn.
The job refuses unpublished local commits rather than publishing unrelated work.
The job updates the pinned renderer and installs locked dependencies.
The checkout must contain the existing Git LFS recordings, not pointer files.
The job does not fetch music from third-party sites.

The AI turn maintains only `blog/`, `docs/devlog/`, `docs/article.css` and `docs/map-history.md`.
The runner repeats the full tests, originals-only build, and Pages artifact checks.
The runner checks the eight-ride lineup, thumbnails, old bookmarks and devlog navigation in Chromium.
The browser checks keep sound off and do not establish headset or audio behavior.
The runner commits only allowed devlog changes and pushes `main` without force.
The runner checks the GitHub Actions result and the public game, blog, entry and atlas responses.
Failed checks prevent publication. Failed pushes preserve the local commit.
A lock prevents overlapping scheduled runs. The lock does not block interactive editors.
Avoid editing the checkout while the weekly job runs.

The AI turn has a 3-hour limit. The complete job has a 3-hour 45-minute limit.
The complete job normally finishes earlier. The limit leaves 15 minutes before reset.
A timeout or error preserves unfinished work for review.
The next run refuses unfinished work rather than discarding changes.

## Local job files

The runner and prompt live under `/synq/metatron/jobs/rowing-devlog/`.
The runner saves timestamped logs and browser captures under `/synq/metatron/jobs/rowing-devlog/results/`.
The deploy key lives outside Git in a private persistent directory.
The job uses a repository-scoped deploy key and verifies the saved GitHub host key.
Do not publish the job logs or private key.

Use these commands from Metatron:

```sh
pi-schedule list
pi-schedule pause rowing-weekly-devlog
pi-schedule resume rowing-weekly-devlog
pi-schedule run rowing-weekly-devlog
```

A manual run uses the current date. Check existing entries before adding another update.
The job does not authorize application development or additional scheduled work.
