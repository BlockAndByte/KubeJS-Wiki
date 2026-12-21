---
title: Add items to a tag
topic_id: core.server.add-item-tag-entries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-item-tag-entries.example
section: Server scripts
related:
  - core.server.add-block-tag-entries
  - core.server.guide-collections-clear-event
  - core.server.guide-collections-clear-wrapper
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `ServerEvents.tags('item', ...)` and pass the tag ID and a list of item IDs to `event.add`.

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'example:plant_fibers'` | The tag to change. |
| `entry` | `['minecraft:sugar_cane', 'minecraft:bamboo']` | The entry to include in the tag. |

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('item', event => {
	// Add the entries configured below.
	// Tag ID, entries to add.
	event.add('example:plant_fibers', ['minecraft:sugar_cane', 'minecraft:bamboo'])
})
```

## What it does

Adds bamboo and sugar cane to the item tag `example:plant_fibers`.
