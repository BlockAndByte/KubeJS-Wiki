---
title: Parse a regular expression
topic_id: core.server.guide-patterns-parse-simple
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-patterns-parse-simple.example
section: Server scripts
related:
  - core.server.guide-patterns-match
  - core.server.string-event
  - core.server.string-number
  - core.server.guide-patterns-unfinished-pattern
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`Rx.tryRead(reader)` returns a parse result. Read `.success` before unwrapping an unfamiliar pattern.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/apple/')
	console.info('Parse a regular expression (parse simple) = ' + Rx.tryRead(reader).success)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/[/i')
	console.info('Parse a regular expression (parse bad) = ' + Rx.tryRead(reader).success)
})
```

## What it does

Check `.success` before unwrapping a pattern. The reader accepted `/apple` without a closing slash. Prefer paired delimiters.

| Input | Result |
| --- | --- |
| `/apple/` | `true` |
| `/APPLE/i` | `true` |
| `/apple` | `true` |
| `apple` | `false` |
| `/[/i` | `false` |
