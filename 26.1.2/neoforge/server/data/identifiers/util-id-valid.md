---
title: Validate an identifier
topic_id: core.server.util-id-valid
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-valid.example
section: Server scripts
related:
  - core.server.util-id-short
  - core.server.util-id-reduce
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ID.isValidKey(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:diamond_hoe'` | Value to check with `isValidKey`. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-valid ' +
			(ID.isValidKey('minecraft:diamond_hoe') + ' / ' + ID.isValidKey('not valid'))
	)
})
```

## What it does

The diamond hoe ID passes validation and the text with a space fails.
