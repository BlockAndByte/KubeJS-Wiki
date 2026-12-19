---
title: "Build a registry ID"
topic_id: core.server.registry-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.registry-id.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/registry-id.js`

```javascript
// Build a registry ID.
ServerEvents.loaded(event => {
	const list = Utils.newList()
	list.add('one')
	const map = Utils.newMap()
	// Build a registry ID.
	map.put('key', 'value')
	const seed = Utils.newRandom(42)
	const other = Utils.newRandom(42)
	// Build a registry ID.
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
				// Build a registry ID.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 parse ' +
			[
				// Build a registry ID.
				Utils.parseInt('42', -1),
				// Build a registry ID.
				Utils.parseInt('bad', -2),
				// Build a registry ID.
				Utils.parseDouble('0.25', -1),
				// Build a registry ID.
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
				// Build a registry ID.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Build a registry ID.
				Utils.toTitleCase('of', true)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Build a registry ID.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/') +
			' END'
	)
})
```

## What it does

Supply the namespace and path separately to `Utils.id` or give a complete namespaced string. The two-argument form built `minecraft:diamond_hoe` and the item registry contained that ID.
