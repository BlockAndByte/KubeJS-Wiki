---
title: "Change the items in a Ponder tag"
topic_id: addon.ponder-kjs.change-the-items-in-a-ponder-tag
kind: guide
addon_id: ponder-kjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.ponder-kjs.change-the-items-in-a-ponder-tag.example1
---

Requires [PonderJS 1.21.1-2.4.0+neoforge](overview.md).

Save this in `kubejs/client_scripts/ponder-kjs_change-the-items-in-a-ponder-tag.js`. Restart Minecraft.

## Syntax

`event.add(tag, ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `kit` | Identifies the tag. |
| `ingredient` | `'minecraft:stone_hoe'` | Ingredient to match. |

`event.remove(tag, ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `kit` | Identifies the tag. |
| `ingredient` | `'minecraft:iron_hoe'` | Ingredient to match. |

`add(tag, ingredient)` and `remove(tag, ingredient)` take a tag ID and an ingredient. Passing the object from the Ponder index produced an invalid resource location error.

## Example

```javascript
// Change the tools associated with a Ponder tag.
Ponder.tags(event => {
	// Set the tag ID, icon, title, description and starting item.
	event.createTag('field_kit', 'minecraft:diamond_hoe', 'Field kit', 'Tools for farming', 'minecraft:iron_hoe')
	// Use the full tag ID for both edits.
	const kit = 'kubejs:field_kit'
	// Supply the tag and the tool to add.
	event.add(kit, 'minecraft:stone_hoe')
	// Supply the tag and the tool to remove.
	event.remove(kit, 'minecraft:iron_hoe')
})
```

## What it does

The Ponder index contained the stone hoe under the new tag and no longer associated the iron hoe with it.
