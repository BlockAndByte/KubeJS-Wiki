---
title: Read regular expression flag masks
topic_id: core.server.guide-patterns-mask-im
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-patterns-mask-im.example
section: Server scripts
related:
  - core.server.string-number
  - core.server.guide-patterns-unfinished-pattern
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`Rx.getFlags('im')`

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the RegExpKJS Java class.
	const Rx = Java.loadClass('dev.latvian.mods.kubejs.util.RegExpKJS')
	console.info('Read regular expression flag masks = ' + Rx.getFlags('im'))
})
```

## What it does

The combined mask for `im` is 10. Repeating `i` keeps its value at 2.

| Input | Result |
| --- | --- |
| `i` | `2` |
| `m` | `8` |
| `s` | `32` |
| `u` | `64` |
| `d` | `1` |
| `x` | `4` |
| `g` | `0` |
| `z` | `0` |
| `im` | `10` |
| `is` | `34` |
| `ii` | `2` |
| `ims` | `42` |
| `ix` | `6` |
| `iu` | `66` |
| `ms` | `40` |
