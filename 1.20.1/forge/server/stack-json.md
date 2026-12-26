---
title: "Read an item stack as JSON"
topic_id: core.server.stack-json
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.stack-json.example1
  - core.server.stack-json.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/stack-json.js`

Use a test instance. The paired startup file also registers a bead and changes the vanilla diamond hoe tier and repair ingredient. Run one copy only.

## Syntax

`c.toJson()`

`stack.toJson()` serializes stack data. Inspect the tagged stick in the server script.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Register the bead with a diamond texture.
	event.create('bead').texture('minecraft:item/diamond')
})
// Change the diamond hoe tier at startup.
ItemEvents.modification(event => {
	// Prepare the startup bindings for this example.
	event.modify('minecraft:diamond_hoe', item => {
		item.setTier(tier => {
			tier.uses = 950
			tier.speed = 6
			tier.attackDamageBonus = 2
			tier.level = 2
			tier.enchantmentValue = 15
			tier.repairIngredient = Ingredient.of('minecraft:stick')
		})
	})
})
```

`kubejs/server_scripts/stack-json.js`

```javascript
// Read an item stack as JSON.
ServerEvents.loaded(event => {
	// Build a stack from the item and the requested count.
	const a = Item.of('minecraft:stick', 4)
	// Build a stack from the item and the requested count.
	const b = Item.of('minecraft:stick', 2)
	// The first argument identifies the item. The second supplies its NBT.
	const c = Item.of('minecraft:stick', { rank: 1 })
	// Inspect the custom item.
	const own = Item.of('kubejs:bead').item
	// Read the vanilla hoe item.
	const hoe = Item.of('minecraft:diamond_hoe').item
	// Inspect the modified tier.
	const t = hoe.getTier()
	// Parse the tagged stick data.
	const json = JSON.parse(String(c.toJson()))
	console.info(
		'identity ' +
			[
				// Read an item stack as JSON.
				a.specialEquals('stick', true),
				// Read an item stack as JSON.
				a.specialEquals(b, false),
				// Read an item stack as JSON.
				a.specialEquals(c, false),
				a.item.getTypeItemStackKey() != null
			].join('/')
	)
	console.info(
		'info ' +
			[
				a.item.getCreativeTab(),
				own.getCreativeTab(),
				a.item.getItemBuilder() == null,
				own.getItemBuilder() != null
			].join('/')
	)
	console.info('data ' + [json.item, json.count, json.nbt].join('/'))
	console.info(
		'tier ' +
			[
				t.getUses(),
				t.getSpeed(),
				t.getAttackDamageBonus(),
				t.getLevel(),
				t.getEnchantmentValue(),
				// Read an item stack as JSON.
				hoe.isValidRepairItem(Item.of('minecraft:diamond_hoe'), a)
			].join('/')
	)
})
```

## What it does

Calling `toJson()` on the tagged stick returned the item ID and count one. The nbt field was the string `{rank:1.0d}`, with the number represented as a double.
