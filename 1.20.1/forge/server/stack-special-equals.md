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

`kubejs/startup_scripts/stack-special-equals.js`

Use a test instance. The paired startup file also registers a bead and changes the vanilla diamond hoe tier and repair ingredient. Run one copy only.

## Syntax

`a.specialEquals(value, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'stick'` | Other value to compare with the current object. |
| `flag` | `true` | Comparison option supplied to the equality check. See the tested matches below. |

`a.specialEquals(b, false)` compares the stacks using the flag shown. Compare a different count with a different tag.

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

`kubejs/server_scripts/stack-special-equals.js`

```javascript
// Compare item stacks without matching count.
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
				// Compare item stacks without matching count.
				a.specialEquals('stick', true),
				// Compare item stacks without matching count.
				a.specialEquals(b, false),
				// Compare item stacks without matching count.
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
				// Compare item stacks without matching count.
				hoe.isValidRepairItem(Item.of('minecraft:diamond_hoe'), a)
			].join('/')
	)
})
```

## What it does

The expression `a.specialEquals(b, false)` matched four sticks with two plain sticks and rejected a stick with a rank tag. The short string stick also matched the plain stack. The static `ItemStackKJS.checkSpecialEquality` helper matched a single stick with a stack of three sticks. It rejected stone with either value of the shallow flag. For `ItemStackKey`, changing the number of apples kept the key equal. Changing the NBT value made it different.
