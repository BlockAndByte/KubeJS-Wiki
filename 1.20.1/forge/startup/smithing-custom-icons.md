---
title: "Set a smithing slot icon by ID"
topic_id: core.startup.smithing-custom-icons
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.smithing-custom-icons.example1
---

Save this in `kubejs/startup_scripts/smithing-custom-icons.js`. Restart the server.

## Syntax

`event.create(id, type).addAppliesToSlotIcon(id).addIngredientsSlotIcon(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'custom_set'` | Registry name for the new entry. |
| `type` | `'smithing_template'` | Selects the builder type. |
| `addAppliesToSlotIcon.id` | `'minecraft:item/empty_slot_hoe'` | Texture resource to show in the empty slot. |
| `addIngredientsSlotIcon.id` | `'minecraft:item/empty_slot_diamond'` | Texture resource to show in the empty slot. |

`.addAppliesToSlotIcon(id)` supplies the base icon. Use `.addIngredientsSlotIcon(id)` for the addition.

## Example

```javascript
// Select the item registry and supply the callback.
StartupEvents.registry('item', event => {
	// Select a new item ID and the smithing template type.
	event.create('custom_set','smithing_template')
		.addAppliesToSlotIcon('minecraft:item/empty_slot_hoe')
		.addIngredientsSlotIcon('minecraft:item/empty_slot_diamond')
})
```

### Example with optional settings

Replace `event.create('custom_set','smithing_template')` with the following expression. Keep the rest of the chain in place.

`event.create('custom_set','smithing_template').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The base slot stored the hoe resource and the additional slot stored the diamond resource. This confirms resource assignment only.
