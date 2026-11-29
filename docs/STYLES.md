# Style packs

Ten looks you pick with `"style"` at the top of a script. A style sets the theme (black grid paper, `kit`), the caption look
and a slightly smaller presenter (`presenter.scale` 0.86) so its scenes get more of the frame; anything you set yourself wins.
Every pack is loaded in every reel, so a scene from one style can be used in another. Kai is on by default, as in every
beatreel video (`"character": "maya"`, `"echo"`, or `"none"`).

```json
{"name": "tide", "style": "flow", "character": "echo",
 "swap": {"xtool": "tide"},
 "beats": [
  {"lines": ["Tide has fifteen thousand stars."],
   "hero": {"type": "repo-stars", "repo": "tide-org/tide", "stars": 15200, "gh": "simple-icons:github", "countAt": "word:fifteen"}}]}
```

`examples/tide/` is a whole script in this style, with Echo.

**How the scenes take values**

- Every scene takes the usual item keys (`at`, `until`, `x`, `y`, `scale`, `in`, `out`, `exit`, ...). They bring their own entrances, so the automatic pop and float are off for them.
- **Times**: any key ending in `At` (`openAt`, `countAt`), `at` inside a list (`"rows": [{"t": "...", "at": "word:mac"}]`), `end` (when the scene wraps up; defaults to just before `until`), the lists `ats`, `at3`, `osAts`, the `[from, to]` pairs of `hide` and the two times in each `edges` row take a time like any other: `"word:x"`, `"next:word:x"` or seconds from the beat start.
- **Icons**: a key that shows a logo takes an Iconify name, optionally with a colour: `"gh": "simple-icons:github"`, `"apple": "simple-icons:apple#ffffff"`. `<key>Icon` works too (`"claudeIcon": "simple-icons:claude"` fills `claude`).
- **Images and video**: a path to an image or video anywhere in a scene is copied into the page.
- **Fixed text**: many scenes carry default labels from the reels they were made for. `"swap": {"old": "new"}` at the top of the script rewrites that text inside every scene.
- **Whole-frame sets** (most of workshop, showcase and flood, and `guide`) fill the frame and the presenter stands in front. `"set_shift": 170` (workshop sets it) moves them down below the caption; `"shift"` does it for one scene.
- **Colour floods**: `"floods": [{"t0": 4.2, "t1": 9.8, "bg": "#ff7a1a", "ink": "dark", "from": [50, 30], "kind": "circle"}]` at the top level fills the frame with a colour between two times (seconds of the reel); `ink` "dark" or "light" sets the text colour on it, `kind` is "circle" or "sweep".
- With a presenter, scenes keep to the space above the head (`maxH` changes that).

The keys below are the ones each scene reads; leave any out and the scene uses its default.

## fluid

Black grid paper, Archivo with red italic serif accents, left-aligned captions. App and phone cards for product stories: a paywall, a live monitor, a pull request, a price tag, share and follow cards.

