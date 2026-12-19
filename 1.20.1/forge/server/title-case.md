---
title: "Capitalize text"
topic_id: core.server.title-case
kind: guide
folders:
  - server_scripts
examples:
  - core.server.title-case.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/title-case.js`

```javascript
// Capitalize text.
ServerEvents.loaded(event => {
	const list = Utils.newList()
	list.add('one')
	const map = Utils.newMap()
	// Capitalize text.
	map.put('key', 'value')
	const seed = Utils.newRandom(42)
	const other = Utils.newRandom(42)
	// Capitalize text.
	const id = Utils.id('minecraft', 'diamond_hoe')
	console.info(
		'CORE1201 collections ' +
			[
				list.size(),
				map.size(),
				map.get('key'),
				Utils.emptyList().size(),
				Utils.emptyMap().size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 random ' +
			[
				seed.nextInt() === other.nextInt(),
				// Capitalize text.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 parse ' +
			[
				// Capitalize text.
				Utils.parseInt('42', -1),
				// Capitalize text.
				Utils.parseInt('bad', -2),
				// Capitalize text.
				Utils.parseDouble('0.25', -1),
				// Capitalize text.
				Utils.parseDouble(null, -2)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 ids ' +
			[
				id,
				Utils.id('minecraft:stick'),
				Utils.getRegistryIds('minecraft:item').contains(id),
				Utils.getRegistry('minecraft:item') != null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 names ' +
			[
				Utils.snakeCaseToCamelCase('diamond_hoe'),
				Utils.snakeCaseToTitleCase('iron_hoe'),
				Utils.toTitleCase('blade of iron'),
				// Capitalize text.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Capitalize text.
				Utils.toTitleCase('of', true)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Capitalize text.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/') +
			' END'
	)
})
```

## What it does

Both forms of `Utils.toTitleCase` returned Blade of iron for the phrase blade of iron. For the single word of, passing true as the second argument returned Of instead of of. For an identifier such as `iron_hoe`, `Utils.snakeCaseToTitleCase` returned Iron Hoe.
