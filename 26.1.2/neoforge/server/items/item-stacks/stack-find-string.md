---
title: Choose the string overload for an item lookup
topic_id: core.server.stack-find-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-find-string.example
section: Server scripts
related:
  - core.server.stack-arrays
  - core.server.stack-exists
  - core.server.stack-styled-lore
  - core.server.stack-compare-values
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Select `findItem(java.lang.String)` explicitly for this overload. `.orThrow` yields the item directly.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	console.info(
		'stack-find-string ' +
			Item['findItem(java.lang.String)']('minecraft:diamond_hoe').orThrow.toString()
	)
})
```

## What it does

The explicit Java signature returns a result containing the item directly. The unwrapped item prints `minecraft:diamond_hoe`.
