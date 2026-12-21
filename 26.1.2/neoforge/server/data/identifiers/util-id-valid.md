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

Runs when the server finishes loading.

`ID.isValidKey('minecraft:diamond_hoe')`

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
