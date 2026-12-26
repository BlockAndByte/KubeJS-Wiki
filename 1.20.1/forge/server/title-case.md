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

`kubejs/server_scripts/title-case.js`

## Syntax

`Utils.toTitleCase(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'blade of iron'` | Text to convert to title case. |

`Utils.toTitleCase(text, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `text` | `'blade of iron'` | Text whose capitalization should change. |
| `flag` | `true` | Passing true capitalized the single word `of` to `Of`. |

`Utils.toTitleCase(text, flag)` optionally changes how a short word is capitalized. Compare the two calls on `of`.

## Example

```javascript
// Capitalize text.
ServerEvents.loaded(event => {
	// Create a list for sampling.
	const list = Utils.newList()
	list.add('one')
	// Prepare a key-value lookup.
	const map = Utils.newMap()
	// Capitalize text.
	map.put('key', 'value')
	// Seed the first generator.
	const seed = Utils.newRandom(42)
	// Repeat the seed for comparison.
	const other = Utils.newRandom(42)
	// Capitalize text.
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
				// Capitalize text.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/')
	)
	console.info(
		'parse ' +
			[
				// Capitalize text.
				Utils.parseInt('42', -1),
				// Capitalize text.
				Utils.parseInt('bad', -2),
				// Capitalize text.
				Utils.parseDouble('0.25', -1),
				// Capitalize text.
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
				// Capitalize text.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Capitalize text.
				Utils.toTitleCase('of', true)
			].join('/')
	)
	console.info(
		'regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Capitalize text.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/')
	)
})
```

## What it does

Both forms of `Utils.toTitleCase` returned Blade of iron for the phrase blade of iron. For the single word of, passing true as the second argument returned Of instead of of. For an identifier such as `iron_hoe`, `Utils.snakeCaseToTitleCase` returned Iron Hoe.
