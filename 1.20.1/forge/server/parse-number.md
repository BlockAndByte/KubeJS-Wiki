---
title: "Read a number with a fallback"
topic_id: core.server.parse-number
kind: guide
folders:
  - server_scripts
examples:
  - core.server.parse-number.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/parse-number.js`

```javascript
// Read a number with a fallback.
ServerEvents.loaded(event => {
	const list = Utils.newList()
	list.add('one')
	const map = Utils.newMap()
	// Read a number with a fallback.
	map.put('key', 'value')
	const seed = Utils.newRandom(42)
	const other = Utils.newRandom(42)
	// Read a number with a fallback.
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
				// Read a number with a fallback.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 parse ' +
			[
				// Read a number with a fallback.
				Utils.parseInt('42', -1),
				// Read a number with a fallback.
				Utils.parseInt('bad', -2),
				// Read a number with a fallback.
				Utils.parseDouble('0.25', -1),
				// Read a number with a fallback.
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
				// Read a number with a fallback.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Read a number with a fallback.
				Utils.toTitleCase('of', true)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Read a number with a fallback.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/') +
			' END'
	)
})
```

## What it does

With `Utils.parseInt` and `Utils.parseDouble`, the first argument supplies the input and the second sets the fallback. Valid numbers returned 42 and 0.25. Invalid integer text and a null decimal returned their fallbacks.
