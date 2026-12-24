# Drawing a Stamp

One drawing is one file, `packages/stamps/src/drawn/<name>.json`: `label`, `family`, `note` (another
word that finds it), `first` (leads its family) and `rows`, 24 strings of 24 characters. `.` is an
empty pixel; any other character is a colour of `src/palette.json`.

Then, in `packages/stamps`: `bun run generate`, and `bun run test` at the root.

Drawings made with the drawing tool are taken in with `bun run import <art.json>`, which rewrites
`src/drawn/` and the palette from that file.

## Rules

- A dark outline in the shade of the object's own colour, light from the top left.
- The same level of detail everywhere.
- No face on an object: only people have one.
- One drawing, one meaning, and its name beside it.
- Shown at 48 px or more, never in a button, a menu or a list row.
