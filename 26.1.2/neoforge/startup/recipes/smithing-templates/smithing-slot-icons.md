---
title: Set smithing template icons and hints
topic_id: core.startup.smithing-slot-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-slot-icons.example
section: Startup scripts
related:
  - core.startup.template-shard-icon
  - core.startup.template-shovel-icon
  - core.startup.template-sword-icon
  - core.startup.template-ingredients-slot-description
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

Give the player visual cues for both empty input slots.

## Syntax

Use `.pickaxeIcon()` for the base slot and `.emeraldIcon()` for the addition slot. The two slot descriptions supply the hints.

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:diamond_test'` | The registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |

Builder calls in order — `.displayName('Diamond upgrade')`, `.texture('minecraft:item/diamond')`, `.appliesTo('Diamond tools')`, `.ingredients('Emerald')`, `.appliesToSlotDescription('Add a diamond tool')`, `.ingredientsSlotDescription('Add an emerald')`, `.pickaxeIcon()`, `.emeraldIcon()`.

## Example

```javascript
// Register a smithing template
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Choose the template name, texture, hints and slot icons
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:diamond_test', 'smithing_template')
		.displayName('Diamond upgrade')
		.texture('minecraft:item/diamond')
		.appliesTo('Diamond tools')
		.ingredients('Emerald')
		.appliesToSlotDescription('Add a diamond tool')
		.ingredientsSlotDescription('Add an emerald')
		.pickaxeIcon()
		.emeraldIcon()
})
```

## What it does

The template tooltip lists Diamond tools and Emerald. The smithing screen shows pickaxe and emerald outlines with the two hints on hover. A template alone does not add a recipe.
