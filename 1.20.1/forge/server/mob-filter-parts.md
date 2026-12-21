---
title: "Inspect nested mob filters"
topic_id: core.server.mob-filter-parts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-filter-parts.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/mob-filter-parts.js`

## Syntax

`M` represents the mob filter helper. The hash prefix selects a category in this context.

## Example

```javascript
// Inspect nested mob filters.
ServerEvents.loaded(event => {
	// Load the biome filter class.
	const B = Java.loadClass('dev.latvian.mods.kubejs.level.gen.filter.biome.BiomeFilter')
	// Load mob filters for comparison.
	const M = Java.loadClass('dev.latvian.mods.kubejs.level.gen.filter.mob.MobFilter')
	// Inspect nested mob filters.
	const biome = B.idFilter(null, '#minecraft:is_forest')
	// Inspect nested mob filters.
	const mob = M.idFilter(null, '#creature')
	// Inspect nested mob filters.
	const a = B.of(null, { not: '-', or: ['minecraft:plains', 'minecraft:forest'] })
	// Inspect nested mob filters.
	const b = M.of(null, { not: '-', or: ['minecraft:cow', 'minecraft:pig'] })
	function parts(f) {
		return [
			f.list().size(),
			f.list().get(0).list().size(),
			f.list().get(1).original() != null
		].join('/')
	}
	console.info('groups ' + [parts(a), parts(b)].join(','))
	console.info(
		'targets ' +
			[
				biome.tag().location(),
				mob.category().getName(),
				// Inspect nested mob filters.
				B.idFilter(null, '/forest$/').pattern().pattern(),
				// Inspect nested mob filters.
				M.idFilter(null, '/cow$/').pattern().pattern()
			].join('/')
	)
	console.info(
		'wild ' +
			[
				// Inspect nested mob filters.
				B.idFilter(null, '*') === B.ALWAYS_TRUE,
				// Inspect nested mob filters.
				B.idFilter(null, '-') === B.ALWAYS_TRUE,
				// Inspect nested mob filters.
				M.idFilter(null, '*') === M.ALWAYS_TRUE,
				// Inspect nested mob filters.
				M.idFilter(null, '-') === M.ALWAYS_TRUE
			].join('/')
	)
})
```

## What it does

MobFilter interpreted #creature as a mob category. A pair of mob IDs under or remained grouped when a separate not condition was present. For a cow spawn entry in the creature category, `*` matched and `-` rejected. `and()` required both filters to match, `or()` accepted either, and `negate()` reversed each result.
