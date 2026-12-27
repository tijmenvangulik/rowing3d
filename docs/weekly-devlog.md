# Weekly Stillwater development

The Metatron job `rowing-weekly-development` starts a fresh AI development session each week.
The job uses `openai-codex/gpt-6.2-astra` with high thinking.
The job develops the game. The devlog documents the resulting work, not the other way around.

## Schedule

The job starts each Saturday at 14:33 AST (UTC−04:00), or 18:33 UTC.
The first scheduled date is 2 January 2027.
The start is four hours before the stated weekly quota reset at 18:33 AST.
The calendar uses `Etc/GMT+4` to keep AST fixed through daylight-saving changes.
The schedule does not inspect or change the provider's actual quota window.
Check `pi-schedule list` for the current enabled or paused state.

## Continuing development commission

Alex authorizes recurring AI development under `AGENTS.md` and the project's creative direction.
The session does not wait for another manual commission each week.
Read the design checklist, map history, atlas, review notes, current code and previous run results.
Choose and implement a meaningful next increment. New original courses, connected regions,
new capabilities, ride improvements and fixes are all in scope.
The existing eight rides are a starting point, not a limit.

The Lock Flight notebook proposes a working lock, quarry and hillside aqueduct.
A first useful increment could prove one lock and its view from the seat.
The session can choose a stronger next increment from current evidence and rider feedback.
Do not repeat completed work or promise an entire new course every week regardless of quality.
Preserve existing rides, route IDs, saved profiles and rider progress.

The session may change game source, tests, tools, original course data, review notes,
original thumbnails and nonmusical effects, the atlas, build integration and documentation.
The session must not change its instructions, the release workflow, credentials, vendor code,
private inputs, proprietary game assets or the music recordings.
Reuse existing local music and credits. Do not fetch or generate music.
Do not weaken checks to make unfinished work pass.
Update explicit lineup expectations and add coverage when adding a course.

## Devlog and release

Write the devlog about the implementation performed during the session.
Build on the existing illustrated design voice and use real ride views.
Describe the idea, visible choices, effort, revisions and remaining questions.
Keep proposals, prototypes and playable features distinct.
A substantial new increment can receive a new dated entry linked from `blog/index.html`.
Keep stable URLs and one source for each article.
Do not publish deployment articles, filler, invented progress or invented rider feedback.

Release only when worthwhile development passes validation.
A release means a checked push to `main` and a GitHub Pages deployment, not a version tag or announcement.
The runner rejects documentation-only releases. If nothing changed, the runner skips publication.
If an attempt remains unfinished or fails checks, preserve the work and record the blocker privately.
The session must not discard unfinished work to leave a misleading clean result.
Do not publish logs, credentials, private conversations, private reasoning or quota information in the devlog.

## Runner procedure

The job runs in `/synq/metatron/repos/rowing`.
The runner refuses a dirty checkout, another branch or unpublished local commits.
The runner pulls `origin/main` with `--ff-only` before starting the AI turn.
The runner updates the pinned renderer and installs locked dependencies.
The checkout must contain the existing Git LFS recordings, not pointer files.

The AI session implements, tests and documents the increment but does not commit or push.
The runner checks changed paths and requires implementation changes for a release.
The runner repeats the full tests, packed overlap scan, full build and Pages artifact checks.
The same app contains the lazy test catalog, unlocked by `/testmaps` in the map search.
The release check verifies the unlock without fetching remote scene assets.
The runner checks the current original lineup, thumbnails, old bookmarks and devlog navigation in Chromium.
The session also runs relevant turn, clearance, visibility, profile, terrain, ring and stereo checks.
Browser release checks keep sound off and do not establish physical headset or audio behavior.
Record Quest 2 checks separately and leave untested hardware checks open.

The runner commits the implementation and documentation together and pushes `main` without force.
The runner checks GitHub Actions and the public game, blog, entry and atlas responses.
Failed checks prevent publication. Failed pushes preserve the local commit.
A lock prevents overlapping scheduled runs, but does not block interactive editors.
Avoid editing the checkout during a run. Unfinished or concurrent work stops the next run for review.

The AI turn has a 3-hour limit. The complete job has a 3-hour 45-minute limit.
Finish earlier when the increment is complete. Reserve time for checks and the devlog.
The complete limit leaves 15 minutes before reset.

## Inspect and manage the job

The runner and full development prompt remain under `/synq/metatron/jobs/rowing-devlog/`.
The directory name is historical; the task is continuous game development.
Read `prompt.md` to inspect the actual task and `run.sh` to inspect release gates.
The runner saves logs and captures under `/synq/metatron/jobs/rowing-devlog/results/`.
The repository-scoped deploy key stays outside Git in a private persistent directory.

```sh
pi-schedule list
pi-schedule pause rowing-weekly-development
pi-schedule resume rowing-weekly-development
pi-schedule run rowing-weekly-development
```

A manual run uses the current date. The job does not create additional schedules or delegate work.