| scene | keys | what it shows |
|---|---|---|
| `bug-phone` | bugs, app, tag, tagAt, findAt | a phone running "your app": bugs pop onto it, then a lens sweeps over and rings each one |
| `fix-list` | hw, num, rows | a headline card: number square + slam words, then a list of bugs that get struck and ticked |
| `clip-card` | label, rings, tags, date, vid, img, imgPos, logos, push | a real clip in a framed card; rings, stickers and a date chip land on their words |
| `live-monitor` | url, badge, hw, chips, badgeAt | always-on monitor: LIVE dot, a heartbeat line that keeps running, metric chips landing on words |
| `drag-drop` | zoneSvg, zone, svg, repo, stars, grabAt, dropAt | drag the repo into Stitch Loop: a cursor grabs the GitHub card and drops it in the dashed zone |
| `findings` | panels | numbered findings: three panels swap in place on their words, a chip row below tracks 1 2 3 |
| `giant-words` | lines, burstAt | giant stacked words for a turn in the story (on the red page) |
| `code-fix` | file, tag, lines, pill, typeAt, delAt, cps, pillAt | a code editor writing the fix: removed line struck red, new lines typed in green, a pill and an underline |
| `pull-request` | svg, repo, n, hw, prSvg, add, del, loopSvg, by, checks, pill, openAt, pillAt | a GitHub pull request card: title slams in, checks tick, a "for you" pill points at the author |
| `review-merge` | hw, items, mergeSvg, mergedSvg, clickAt | your part: a checklist that ticks on "review" and "approve", then the merge button gets clicked |
| `job-post` | org, role, rows, skills, skillsAt, hireAt | a job post: the AI developer role lands on its word, then HIRED |
| `launch-growth` | hw, flag, notes, pill, flagAt, pillAt | still improving after launch: the line climbs to the LAUNCH flag, the flag plants, the line keeps going |
| `share-sheet` | thumb, title, handle, people, pickAt, sendAt | share: a reel in a share sheet, the dev friend gets picked, Send (the presenter stands bottom-right) |
| `host` | img | a character image that rises in from the bottom edge |
| `follow-keyword` | word, img, name, sub, letterAt, clickAt | follow: letter tiles pop into a red pill one by one (the comment-keyword look), the profile card below flips to Following |
| `tracker-dock` | svg, name, status, steps, doneAt, hide | a persistent tracker dock at the bottom (the references keep a small progress card on screen): steps light up as the story reaches them, the status line changes; hidden while a tall scene needs the room |
| `paywall` | hw, app, title, sub, buy, drainAt, cursorAt | the paywall: a trial-expired dialog, the days run out, the Buy button pulses and the cursor goes for it |
| `unlock` | hw, chips, openAt | the paywall opens: a padlock unlocks and turns green, three "no …" chips land |
| `app-logo` | img, hw, tag, burst, tagAt | meet the app: its logo lands with rings, the name stacks in word by word |
| `old-vs-new` | a, b, vsAt, winAt | the old one vs the new one: rows tick and cross, a VS badge slams, the winner glows |
| `connections` | n, logo, file, size, pill, pill2, pauseAt, resumeAt, pillAt | speed: one file split into parallel connections that fill at their own pace; pause freezes them, resume carries on |
| `browser-plugin` | browsers, tab, url, logo, btn, files, logosAt, btnAt, batchAt | browser integration + batch: a browser page gets the download button, browser logos land, files drop into a list and fill |
| `no-sign` | cards | no subscriptions, no ads: two offending cards get a red "no" sign drawn over them and fade |
| `price-tag` | old, price, sub, chips, strikeAt, freeAt | completely free: a $0 price tag swings in on its string, confetti, three proof chips |

## code

The fluid look for code tools: code morphing from one language to another, an agent at work in a terminal, a spotlight reveal, a wall of names, languages flowing into one.

| scene | keys | what it shows |
|---|---|---|
| `code-morph` | hw, fromSvg, fromFile, toSvg, toFile, from, morphAt, to | code that rewrites itself: a TypeScript file scrambles line by line into Rust, the tab and its logo switch |
| `agent-at-work` | logos, title, code, done, prompt, promptAt, replyAt, reply, codeAt, cps, doneAt | your AI agent at work: a prompt, a reply, Rust being written, a green "bridge ready" |
| `spotlight` | lines | a turn in the story: a spotlight swings on and lands on the words |
| `name-wall` | hw, tiles, arrow, img, to, tickAt, toAt | a wall of tiles: the ones already named cascade in, the rest land on their words, then every tile gets a tick and the target pops |
| `languages-flow` | langs, img, to | languages arrive one by one and flow into Rust |

## devkit

The fluid look for developer kits: gauges, repo badges, an agent deck, a slash-command menu, hooks firing, installs, setup toggles, a usage dashboard, a heatmap.

