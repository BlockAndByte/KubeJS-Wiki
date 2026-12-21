---
title: "Inspect nested biome filters"
topic_id: core.server.biome-filter-parts
kind: guide
folders:
  - server_scripts
examples:
  - core.server.biome-filter-parts.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/biome-filter-parts.js`

## Syntax

`B` represents the biome filter helper. Compare the tag form with combined filters.

## Example

```javascript
// Inspect nested biome filters.
ServerEvents.loaded(event => {
	// Load the biome filter class.
	const B = Java.loadClass('dev.latvian.mods.kubejs.level.gen.filter.biome.BiomeFilter')
	// Load mob filters for comparison.
	const M = Java.loadClass('dev.latvian.mods.kubejs.level.gen.filter.mob.MobFilter')
	// Inspect nested biome filters.
	const biome = B.idFilter(null, '#minecraft:is_forest')
	// Inspect nested biome filters.
	const mob = M.idFilter(null, '#creature')
	// Inspect nested biome filters.
	const a = B.of(null, { not: '-', or: ['minecraft:plains', 'minecraft:forest'] })
	// Inspect nested biome filters.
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
				// Inspect nested biome filters.
				B.idFilter(null, '/forest$/').pattern().pattern(),
				// Inspect nested biome filters.
				M.idFilter(null, '/cow$/').pattern().pattern()
			].join('/')
	)
	console.info(
		'wild ' +
			[
				// Inspect nested biome filters.
				B.idFilter(null, '*') === B.ALWAYS_TRUE,
				// Inspect nested biome filters.
				B.idFilter(null, '-') === B.ALWAYS_TRUE,
				// Inspect nested biome filters.
				M.idFilter(null, '*') === M.ALWAYS_TRUE,
				// Inspect nested biome filters.
				M.idFilter(null, '-') === M.ALWAYS_TRUE
			].join('/')
	)
})
```

## What it does

BiomeFilter interpreted #minecraft:is_forest as a biome tag. Combining an or list of two biome IDs with a not condition produced two conditions, one of which retained both alternatives. With a test biome context, `*` matched and `-` rejected. Combining the two with `and()` rejected the context, while `or()` accepted it. `negate()` reversed each result.
