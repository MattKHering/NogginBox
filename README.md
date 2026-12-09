# Nogginbox

A pocket puzzle arcade inspired by the Copper Country. Spend a few minutes at the practice bench or play a nine-question daily circuit. A local scorebook keeps your completed runs.

**Repository** `MattKHering/NogginBox`
**GitHub description** “A pocket puzzle arcade with seven solo games, a repeatable daily circuit, and a private scorebook. Built with vanilla JavaScript.”
**Topics** `puzzle-game`, `brain-teaser`, `javascript`, `mobile-first`, `offline`

## Play

Open index.html in a desktop browser, or serve the project folder with `python3 -m http.server 8000` and open http://localhost:8000. For regular iPhone use, serve the same file on a static HTTPS host and bookmark it in Safari. All fonts, styles and game logic are included. A downloaded copy works offline in a browser that executes local HTML.

## The daily ritual

The home screen shows today's three games before you start. Each stop has three questions. Finish all nine to see your total and a breakdown by game. The local calendar date determines the lineup, questions and choice order. Replays use the same set and create another scorebook entry. For fresh puzzles, pick a practice card and play five questions from that game.

| Game | What you do | Example |
| --- | --- | --- |
| Gauge Check | Recover the missing factor in a gauge equation. | 6 × ? + 3 = 45 → 7 |
| Relay Trace | Study a digit signal for as long as you like. Hide it, then recall the requested position, counting from one. | 3 · 7 · 2 · 8 · 4 → position four is 8 |
| Switchback | Find the next reading in a series with alternating increments. | 4 · 7 · 12 · 15 → 20 |
| Bearing Shift | Start at a compass heading, turn clockwise, then counterclockwise. | West → right 180° → left 90° → North |
| Parity Gate | Choose the only pair that satisfies a parity rule and a comparison. | First odd, second smaller → 7 / 4 |
| Parcel Route | Follow a delivery slip across a four-by-four board and tap the final address. | B2 → east → north → C1 |
| Channel Scan | Count exact matches in a strip of similar two-character call signs. | B8 · 8B · BB · B8 → two B8 signals |

Each answer locks on the first tap. A correct answer earns one point. Feedback explains the answer before advancing. There is no timer. Leaving a round early discards it. A completed scorebook entry contains the local start date, mode or game, score and question count. Storage belongs to that browser and origin. Clearing site data clears the scorebook.

## Design

The visual theme draws on workshop instruments in Michigan’s Upper Peninsula. Pine-green panels, copper controls, an ivory bench and etched dial markings distinguish the daily challenge from the seven practice cards. A serif display face identifies games, monospaced labels identify categories and round counts, and large controls keep play comfortable on a phone. Feedback uses words as well as color. The main play action stays visible without a bottom navigation bar.

## Implementation

The first playable version fits in index.html. The game catalog supplies names and rules. The puzzle generator returns a prompt, four choices, a correct answer and feedback. The round controller handles reveal, answer locking and scoring. A seeded generator makes daily runs reproducible. Practice uses fresh randomness. Completed rounds use the localStorage key copper-circuit-v1. No account, API keys, external requests or backend are required.

## Product direction

See [the product plan](PRODUCT_PLAN.md) for the release sequence and acceptance checks. The practice scorecard uses up to five recent rounds per game. With at least five answers for a game, the lowest eligible accuracy determines the recommended practice. Until then, the opening scores guide the choice.

## Additional backlog

1. **Installable iPhone edition.** Add icons, a manifest and a service worker. Acceptance: after one online visit, the installed app launches and completes a circuit in airplane mode.
2. **Personal-best comparison.** Show a game's previous best and last five practice scores on its results screen. Acceptance: the first run establishes a baseline and daily runs stay separate from practice.
3. **Circuit builder.** Choose three games and save a named rotation. Acceptance: the rotation survives a reload and each game contributes three questions.
4. **Pause and resume.** Save the active puzzle, choice order and answered state. Acceptance: closing halfway through a daily run resumes the same question without awarding duplicate points.
5. **Portable scorebook.** Export versioned JSON and validate imports. Acceptance: a round trip restores every run and importing the same export twice adds no duplicates.

## Release check

At a narrow phone width and desktop width, complete all seven games, check the memory reveal, submit an incorrect answer, exit an unfinished run, repeat today's circuit, and reload the scorebook. A repeat on the same local date should show identical daily puzzles.

## Opening round and personal practice

On first launch, choose Memory, Math or Focus and a daily session length of 3, 5 or 9 puzzles. The opening round has three activities, with three trials apiece.

- **Stamp tray.** Memorize marked locations on a 3-by-3 tray, hide them, then select the same squares.
- **Balance slip.** Read the total in two bins and enter the missing count using the numeric keyboard.
- **Letterpress.** Inspect a tray of letter pairs and tap the one whose order differs.

Starting scores are the number correct in each activity. The 30-day box rotates the selected focus, the recommended practice game, and a rotating arcade game. A completed training session earns one day of progress. Missed calendar days do not reset it. The daily circuit and all seven practice games remain available independently. You can skip the opening round and return from the home screen; an unfinished baseline resumes at the first unanswered trial. Profile and plan data use the local browser key `nogginbox-profile-v1`.
