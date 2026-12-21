---
title: Add blocks to a tag
topic_id: core.server.add-block-tag-entries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-block-tag-entries.example
section: Server scripts
related:
  - core.server.add-item-tag-entries
  - core.server.guide-collections-clear-event
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:audit_building_blocks'` | The tag to change. |
| `entry` | `['minecraft:stone', 'minecraft:bricks']` | The entry to include in the tag. |

## Example

```javascript
// Apply these tag changes when tags load or reload.
// Registry, tag callback.
ServerEvents.tags('block', event => {
	// Add the entries configured below.
	// Tag ID, entries to add.
	event.add('kubejs:audit_building_blocks', ['minecraft:stone', 'minecraft:bricks'])
})
```

## What it does

Adds stone and bricks to kubejs:audit_building_blocks. Dirt remains outside the tag.
