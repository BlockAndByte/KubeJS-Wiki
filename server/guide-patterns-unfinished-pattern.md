---
layout: wiki
title: "Read a pattern with a missing delimiter"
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
	const reader = new Reader('/apple')
	console.info(
		'Read a pattern with a missing delimiter (unfinished pattern) = ' +
			Rx.tryRead(reader).getOrThrow().pattern()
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
			Rx.tryRead(reader).getOrThrow().matcher('apple').matches()
	)
})
```

## What it does

The reader returned the pattern `apple` and matched the string `apple`. Parsing successfully does not guarantee that a closing slash was present.
