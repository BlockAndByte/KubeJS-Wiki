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

## What it does

The base slot stored the hoe resource and the additional slot stored the diamond resource. This confirms resource assignment only.
