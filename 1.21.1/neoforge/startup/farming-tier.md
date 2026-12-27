---
title: "Create a tool tier from diamond"
topic_id: core.startup.farming-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.farming-tier.example1
---

Save this in `kubejs/startup_scripts/farming-tier.js`. Restart Minecraft and open a world.

## Syntax

`event.addBasedOnExisting(id, base, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'farming'` | The tier name used by the hoe builder. |
| `base` | `'diamond'` | The tier whose settings are copied. |
| `callback` | `tier => { … }` | Set the durability of the new tier. |

## Example

```javascript
// Register a tool tier for the new hoe.
ItemEvents.toolTierRegistry(event => {
	// Start from diamond and customize the new farming tier.
	event.addBasedOnExisting('farming', 'diamond', tier => {
		tier.uses = 1800
	})
})

// Add a hoe that uses the new tier and the vanilla diamond hoe texture.
StartupEvents.registry('item', event => {
	// Use the hoe builder for the new field hoe.
	event.create('field_hoe', 'hoe')
		.tier('farming')
		.displayName('Field Hoe')
		.texture('minecraft:item/diamond_hoe')
})
```

### Example with optional settings

Replace `event.create('field_hoe', 'hoe')` with the following expression. Keep the rest of the chain in place.

`event.create('field_hoe', 'hoe').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The Field Hoe has 1,800 durability and its tier retains the speed of diamond. The item ID is `kubejs:field_hoe`. An unknown base tier falls back to iron.