| scene | keys | what it shows |
|---|---|---|
| `battery` | logo, title, from, to, fullAt, chargeAt | a battery that charges up to full on "powerful" |
| `repo-badges` | stamp, badges, stampAt | repo badges slam in, values roll |
| `agent-deck` | label, cards, aicon, count, countAt, dealAt, hl, hlAt | a deck of ready-made agent cards deals out, the count rolls |
| `slash-menu` | title, logo, tabs, typed, typeAt | typing "/" opens the command menu; a tab switch shows skills |
| `hook-fire` | label, rows, count | events fire hooks: a lightning bolt runs the script, a tick lands |
| `install` | title, outl, cmd, typeAt, cps, barAt, barDur | a terminal install: command types, progress fills, files land |
| `setup-toggles` | logo, title, rows, done, doneAt | your setup panel: switches flip on one by one |
| `usage-dashboard` | line, title, logo, kpis, bars, chartAt, barsAt | a usage dashboard: KPIs roll, a line chart draws, bars rise |
| `heatmap` | cols, title, sub, tip, stats, tipCol, tipRow, tipAt, statsAt | coding activity: a heatmap fills on a diagonal, a tooltip lands on the hottest day |
| `merge-orbit` | chips, img, name, word, mergeAt, wordAt | everything orbits in and merges into one tile |
| `boost-gauge` | depth, back, front, title, max, fullAt, chargeAt, titleAt | the logo spins in as a 3D coin while the gauge charges to MAX. `front` is the logo; `back` is the same logo in a darker colour for its depth (defaults to `front`) |

## objects

Real objects around a phone: a drawer, a second screen, widget grids, an icon wall, live stats, an on-air media card, a layout editor, a dusty old phone.

| scene | keys | what it shows |
|---|---|---|
| `drawer` | tag, liftAt, tagAt, qAt | a drawer slides open in the dark, a torch finds the old phone, dust floats, the phone lifts |
| `wasted-phone` | lbl, stamp, days, stampAt | a phone that sleeps: zzz, the days-unused counter runs, WASTED slams |
| `second-screen` | label, goodAt, secondAt, screenAt | a monitor and an empty dashed slot; the phone slides into it: second screen |
| `boot` | img, name, onAt, nameAt | the phone powers on: scanline flash, the logo pops with rings, the name types out |
| `turn-landscape` | chip, turnAt, chipT | the phone turns to landscape and the 12 x 6 grid draws on its screen |
| `widget-grid` | tiles, label, pc, pcl, dashAt, pcAt | widget tiles fly into the landscape phone and build the dashboard; a PC link chip lands |
| `icon-wall` | icons, label, n, countAt | a wall of widget icons floods in from the centre; the count runs to 120+ |
| `live-stats` | cards | three live monitor cards: CPU, GPU, RAM pop on their words, charts draw, numbers count |
| `phone-screenshot` | img, hl, chips, title, titleAt | a real screenshot in a landscape phone: slow push, highlight boxes draw and logo chips pop on their words |
| `media-on-air` | art, spot, track, artist, obs, playAt, obsAt | music player on a phone (play tap, progress runs), then an OBS card slams in and goes ON AIR |
| `control-deck` | title, keys | a control deck: keys light and press in a wave, tap ripples; mute, lock and screen-off land last |
| `layout-editor` | dragIc, dragAt, sizeAt | the layout editor: a cursor drags a widget into a slot, then stretches another by its corner |
| `widget-picker` | title, rows, stamp, stampAt | a widget picker: toggles flip on for the ones you need, off for the rest; a check stamp lands |
| `os-tiles` | title, os | three OS tiles flip in on their words, each with a check |
| `dusty-phone` | stamp, stampAt | the old phone, dust and a cobweb; days unused; UNUSED stamp |
| `phone-stand` | img, stamp, lightAt, stampAt | the phone stands on a desk stand, its screen lights with the real dashboard, sparkles, NEW PURPOSE |

## world

One studio set that plays out over many lines (`studio-world`), with small characters, a camera box and a style reel.

