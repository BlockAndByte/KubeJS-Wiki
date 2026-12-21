---
title: "Change item tag membership"
topic_id: core.server.add-item-tag-entries
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-item-tag-entries.example1
---

Save this in `kubejs/server_scripts/add-item-tag-entries.js`. Start the server.

## Syntax

`event.add(tag, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:probe_materials'` | The tag to change. |
| `entry` | `'minecraft:diamond'` | The entry to include in the tag. |

## Example

```javascript
// Choose the item registry and supply its tag callback.
ServerEvents.tags('item', event => {
	// Add a diamond to the named tag.
	event.add('kubejs:probe_materials', 'minecraft:diamond')
	// Add coal to that same tag.
	event.add('kubejs:probe_materials', 'minecraft:coal')
	// Remove coal from the tag.
	event.remove('kubejs:probe_materials', 'minecraft:coal')
})
```

## What it does

The tag contains diamonds. Coal is added and then removed. Both results persisted through a full resource reload.
