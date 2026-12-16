---
layout: wiki
title: "Match a string without regard to case"
section: Server scripts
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
		'Match a string without regard to case = ' +
			Rx.tryRead(reader).getOrThrow().matcher('APPLE').matches()
	)
})
```

## What it does

The case-insensitive expression matches the full uppercase string `APPLE`.
