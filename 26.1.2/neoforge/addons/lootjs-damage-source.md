---
title: Add loot for fire damage
topic_id: addon.lootjs.lootjs-damage-source
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-damage-source.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Add a diamond hoe to cow loot when the damage source belongs to the fire tag.

```javascript
// Inspect the damage source when generating cow loot.
LootJS.modifiers(event => {
	// Require the fire damage type tag before adding the hoe.
	event.addTableModifier('minecraft:entities/cow')
		.matchDamageSource({
			tags: [{ id: 'minecraft:is_fire', expected: true }]
		})
		.addLoot('minecraft:diamond_hoe')
})
```

## What it does

A cow loot roll with fire damage added one diamond hoe. A roll with fall damage added none. The test generated loot directly without harming an animal.

## Issues

> Passing `'#minecraft:is_fire'` directly to `matchDamageSource` caused a `minecraft:#` identifier error. The fall tag failed the same way. Use the `tags` list shown above and omit the leading `#` from the ID.
