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

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Add a diamond hoe to cow loot when the damage source belongs to the fire tag.

## Syntax

`event.addTableModifier(table).matchDamageSource(value).addLoot(loot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:entities/cow'` | Loot table that receives the modifier. |
| `value` | `{ tags: [{ id: 'minecraft:is_fire', expected: true }] }` | Value to check with `matchDamageSource`. |
| `loot` | `'minecraft:diamond_hoe'` | Loot entry to add. |

Pass a predicate object to `.matchDamageSource`. Its `tags` array contains the damage tag ID without a hash and the expected Boolean.

## Example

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

A cow loot roll with fire damage added one diamond hoe. A roll with fall damage added none. Generating the loot directly left the animal unharmed.

## Issues

> Passing `'#minecraft:is_fire'` directly to `matchDamageSource` caused a `minecraft:#` identifier error. The fall tag failed the same way. Use the `tags` list shown above and omit the leading `#` from the ID.