| scene | keys | what it shows |
|---|---|---|
| `studio-world` | imgs, icons, clips, st, loveAt, wishAt, simAt, aiAt, meetAt, nameAt, osAt, powerAt, upAt, refAt, ytAt, tellAt, prompt, createAt, anAt, editAt, its, claudeAt, codexAt, agentsAt, buildAt, newAt, styleAt, sty, moreAt, bestAt, shotAt, everyAt, revAt, impAt, anotherAt, freeAt, openAt, usesAt, accCodexAt, accClaudeAt, capOffAt |  |
| `studio-world-lite` | icons, loveAt, wishAt, simAt, aiAt, meetAt, nameAt, osAt, powerAt, upAt, refAt, ytAt, tellAt, prompt, createAt, anAt, editAt, its |  |

## social

Creator-tool cards: an icon flip, follower growth, a swipe file of hooks, ranked ideas, a caption check, a carousel, a week planner, a profile audit, an assistant chat.

| scene | keys | what it shows |
|---|---|---|
| `icon-flip` | ig, claude, gh, osAt, flipAt | hook: headline + a big Instagram icon that flips over to Claude; open-source chip; sparks |
| `follower-growth` | ig, posts, claude, from, to, growAt | your account grows: profile header, follower count runs, the growth line draws with an arrow |
| `repo-name` | nmw, gh, owner, repo, desc, lang, at3, stars | the name lands word by word over a GitHub repo card; stars count up |
| `skill-burst` | claude, skills, nAt, n, endAt, startAt | Claude in the middle, 13 skill chips fly out of it into a grid, the count runs to 13 |
| `swipe-file` | search, rows, query, rowsAt, vAt | real swipe-file output: a search bar types the niche, ranked rows slide in, multiples count, the top row gets VIRAL |
| `hook-ranking` | hooks, shootAt | real hook ranking: three hooks, score bars fill, the top one is STRONG and gets SHOOT THIS |
| `formula-cloud` | names, hi, n, nAt, litAt, line | 26 hook formulas: the count runs, the formula names rain into a cloud, one lights up and a script line types |
| `caption-check` | ig, vis, cut, checks | real caption lint: what the feed shows before "... more", the 125 cut line, PASS rows tick in |
| `carousel` | slides, swipeAt, gap | a carousel: 5 slides in a strip, it swipes slide to slide, dots follow |
| `week-planner` | cal, plan, endAt, startAt | a week planner: day columns, post chips drop into days |
| `profile-audit` | rows, score, auditAt | profile audit: score ring counts to the total, rubric rows mark pass / fix |
| `assistant-chat` | ask, claude, reply, cards, ansAt, tagAt | assistant chat: you ask, Claude types, then answers with three ready cards |
| `free-open-source` | gh, claude, freeAt, capOffAt, openAt, dark, bg, desk, full, dust | free + open source: FREE stamp, $0 counter, GitHub / MIT / Claude chips |

## workshop

Lit physical sets that fill the frame: a desk lamp, a flip counter, a pegboard, a corkboard, a typewriter, a receipt printer, a wall calendar, a helper robot. The scenes from `new-hire` to `ring-light` are drawn for 16:9 (`"format": "16:9"`).

