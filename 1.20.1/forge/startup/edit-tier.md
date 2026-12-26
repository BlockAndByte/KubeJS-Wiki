---
title: "Change the tier of an existing tool"
topic_id: core.startup.edit-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.edit-tier.example1
---

Save this in `kubejs/startup_scripts/edit-tier.js`. Restart the server.

## Syntax

`item.setTier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `tier => { … }` | Changes the properties of the tool tier. |

`item.setTier(callback)` exposes the tool tier settings. Set the repair ingredient separately from durability and mining speed.

## Example

```javascript
// Handle existing item modifications.
ItemEvents.modification(event=>{
	// Select the diamond hoe and provide its callback.
	event.modify('minecraft:diamond_hoe',item=>{
		// Edit this tool's tier settings.
		item.setTier(tier=>{
			tier.uses=950
			tier.speed=6
			tier.attackDamageBonus=2
			tier.level=2
			tier.enchantmentValue=15
			tier.repairIngredient=Ingredient.of('minecraft:stick')
		})
	})
})
```

## What it does

The diamond hoe's tier reported 950 uses, speed 6, attack damage bonus 2, level 2 and enchantment value 15. The hoe accepted a stick as a repair item. These values describe the tier. They do not measure player attack damage or mining time.
