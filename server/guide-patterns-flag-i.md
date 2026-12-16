---
layout: wiki
title: "Check regular expression flags"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	console.info('Check regular expression flags = ' + Rx.isValidFlag('i'))
})
```

## What it does

The flag check accepts a single character. The tested flags `g` and `z` returned false.

| Input | Result |
| --- | --- |
| `i` | `true` |
| `m` | `true` |
| `s` | `true` |
| `u` | `true` |
| `d` | `true` |
| `x` | `true` |
| `g` | `false` |
| `z` | `false` |
