---
title: "Set an item’s crafting remainder"
topic_id: core.startup.crafting-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.crafting-remainder.example1
---

Save this in `kubejs/startup_scripts/crafting-remainder.js`. Restart Minecraft and open a world.

## Syntax

`item.setCraftingRemainder(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `itemId` | `'minecraft:stick'` | Item left behind when this ingredient is consumed. |

Pass the ID of the item to leave behind. Select the ingredient being changed in `event.modify`.

## Example

```javascript
// Change what remains after an emerald is used in crafting.
ItemEvents.modification(event => {
	// Select the emerald and set a stick as its crafting remainder.
	event.modify('minecraft:emerald', item => {
		item.setCraftingRemainder('minecraft:stick')
	})
})
```

To combine settings for `minecraft:emerald`, add this line at the start of the `item => { … }` callback.

- `item.setBurnTime(1234)`

## What it does

The emerald reported a stick as its crafting remainder. An iron ingot still had no remainder. This changes the ingredient across recipes.
