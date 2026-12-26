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

`kubejs/server_scripts/regex.js`

## Syntax

`Utils.regex(regex).matcher(value).find()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `regex` | `'^a'` | Pattern to compile as a regular expression. |
| `value` | `'apple'` | Value to check with `matcher`. |

`Utils.regex(pattern, flags).matcher(value).find()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `pattern` | `'^a'` | Pattern used to select matching entries. |
| `flags` | `2` | Matching options for the regular expression. |
| `value` | `'Apple'` | Value to check with `matcher`. |

`Utils.regex(pattern, flags)` builds the pattern. Omit the flags for the default comparison.

## Example

```javascript
// Build a regular expression.
ServerEvents.loaded(event => {
	// Create a list for sampling.
	const list = Utils.newList()
	list.add('one')
	// Prepare a key-value lookup.
	const map = Utils.newMap()
	// Build a regular expression.
	map.put('key', 'value')
	// Seed the first generator.
	const seed = Utils.newRandom(42)
	// Repeat the seed for comparison.
	const other = Utils.newRandom(42)
	// Build a regular expression.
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
				// Build a regular expression.
				Utils.randomOf(seed, list),
				Utils.getSystemTime() > 0
			].join('/')
	)
	console.info(
		'parse ' +
			[
				// Build a regular expression.
				Utils.parseInt('42', -1),
				// Build a regular expression.
				Utils.parseInt('bad', -2),
				// Build a regular expression.
				Utils.parseDouble('0.25', -1),
				// Build a regular expression.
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
				// Build a regular expression.
				Utils.toTitleCase('blade of iron', true),
				Utils.toTitleCase('of'),
				// Build a regular expression.
				Utils.toTitleCase('of', true)
			].join('/')
	)
	console.info(
		'regex ' +
			[
				Utils.regex('^a').matcher('apple').find(),
				// Build a regular expression.
				Utils.regex('^a', 2).matcher('Apple').find(),
				Utils.regex('^a').matcher('Apple').find()
			].join('/')
	)
})
```

## What it does

The pattern `^a` found a match for apple but missed Apple. Passing 2 as the flags argument to `Utils.regex` also matched Apple.
