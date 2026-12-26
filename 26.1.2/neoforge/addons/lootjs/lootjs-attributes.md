---
title: Add a Luck modifier to a drop
topic_id: addon.lootjs.lootjs-attributes
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-attributes.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example replaces the contents of the vanilla bonus chest. Use it on its own.

This example replaces all original bonus chest loot. Run it separately from other examples that clear the same table.

## Syntax

`LootEntry.of(value).jsonFunction(jsonFunction)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Item supplied by this loot entry. |
| `jsonFunction` | <details class="argument-value"><summary>View object</summary><code>{&#10;  function: 'minecraft:set_attributes',&#10;  modifiers: [{&#10;    id: 'kubejs:control',&#10;    attribute: 'minecraft:luck',&#10;    amount: 6,&#10;    operation: 'add_value',&#10;    slot: 'head'&#10;  }],&#10;  replace: true&#10;}</code></details> | Serialized loot function applied to the generated stack. |

Apply `.jsonFunction` to the stick entry with `minecraft:set_attributes`. The modifier adds six Luck in the head slot.

## Example

```javascript
// Edit the bonus chest with LootJS
LootJS.lootTables(event => {
	// Find the vanilla bonus chest
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	// Add a Luck modifier to a drop
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(
			LootEntry.of('minecraft:stick').jsonFunction({
				function: 'minecraft:set_attributes',
				modifiers: [{
					id: 'kubejs:control',
					attribute: 'minecraft:luck',
					amount: 6,
					operation: 'add_value',
					slot: 'head'
				}],
				replace: true
			})
		)
	})
})
```

## What it does

The dropped stick carries a Luck modifier of six for the head slot. The modifier does not make the stick wearable.

## Issues

> In LootJS 26.1.2-4.0.0, `addAttributes` left the default modifiers on a diamond hoe unchanged even with `preserveDefaults(false)`. The JSON function above applied the modifier to the stick.
