---
title: Check regular expression flags
topic_id: core.server.guide-patterns-flag-i
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-patterns-flag-i.example
section: Server scripts
related:
  - core.server.string-check
  - core.server.guide-patterns-roundtrip
  - core.server.string-case
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Rx.isValidFlag('i')`

## Example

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
