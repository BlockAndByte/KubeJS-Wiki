---
title: "Identify an item's builder"
topic_id: core.server.item-origin
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.item-origin.example1
  - core.server.item-origin.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/item-origin.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('item', event => {
	event.create('bead').texture('minecraft:item/diamond')
})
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

`kubejs/server_scripts/item-origin.js`

```javascript
// Identify an item's builder.
ServerEvents.loaded(event => {
	// Pass the item and count or data.
	const a = Item.of('minecraft:stick', 4)
	// Pass the item and count or data.
	const b = Item.of('minecraft:stick', 2)
	// Pass the item and NBT.
	const c = Item.of('minecraft:stick', { rank: 1 })
	const own = Item.of('kubejs:bead').item
	const hoe = Item.of('minecraft:diamond_hoe').item
	const t = hoe.getTier()
	const json = JSON.parse(String(c.toJson()))
	console.info(
		'CORE1201 identity ' +
			[
				// Identify an item's builder.
				a.specialEquals('stick', true),
				// Identify an item's builder.
				a.specialEquals(b, false),
				// Identify an item's builder.
				a.specialEquals(c, false),
				a.item.getTypeItemStackKey() != null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 info ' +
			[
				a.item.getCreativeTab(),
				own.getCreativeTab(),
				a.item.getItemBuilder() == null,
				own.getItemBuilder() != null
			].join('/') +
			' END'
	)
	console.info('CORE1201 data ' + [json.item, json.count, json.nbt].join('/') + ' END')
	console.info(
		'CORE1201 tier ' +
			[
				t.getUses(),
				t.getSpeed(),
				t.getAttackDamageBonus(),
				t.getLevel(),
				t.getEnchantmentValue(),
				// Identify an item's builder.
				hoe.isValidRepairItem(Item.of('minecraft:diamond_hoe'), a)
			].join('/') +
			' END'
	)
})
```

## What it does

The custom bead had an item builder and the vanilla stick returned null from `getItemBuilder()`. The legacy `getCreativeTab()` returned the item namespace in each case, minecraft for the stick and kubejs for the bead. Temporarily assigning a builder to a vanilla stick changed the builder returned by the getter. Restoring the original null value removed the link. A basic custom item continued to return its original builder after the same attempted reassignment.
