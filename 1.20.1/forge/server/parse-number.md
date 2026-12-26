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

`kubejs/server_scripts/parse-number.js`

## Syntax

`Utils.parseInt(value, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'42'` | Text to convert into an integer. |
| `fallback` | `-1` | Value used when the requested entry is missing. |

`Utils.parseInt(value, fallback)` returns the fallback if parsing fails. Use `parseDouble` for decimal values.

## Example

```javascript
// Read a number with a fallback.
ServerEvents.loaded(event => {
	// Create a list for sampling.
	const list = Utils.newList()
	list.add('one')
	// Prepare a key-value lookup.
	const map = Utils.newMap()
	// Read a number with a fallback.
	map.put('key', 'value')
	// Seed the first generator.
	const seed = Utils.newRandom(42)
	// Repeat the seed for comparison.
	const other = Utils.newRandom(42)
	// Read a number with a fallback.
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
				// Read a number with a fallback.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/')
	)
	console.info(
		'parse ' +
			[
				// Read a number with a fallback.
				Utils.parseInt('42', -1),
				// Read a number with a fallback.
				Utils.parseInt('bad', -2),
				// Read a number with a fallback.
				Utils.parseDouble('0.25', -1),
				// Read a number with a fallback.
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
				// Read a number with a fallback.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Read a number with a fallback.
				Utils.toTitleCase('of', true)
			].join('/')
	)
	console.info(
		'regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Read a number with a fallback.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/')
	)
})
```

## What it does

With `Utils.parseInt` and `Utils.parseDouble`, the first argument supplies the input and the second sets the fallback. Valid numbers returned 42 and 0.25. Invalid integer text and a null decimal returned their fallbacks.
