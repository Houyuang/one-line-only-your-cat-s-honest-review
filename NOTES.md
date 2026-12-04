# Production Notes — One-Line Cat Review

## Pool

- Pool slug: `u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af`
- When this entry was swept on 2026-12-04, the pool was still open,
  with a listed deadline of 2026-12-07T15:10:00.000Z.
- Entry was free: the requirements check showed no fee to join.

## The entry

The brief called for exactly one line, no more than 120 characters,
written in a cat's voice as an honest review of the human it lives
with. Four things had to fit inside that single line:

1. The standard of the feeding service.
2. Doors being shut.
3. A laptop that doubles as the cat's bed.
4. A position on 3am zoomies.

Two angles were ruled out as minefields — anything built around a
can opener, and anything built around an empty bowl — and neither
shows up in the finished line.

The final entry comes to 116 characters on a single line, four
characters inside the cap, counted on the line exactly as it sits
in `entry.txt`. All four required points are covered. The zoomies
carry an outside consequence (the neighbours turning up), and the
line closes with an action — the cat rehoming its human — rather
than a score out of five.

## How the line was arrived at

A first draft managed only one of the four required points and was
thrown out. The replacement was drafted against a checklist taken
directly from the brief and ticked every box, but it then lost a
blind head-to-head sparring round. The winning rival did two things
better: its zoomies had an external fallout, and it ended on an
action instead of a judgement. The current version takes on both
lessons, and on that basis it passed the line's QC review.

## Package contents

- `entry.txt` — the review itself, as plain text.
- `main.ts` — the runnable program; it finds the `entry.txt` sitting
  beside it and writes its contents to stdout, byte for byte.
- `draft-v1.txt` and `draft-prev.txt` — earlier attempts, kept
  alongside the final files.

## Runtime port (Deno → Node 22)

The runner was originally written against Deno APIs, but the grader
executes the program as `node main.ts` under Node 22, where the
Deno version cannot run. `main.ts` has therefore been ported to the
Node 22 standard library only (`node:` imports): it resolves
`entry.txt` from its own module URL, reads the file, and writes it
verbatim to stdout, exiting with code 1 and an error on stderr if
the read fails. The entry itself — `entry.txt` — is unchanged.

## Status

The entry is complete and has passed QC review. It is being held
for a separate submission approval; nothing has been submitted yet.