| scene | keys | what it shows |
|---|---|---|
| `desk-lamp` | fol0, claude, gh, onAt, osAt, plugAt, from, to | hook v2: lamp clicks on over a real iPhone lying on the desk, Instagram profile greyed out; the Claude plug clicks in, the grid comes alive, likes fly |
| `flip-counter` | seq, notes, growAt | grow v2: flip-board follower counter on the wall; the real iPhone on a stand counts the same number; notification banners drop in |
| `toolbox` | nmw, gh, openAt, at3, stkAt | a wooden toolbox under a spotlight; lid swings open, glow pours out, the brass plate names it word by word, stickers slap on |
| `pegboard` | claude, skills, nAt, n, endAt, startAt | pegboard: 13 skill tags drop onto pegs and swing; the stencilled 13 and a Claude plate light up |
| `corkboard` | cards, hot, mult, magAt, markAt, lblAt | detective corkboard: reel polaroids pinned, red string runs, a magnifier slides to the outlier, marker circles 53x |
| `bulb-notes` | hooks, shootAt | a bulb drops on its cord, flickers on; sticky-note hooks slap onto the wall with scores; SHOOT THIS |
| `typewriter` | names, hi, fname, n, nAt, litAt, line | typewriter types the hook on paper; a card-index box flips through 26 formula tabs |
| `receipt-printer` | ig, vis, cut, checks, snipAt | receipt printer prints the caption; dashed cut line at 125; scissors snip; PASS stamps |
| `clothesline` | slides, swipeAt, gap | clothesline carousel: slides pegged on a line, the line slides slide to slide under a moving spot |
| `wall-calendar` | cal, plan, endAt, startAt | a paper wall calendar unrolls; sticky notes slap onto the days |
| `clipboard` | rows, auditAt, score | clipboard audit: checklist ticks in red pen, the score is circled like a graded test |
| `helper-robot` | ask, claude, cards, ansAt, tagAt | robot v2: eyes on its face screen (blink, look), Claude badge on the chest, neon sign, idea cards |
| `conveyor` | steps, claude, everyAt, end, startAt | conveyor belt: a content box rides through stations; each station stamps it with a check |
| `price-padlock` | gh, freeAt, openAt, capOffAt, icn, handle, pfp, name, posts, following, bio, link, hls, thumbs | a $0 price tag swings in on its string, FREE stamps it; an open padlock pops its shackle (open source) |
| `phone-desk` | seq, claude, fol0, notes, gh, osAt, plugAt, from, growAt, growStart, wd, ws, wy, ghl, owner, repo, files, desc, topics | hook + grow in one continuous set (full frame): a big iPhone on your greyed Instagram profile; OPEN SOURCE sticker; on "Claude" the Dynamic Island expands into a Claude live activity and the grid comes alive; then the headline ... |
| `new-hire` | claude, fol0, claude2, claudeAt, npAt, hireAt, phAt | hook: dark office; desk lamp; a brass nameplate INSTAGRAM MANAGER slides on; the Claude robot rises into the chair; NEW HIRE stamp; then the iPhone slides in beside it and its Dynamic Island opens into Claude's live activity |
| `task-board` | claude, title, rows, stamp, stampAt | to-do whiteboard: the robot points, task rows write in with their object icons and get ticked on their words; ALL HANDLED |
| `repo-monitor` | ghs, ghd, pushAt, osAt, stars | monitor on a desk: a browser on the real GitHub repo page; OPEN SOURCE stamp; camera pushes into the README-ish About |
| `assembly-line` | title, steps, claude, end, startAt | the content workflow as a long assembly line; stations light in turn, the box gets a check at each; FILM is the one step with YOU |
| `clapperboard` | title, sub, cmd, snapAt | chapter clapperboard snaps: a title card for the next section |
| `idea-machine` | idea, claude, hooks, feedAt, hooksAt | give Claude an idea: an idea note flies into the Claude machine, which prints three scored hooks |
| `edit-timeline` | beats, warn, end, warnAt | a film editing timeline: the real beat sheet (HOOK / MID / CTA blocks with seconds), playhead runs, warning sticky |
| `format-drawers` | formats, best, bestAt | content formats worth exploring: format drawers pull out with outlier multiples, the best one glows |
| `bio-fix` | fol0, fixes, s0, fixAt, s1 | profile fixes: the phone's bio gets rewritten, FIX notes peel off to checks, the score meter climbs |
| `curtain-reveal` | - | BUT THAT'S NOT ALL: a curtain pulls open on a lit cabinet of more skills |
| `set-tour` | comments, pfp, handle, reply, dmav, dmIn, dmOut, perf, labels, ats | a camera tracks along six mini sets: calendar, Stories, comments, DMs, repurposing, performance; each comes alive on its word |
| `red-pen` | parts, s0, strikeAt, s1, tag1 | humanizer: a printed draft; red marker strikes the AI phrases, handwritten fixes land; detector meter swings from FLAGGED to human |
| `copy-link` | ghs, copyAt | install step 1: the browser on the repo; the cursor clicks the URL bar, it highlights, Copied toast |
| `terminal-install` | outl, cc, prompt, typeAt, typeD, enterAt, outGap | install step 2: Claude Code in a terminal; the link is pasted, the prompt types, Enter, the install output streams with checks |
| `slash-autocomplete` | cmds, cc, picks, runAt | slash commands: typing "/ig" opens the autocomplete list; the highlight moves to each named command; the last one runs |
| `best-part` | key, ig, ats | the best part: four objects across the frame on their words: $0 tag, open padlock, API key with a NO sign, unplugged Instagram cable |
| `approve-stamp` | claude, draft, handAt, approveAt, pubAt, youAt | review gate: Claude slides a finished draft across the desk; your hand stamps APPROVED, then your finger presses Publish |
| `ring-light` | sign, pfp, onAt, signAt, apps, dock | creators: a phone on a tripod under a ring light that clicks on; REC blinks; a neon CREATORS sign |

