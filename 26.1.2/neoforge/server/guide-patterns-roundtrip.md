---
title: Convert a pattern back to a string
topic_id: core.server.guide-patterns-roundtrip
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-patterns-roundtrip.example
section: Server scripts
related:
  - core.server.string-check
  - core.server.guide-patterns-flag-i
  - core.server.string-case
  - core.server.util-regex
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/apple/i')
	console.info(
		'Convert a pattern back to a string = ' + Rx.toRegExpString(Rx.tryRead(reader).orThrow)
	)
})
```

## What it does

The result `/apple/i` preserves the case-insensitive flag.
