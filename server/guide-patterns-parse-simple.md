---
layout: wiki
title: "Parse a regular expression"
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
	const reader = new Reader('/apple/')
	console.info('Parse a regular expression (parse simple) = ' + Rx.tryRead(reader).isSuccess())
})

// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	// Load the StringReader Java class.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Create the reader object used below.
	const reader = new Reader('/[/i')
	console.info('Parse a regular expression (parse bad) = ' + Rx.tryRead(reader).isSuccess())
})
```

## What it does

Check `isSuccess()` before unwrapping a pattern. The reader accepted `/apple` without a closing slash. Prefer paired delimiters.

| Input | Result |
| --- | --- |
| `/apple/` | `true` |
| `/APPLE/i` | `true` |
| `/apple` | `true` |
| `apple` | `false` |
| `/[/i` | `false` |
