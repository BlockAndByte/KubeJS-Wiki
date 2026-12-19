---
title: "Build a regular expression"
topic_id: core.server.regex
kind: guide
folders:
  - server_scripts
examples:
  - core.server.regex.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/regex.js`

```javascript
// Build a regular expression.
ServerEvents.loaded(event => {
	const list = Utils.newList()
	list.add('one')
	const map = Utils.newMap()
	// Build a regular expression.
	map.put('key', 'value')
	const seed = Utils.newRandom(42)
	const other = Utils.newRandom(42)
	// Build a regular expression.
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
				// Build a regular expression.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 parse ' +
			[
				// Build a regular expression.
				Utils.parseInt('42', -1),
				// Build a regular expression.
				Utils.parseInt('bad', -2),
				// Build a regular expression.
				Utils.parseDouble('0.25', -1),
				// Build a regular expression.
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
				// Build a regular expression.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Build a regular expression.
				Utils.toTitleCase('of', true)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Build a regular expression.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/') +
			' END'
	)
})
```

## What it does

The pattern `^a` found a match for apple but missed Apple. Passing 2 as the flags argument to `Utils.regex` also matched Apple.
