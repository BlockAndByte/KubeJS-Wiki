---
title: "Compare item stacks without matching count"
topic_id: core.server.stack-special-equals
kind: guide
folders:
  - startup_scripts
  - server_scripts
examples:
  - core.server.stack-special-equals.example1
  - core.server.stack-special-equals.example2
---

Save the following files before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/stack-special-equals.js`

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

`kubejs/server_scripts/stack-special-equals.js`

```javascript
// Compare item stacks without matching count.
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
				// Compare item stacks without matching count.
				a.specialEquals('stick', true),
				// Compare item stacks without matching count.
				a.specialEquals(b, false),
				// Compare item stacks without matching count.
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
				// Compare item stacks without matching count.
				hoe.isValidRepairItem(Item.of('minecraft:diamond_hoe'), a)
			].join('/') +
			' END'
	)
})
```

## What it does

The expression `a.specialEquals(b, false)` matched four sticks with two plain sticks and rejected a stick with a rank tag. The short string stick also matched the plain stack. The static `ItemStackKJS.checkSpecialEquality` helper matched a single stick with a stack of three sticks. It rejected stone with either value of the shallow flag. For `ItemStackKey`, changing the number of apples kept the key equal. Changing the NBT value made it different.