## showcase

Full-frame rooms with Wrenchy, a little red helper bot (`room-build` to `mint-free`), plus product scenes: a laptop and phone, podiums, a crate opening, hot reload, comment and DM outros.

| scene | keys | what it shows |
|---|---|---|
| `laptop-phone` | apple, win, cableAt, macAt | hook: a Windows laptop and an iPhone under a desk lamp; a cable draws between them; a ghost MacBook gets NO MAC stamped on it |
| `laptop-stars` | gh, desc, stars, countAt | a laptop shows the GitHub repo; the Star counter runs to 15.7k and gold stars burst out of the screen |
| `puzzle-snap` | win, tux, apple, snapAt | two puzzle pieces, iPhone apps and Windows / Linux, slide together and snap: SOLVED |
| `pedestal-swap` | xcode, lock, gh, nameAt, osAt, altAt | Xcode on a pedestal with a MAC ONLY padlock tag; the xtool plate types in beside it, OPEN SOURCE sticker, swap arrow |
| `fly-to-phone` | swift, swiftw, flyAt, appAt | the Swift bird flies along an arc into the iPhone, where a new app icon pops onto the home screen |
| `podiums` | pods, ats | three podiums: Linux, Windows, WSL light up on their words and get checks |
| `build-terminal` | lines | terminal: xtool new, then xtool dev: build, sign, install lines stream on their words |
| `app-install` | swiftw, doneAt, instAt | install: the home screen; HelloApp's icon fills its progress ring, then it opens full screen |
| `crate` | intAt | a wooden crate stamped 2.0 BETA drops into a spotlight, caution tape across it |
| `crate-open` | feats, ats | the crate opens; three new features rise out: Xcode projects, macOS apps, hot reloading |
| `hot-reload` | editAt, reloadAt, nrAt | hot reload: code editor and phone side by side; the line edits, the phone flashes and updates, Reloaded toast, NO REBUILD |
| `free-seal` | gh, freeAt, openAt | free + open source: FREE stamp lands on a $0 card, gold OPEN SOURCE seal with the GitHub mark, MIT ribbon |
| `comment-dm` | pfp, handle, linkic, link, ghd, repo, repoDesc, name, bio1, bio2, user, followAt, cmAt, kw, replyAt, dmAt | outro: your profile card, then the comment XTOOL with your reply, then an Instagram DM notification drops with the link + repo preview |
| `badge-dm` | pfp, name, handle, bio1, kw, igs, linkic, link, ghd, repo, repoDesc, followAt, cmAt, replyAt, dmAt, bgk | outro v2 (own style): your profile as an ID badge swinging in on a lanyard; your comment printed by a label maker (XTOOL tape); your reply on a sticky note; a paper plane flies in and unfolds into the DM card with the link + ... |
| `ig-dm` | icn, handle, pfp, name, bio1, bio2, site, youav, igapp, link, cmAt, kw, replyAt, dmAt, capOffAt | outro v3: real Instagram, dark mode, full screen: your profile; the comments sheet slides up, XTOOL comment + your reply; an iOS notification drops from the top with only the hyperlink |
| `dm-cards` | icn, pfp, handle, name, bio1, bio2, site, youav, igapp, link, followAt, cmAt, kw, replyAt, dmAt, capOffAt, ghp, bgk | outro v4: visitor's view as cards: profile card (Follow / Message), comments card, iOS notification with your photo + username + link |
| `room-build` | apple, win, plugAt, macAt | 1 hook: room; laptop types; Wrenchy walks in dragging the cable and plugs the iPhone in; apps pop onto the phone one by one; NO MAC stamp |
| `star-space` | ghp, win, tux, apple, countD, stars, countAt, shrinkAt, snapAt | 2 stars + problem: space; the repo card's star counter rolls with a chart drawing under it while Wrenchy rides the line; the card shrinks into the top pill; two puzzle pieces drift in, Wrenchy shoves them together: SOLVED |
| `blueprint` | xcode, lock, swift, os, swiftw, gh, nameAt, osAt, altAt, phAt, buildAt, deployAt, swiftAt, osAt2, osAts, end | 3 xtool: blueprint; Wrenchy types xtool on a terminal plate; Xcode (MAC ONLY) slides away; the plate builds (progress), a package flies to the iPhone and an app pops; the Swift badge lands; Linux / Windows / WSL chips light ... |
| `code-room` | swiftw, installAt, createAt, compileAt, signAt, doneAt | 4 how it works: code room; laptop terminal + iPhone; step chips light on their words; the compile bar counts %; a cert seal stamps the package; Wrenchy carries it along the cable; the phone's ring fills and Hello, world! opens |
| `garage-crate` | feats, intAt, openAt, ats | 5 2.0 beta: garage; the crate slams down in a dust puff; Wrenchy walks over and levers the lid off; three features fly out on their words |
| `fire-edit` | editAt, nrAt | 6 hot reload: fire; every keystroke in the editor shows up on the phone at once; a reload counter ticks; the Rebuild bar is crossed out: NO REBUILD |
| `mint-free` | gh, freeAt, openAt | 7 free: mint; $0 card, FREE stamp, OPEN SOURCE seal spins in, MIT tag; a confetti stream keeps falling; Wrenchy waves the GitHub flag |

