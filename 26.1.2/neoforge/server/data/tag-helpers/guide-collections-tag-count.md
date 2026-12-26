---
title: Check for registry elements during tag loading
topic_id: core.server.guide-collections-tag-count
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-collections-tag-count.example
section: Server scripts
related:
  - core.server.guide-collections-holder-block-positive
  - core.server.guide-collections-holder-item-positive
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`event.elementIds.size()`

`event.elementIds` lists registry entries, independently of the members of any one tag.

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	console.info(
		'Check for registry elements during tag loading = ' + (event.elementIds.size() > 0)
	)
})
```

## What it does

The item tag callback can see the registry’s element IDs before the world finishes loading.
