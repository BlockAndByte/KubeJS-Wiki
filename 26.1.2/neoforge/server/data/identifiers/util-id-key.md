---
title: Check an identifier type
topic_id: core.server.util-id-key
kind: guide
folders:
  - server_scripts
examples:
  - core.server.util-id-key.example
section: Server scripts
related:
  - core.server.util-id-kube
  - core.server.util-id-resource
  - core.server.util-id-default-flag
  - core.server.util-id-kjs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ID.isKey(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `ID.mc('diamond_hoe')` | Value to check with `isKey`. |

`ID.isKey(value)` checks the input type. To check a string’s syntax, use [ID.isValidKey](util-id-valid.md).

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'util-id-key ' +
			(ID.isKey(ID.mc('diamond_hoe')) +
				' / ' +
				ID.isKey('minecraft:diamond_hoe') +
				' / ' +
				ID.isKey(5))
	)
})
```

## What it does

Both the identifier and its string form pass the key check. A number fails.