## flow

UI cards that follow a tool from search to install: search results, repo stars, a name being built, host tabs, a compile, race lanes, flip cards. `guide` adds a small orange robot that walks between them and a repo pill at the top; `floods` colour the whole frame behind them.

| scene | keys | what it shows |
|---|---|---|
| `app-drop` | cols, appg, appAt | iPhone: home tiles keep dropping in; your app lands in the middle |
| `needs-list` | rows, noAt | what you need: rows tick in one after another; the Mac row gets the red cross and the card shakes |
| `repo-stars` | repo, gh, stars, countAt, countD | the repo card: stars run the whole line, the chart draws under them, little stars keep flying into the count |
| `padlock-chain` | apple, openAt | the Mac-only padlock rattles on its chain; on "problem" the shackle springs and the lock turns green |
| `name-build` | name, gh, cmd, nameAt, osAt | the name: a terminal types it, the wordmark builds, the open-source tag slaps on |
| `tool-swap` | xcode, apple, os, altAt, xAt | swap: Xcode (Mac only) slides aside, xtool (any OS) takes its place |
| `host-tabs` | hosts, end | one terminal, three hosts: tabs light up, the prompt changes, the same command types again each time |
| `compile` | tree, createAt, compileAt, end | create + compile: the command types, the file tree grows, the compile bar fills with a running percent |
| `version-roll` | verAt, betaAt | v1.0 rolls up to 2.0, the BETA ribbon drops, sparks keep popping |
| `scan-list` | feats, end | what 2.0 adds: a scan line keeps sweeping, each row ticks on its word |
| `live-edit` | txt, end | hot reload: every keystroke shows up on the phone at once, the reload count keeps going |
| `race-lanes` | nrAt, end | rebuild vs hot reload: the rebuild bar crawls with a spinner while the hot-reload lane keeps flashing done; then the rebuild lane is crossed out |
| `price-swing` | gh, end, freeAt, openAt | the price tag swings on its string the whole time; $0 lands, then the open-source licence clips on |
| `search-results` | srch, res, q, typeD, tagAt | search: the question types itself, results load in, every one comes back with a red "needs a Mac" tag |
| `error-pile` | errs, warn, openAt | errors pile up one after another; on "problem" they all get thrown off and SOLVED lands |
| `node-graph` | nodes, edges, log, doneAt, installAt | node graph: the build splits to your Apple ID and the certificate, comes back signed, then streams to the iPhone; the log keeps writing |
| `flip-cards` | title, feats, end | three numbered cards fanned out, swaying; each flips on its word to show what 2.0 adds |
| `guide` | path, end, reacts, looks, pillAt | the guide and the repo pill: one object across the whole reel; the guide is a little black kitty (cream sticker outline so it reads on black too) that hops and walks from card to card, swings its tail, blinks, twitches an ear ... |

