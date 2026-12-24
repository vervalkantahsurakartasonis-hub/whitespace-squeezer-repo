# Whitespace Squeezer

Fastest Node 22 whitespace normalizer for the make.fun bounty
`u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36`.

`main.ts` reads the single file in `/input` (or `$MAKEFUN_INPUT_DIR`),
collapses every run of spaces/tabs inside a line to one space, trims
blanks at each line's start and end, keeps every LF and every other
byte exactly as read, and writes `/output/<id>.out` (or
`$MAKEFUN_OUTPUT_DIR`). It does this in one in-place pass over the
input buffer: a blank run is deferred and only materializes as a
single space when a non-blank byte follows on the same line, so
leading/trailing runs and blank-only lines disappear and an empty
input yields an empty output file.
