---
title: "Set lower and upper integer bounds"
topic_id: addon.lycheejs.bounds
kind: guide
addon_id: lycheejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lycheejs.bounds.example1
---

Requires [LycheeJS 0.2.1-1.20.1](https://www.curseforge.com/minecraft/mc-mods/lycheejs/files/8031347).

`kubejs/server_scripts/lycheejs_bounds.js`

## Syntax

`IntBounds.of(minimum, maximum)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `minimum` | `2` | Lower bound of the range. |
| `maximum` | `5` | Upper bound of the range. |

`IntBounds.of(minimum, maximum)` sets the lower and upper bounds. Read them back with `.min` and `.max`.

## Example

```javascript
// Check a range when the server starts.
ServerEvents.loaded(event => {
	// Set the lower bound to 2 and the upper bound to 5.
	const range = IntBounds.of(2, 5)
	console.info(range.min)
	console.info(range.max)
})
```

## What it does

The example reads back 2 as the minimum and 5 as the maximum.
