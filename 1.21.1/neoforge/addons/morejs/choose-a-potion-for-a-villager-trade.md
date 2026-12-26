---
title: "Choose a potion for a villager trade"
topic_id: addon.morejs.choose-a-potion-for-a-villager-trade
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.choose-a-potion-for-a-villager-trade.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_choose-a-potion-for-a-villager-trade.js`. Restart Minecraft.

## Syntax

`VillagerUtils.createPotionTrade(inputs).item(id).potions(id).onlyBrewablePotion()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `[payment]` | Stacks the buyer must supply. |
| `item.id` | `'minecraft:splash_potion'` | Item identifier used by the builder. |
| `potions.id` | `'minecraft:healing'` | Identifies the entry. |

`createPotionTrade(inputs)` creates a listing. `item(id)` selects the bottle and `potions(id)` restricts the contents.

## Example

```javascript
// Build a trade for a splash potion of healing.
ServerEvents.loaded(event => {
	// Set the price to one emerald.
	const payment = TradeItem.of('minecraft:emerald')
	// Choose a splash bottle and limit it to healing.
	const trade = VillagerUtils.createPotionTrade([payment])
		.item('minecraft:splash_potion')
		.potions('minecraft:healing')
		.onlyBrewablePotion()
	// Use an unspawned villager to inspect the offer.
	const level = event.server.overworld()
	// Supply the villager and the level’s random source.
	const offer = trade.getOffer(level.createEntity('minecraft:villager'), level.random)
	console.info('Bottle: ' + offer.getResult().id)
})
```

## What it does

The offer contained a splash potion of healing. `onlyBrewablePotion()` accepted healing and rejected luck. This example inspects an offer without registering it.

## Issues

> `noBrewablePotion()` still allowed healing, a brewable potion, as well as luck. To restrict the trade to luck, use `potions('minecraft:luck')` explicitly.
