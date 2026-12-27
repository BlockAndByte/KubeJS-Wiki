---
title: "Add an item to a tag"
topic_id: core.server.add-item-tag-entries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-item-tag-entries.example1
---

Save this in `kubejs/server_scripts/add-item-tag.js`. Restart Minecraft and open a world.

## Syntax

`event.add(tag, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:gardening_tools'` | The tag to update. Leave off the # prefix. |
| `item` | `'minecraft:diamond_hoe'` | The item to include. |

## Example

```javascript
// Open the item tags and run the callback while they load.
ServerEvents.tags('item', event => {
	// Give the tag ID first and the item to include second.
	event.add('kubejs:gardening_tools', 'minecraft:diamond_hoe')
})
```

## What it does

The diamond hoe belongs to `kubejs:gardening_tools`. A stick does not.

## Related tasks

- [Clear one tag](clear-one-tag.md)
