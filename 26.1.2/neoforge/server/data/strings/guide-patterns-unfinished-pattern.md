---
title: Read a pattern with a missing delimiter
topic_id: core.server.guide-patterns-unfinished-pattern
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-patterns-unfinished-pattern.example
section: Server scripts
related:
  - core.server.guide-patterns-parse-simple
  - core.server.string-number
  - core.server.guide-patterns-mask-im
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

Use `.pattern()` on the parsed result to inspect the expression the reader accepted.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/apple')
	console.info(
		'Read a pattern with a missing delimiter (unfinished pattern) = ' +
			Rx.tryRead(reader).orThrow.pattern()
	)
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/apple')
	console.info(
		'Read a pattern with a missing delimiter (unfinished match) = ' +
			Rx.tryRead(reader).orThrow.matcher('apple').matches()
	)
})
```

## What it does

The reader returned the pattern `apple` and matched the string `apple`. Parsing successfully does not guarantee that a closing slash was present.
