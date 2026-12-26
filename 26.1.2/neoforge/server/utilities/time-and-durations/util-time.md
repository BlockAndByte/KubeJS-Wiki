---
title: Read the system clock
topic_id: core.server.util-time
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-time.example
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Utils.isWrapped(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `Item.of('minecraft:stick')` | Value to check with `isWrapped`. |

Read `Utils.systemTime` to check the clock. The two `Utils.isWrapped(value)` calls are separate checks on a stack and a string.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-time ' +
			((Utils.systemTime > 0) +
				' / ' +
				Utils.isWrapped(Item.of('minecraft:stick')) +
				' / ' +
				Utils.isWrapped('stick'))
	)
})
```

## What it does

The system time was positive. `isWrapped` returned false for both the stick stack and the plain string in this callback.
