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

`kubejs/server_scripts/registry-id.js`

## Syntax

`Utils.id(namespace, path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'minecraft'` | Namespace that owns the entry. |
| `path` | `'diamond_hoe'` | Location of the resource or file. |

`Utils.id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stick'` | Sets the identifier. |

`Utils.id(namespace, path)` builds a resource ID from two parts. The single-argument form takes a complete ID.

## Example

```javascript
// Build a registry ID.
ServerEvents.loaded(event => {
	// Create a list for sampling.
	const list = Utils.newList()
	list.add('one')
	// Prepare a key-value lookup.
	const map = Utils.newMap()
	// Build a registry ID.
	map.put('key', 'value')
	// Seed the first generator.
	const seed = Utils.newRandom(42)
	// Repeat the seed for comparison.
	const other = Utils.newRandom(42)
	// Build a registry ID.
	const id = Utils.id('minecraft', 'diamond_hoe')
	console.info(
		'collections ' +
			[
				list.size(),
				map.size(),
				map.get('key'),
				Utils.emptyList().size(),
				Utils.emptyMap().size()
			].join('/')
	)
	console.info(
		'random ' +
			[
				seed.nextInt() === other.nextInt(),
				// Build a registry ID.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/')
	)
	console.info(
		'parse ' +
			[
				// Build a registry ID.
				Utils.parseInt('42', -1),
				// Build a registry ID.
				Utils.parseInt('bad', -2),
				// Build a registry ID.
				Utils.parseDouble('0.25', -1),
				// Build a registry ID.
				Utils.parseDouble(null, -2)
			].join('/')
	)
	console.info(
		'ids ' +
			[
				id,
				Utils.id('minecraft:stick'),
				Utils.getRegistryIds('minecraft:item').contains(id),
				Utils.getRegistry('minecraft:item') != null
			].join('/')
	)
	console.info(
		'names ' +
			[
				Utils.snakeCaseToCamelCase('diamond_hoe'),
				Utils.snakeCaseToTitleCase('iron_hoe'),
				Utils.toTitleCase('blade of iron'),
				// Build a registry ID.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Build a registry ID.
				Utils.toTitleCase('of', true)
			].join('/')
	)
	console.info(
		'regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Build a registry ID.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/')
	)
})
```

## What it does

Supply the namespace and path separately to `Utils.id` or give a complete namespaced string. The two-argument form built `minecraft:diamond_hoe` and the item registry contained that ID.
