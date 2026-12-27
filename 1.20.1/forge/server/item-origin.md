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

`kubejs/startup_scripts/item-origin.js`

The startup file also modifies the diamond hoe tier. Use a test instance.

## Syntax

`a.item.getItemBuilder()`

`own.getItemBuilder()`

`item.getItemBuilder()` can return null. The example compares a custom registration with a vanilla item.

## Examples

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	// Register a bead with a diamond texture.
	event.create('bead').texture('minecraft:item/diamond')
})
// Change the existing diamond hoe tier.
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
	// Build a stack from the item and the requested count.
	const a = Item.of('minecraft:stick', 4)
	// Build a stack from the item and the requested count.
	const b = Item.of('minecraft:stick', 2)
	// The first argument identifies the item. The second supplies its NBT.
	const c = Item.of('minecraft:stick', { rank: 1 })
	// Read the custom item.
	const own = Item.of('kubejs:bead').item
	// Read the vanilla hoe.
	const hoe = Item.of('minecraft:diamond_hoe').item
	// Inspect the modified tier.
	const t = hoe.getTier()
	// Parse the tagged stack.
	const json = JSON.parse(String(c.toJson()))
	console.info(
		'identity ' +
			[
				// Identify an item's builder.
				a.specialEquals('stick', true),
				// Identify an item's builder.
				a.specialEquals(b, false),
				// Identify an item's builder.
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
				// Identify an item's builder.
				hoe.isValidRepairItem(Item.of('minecraft:diamond_hoe'), a)
			].join('/')
	)
})
```

### Example with optional settings

Replace `event.create('bead')` with the following expression. Keep the rest of the chain in place.

`event.create('bead').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The custom bead had an item builder and the vanilla stick returned null from `getItemBuilder()`. The legacy `getCreativeTab()` returned the item namespace in each case, minecraft for the stick and kubejs for the bead. Temporarily assigning a builder to a vanilla stick changed the builder returned by the getter. Restoring the original null value removed the link. A basic custom item continued to return its original builder after the same attempted reassignment.