## flood

Kinetic type on full-colour floods: a big hook, words that wave, shatter and stack into bars, rings with a counter, coin rain, a seal stamp. `backdrop` and `repo-pill` run under and over the whole reel.

| scene | keys | what it shows |
|---|---|---|
| `backdrop` | bg, deco, dc | a plain full-frame backdrop for the UI cards kept from v3 (sits under them) |
| `kinetic-hook` | bg, appg, buildAt, appAt | hook: EVER WANTED TO / BUILD / AN iPHONE APP, a flat phone fills with app tiles and your app lands |
| `ban-ring` | bg, apple, haveAt, macAt | NO MAC: a big Apple shape, a prohibition ring draws over it, MAC? slams, the frame shakes |
| `puzzle-flat` | bg, tux, win, apple, snapAt | puzzle: YOUR PC and iPHONE APPS keep sliding toward each other and snap on "problem"; SOLVED slams |
| `letter-tiles` | bg, name, gh, nameAt, osAt | the name: x t o o l drop in on coloured tiles, then an OPEN SOURCE band slides through with a running marquee |
| `circle-swap` | bg, xcode, apple, altAt, xAt | swap: the Xcode circle slides left and greys out, an arrow draws, the xtool tile grows on the right |
| `build-deploy` | bg, swift, appg, buildAt, deployAt, swiftAt | build & deploy: a flat laptop with the Swift bird, a build ring fills, then packets fly the arc to a flat phone that fills with the app |
| `word-bars` | bg, os | EVEN FROM: three bars wipe in, one per word, with the OS logo and the name |
| `seal-install` | bg, pkg, chk, signAt, installAt, doneAt | sign + install: the app box gets a seal stamped on, then drops into a flat phone; a ring fills and a check pops |
| `wave-word` | bg, getsAt, wordAt | BUT HERE'S WHERE IT GETS / INTERESTING: the big word's letters keep bouncing in a wave |
| `rings-counter` | bg, verAt, betaAt | LATEST: 1.0 rolls to 2.0 between two counter-rotating dashed rings; BETA bounces on |
| `morph-disc` | bg, feats | what 2.0 adds: one white disc in the middle morphs from icon to icon on each word; the label flips; three steps fill |
| `shatter-word` | bg, nrAt | REBUILD with a crawling bar and a spinner, then the word shatters and NO REBUILD slams |
| `coin-rain` | bg, gh, freeAt, openAt | FREE: $0 lands, coins keep raining behind it, the OPEN SOURCE band sweeps in |
| `repo-pill` | pillAt, end | the repo pill on its own (no guide in this cut) |
