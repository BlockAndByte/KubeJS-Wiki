---
title: LootJS
topic_id: addon.lootjs.overview
kind: addon
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.overview.example
section: Addons
---

Installed version `26.1.2-4.0.0` on Minecraft 26.1.2 NeoForge.

Use the loot table event in server scripts.

Folder `kubejs/server_scripts/`

```javascript
LootJS.lootTables(event => {
	// Store the loot table result in table.
	const table = event.getLootTable('minecraft:chests/spawn_bonus_chest')
	table.clear()
	table.createPool(pool => {
		pool.rolls(1)
		pool.addEntry(LootEntry.of('minecraft:diamond_hoe'))
	})
})
```

## What it does

Replaces the bonus chest loot with one diamond hoe. The test rolls the loaded table and checks the exact stack.

## Add loot conditionally

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.containsLoot('minecraft:diamond_hoe')
		.addLoot('minecraft:torch')
})
```

This adds one torch when the bonus chest roll contains a diamond hoe. The table example above supplies the hoe for testing. The raw table roll still produces only the hoe.

## Remove or replace rolled loot

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/simple_dungeon')
		.removeLoot('minecraft:stick')
		// Filter, loot entry.
		.replaceLoot('minecraft:coal', 'minecraft:charcoal')
})
```

Targets the dungeon chest table. If a roll contains sticks, the modifier removes them. If it contains coal, the modifier replaces it with charcoal. The test seeded the table with both items and verified that the final roll contained only charcoal.

## Modify a rolled stack

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/simple_dungeon')
		// Filter, callback.
		.modifyLoot('minecraft:charcoal', stack => Item.of('3x minecraft:charcoal'))
})
```

Replaces each matching charcoal stack with three charcoal. The fixture applies the callback after the coal-to-charcoal replacement and verifies the final count.

## Group alternatives and sequence entries

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchDimension('minecraft:overworld')
		.randomChance(1)
		.group(group => {
			// Entry, second entry.
			group.addAlternativesLoot(
				LootEntry.of('minecraft:apple'),
				LootEntry.of('minecraft:carrot')
			)
			// Entry, second entry.
			group.addSequenceLoot(
				LootEntry.of('minecraft:stick'),
				LootEntry.of('minecraft:feather')
			)
		})
})
```

In the test, the apple is the first successful alternative and both sequence entries are added. A separate modifier with `randomChance(0)` contributes no loot. A modifier targeting the Nether also contributes nothing to the Overworld roll, even at full chance.

## Combine a weather check and a loot condition

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		// Raining, thundering.
		.matchWeather(false, false)
		.matchCustomCondition({ condition: 'minecraft:random_chance', chance: 1 })
		.pool(pool => {
			pool.rolls(1)
			pool.addEntry(LootEntry.of('minecraft:bone').setCount(4))
		})
})
```

The clear-weather bonus chest roll gains four bones. A separate rain-only modifier contributes nothing to that roll. The base loot table remains unchanged.

## Target blocks and entities

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching block loot.
	event.addBlockModifier('minecraft:stone').addLoot('minecraft:torch')
	// Configure a modifier for matching loot tables.
	event.addTableModifier(LootType.BLOCK).matchBlock('minecraft:stone').addLoot('minecraft:stick')
	// Configure a modifier for matching entity loot.
	event.addEntityModifier('minecraft:pig').addLoot('minecraft:feather')
})
```

Stone loot gains a torch and a stick. Pig loot gains a feather. Dirt and cow loot serve as controls and receive none of the additions for the other targets.

## Filter entity loot by who caused the drop

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching entity loot.
	event.addEntityModifier('minecraft:pig').killedByPlayer().addLoot('minecraft:emerald')
})
```

A pig loot roll credited to a player gains an emerald. An environmental death without player credit does not gain it.

## Check time with a JSON loot condition

```javascript
LootJS.modifiers(event => {
	// Configure a modifier for matching loot tables.
	event
		.addTableModifier('minecraft:chests/spawn_bonus_chest')
		.matchCustomCondition({
			condition: 'minecraft:time_check',
			clock: 'minecraft:overworld',
			period: 1,
			value: 0
		})
		.addLoot('minecraft:gold_nugget')
})
```

The period-one clock check matches zero. The test checks a gold nugget appears and confirms that the value-one control adds nothing.

## Issues

> LootJS 26.1.2-4.0.0 reports `matchTime()` as unsupported. The JSON condition above works with the explicit world clock.
>
> `triggerExplosion()` produced no explosion during a loot roll. The same test detected both explosion events when it triggered an explosion directly through Minecraft.
>
> In exact-piece mode, `matchStructure()` can miss a structure when the loot origin has a fractional negative coordinate. The test matched the structure at the integer origin of the block and missed at a fractional negative Y position inside that same block.

[Source repository](https://github.com/AlmostReliable/lootjs) · [All addons](index.md)
