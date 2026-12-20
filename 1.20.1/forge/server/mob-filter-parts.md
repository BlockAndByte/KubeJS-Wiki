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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/mob-filter-parts.js`

```javascript
// Inspect nested mob filters.
ServerEvents.loaded(event => {
	const B = Java.loadClass('dev.latvian.mods.kubejs.level.gen.filter.biome.BiomeFilter')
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
	console.info('CORE1201 groups ' + [parts(a), parts(b)].join(',') + ' END')
	console.info(
		'CORE1201 targets ' +
			[
				biome.tag().location(),
				mob.category().getName(),
				// Inspect nested mob filters.
				B.idFilter(null, '/forest$/').pattern().pattern(),
				// Inspect nested mob filters.
				M.idFilter(null, '/cow$/').pattern().pattern()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 wild ' +
			[
				// Inspect nested mob filters.
				B.idFilter(null, '*') === B.ALWAYS_TRUE,
				// Inspect nested mob filters.
				B.idFilter(null, '-') === B.ALWAYS_TRUE,
				// Inspect nested mob filters.
				M.idFilter(null, '*') === M.ALWAYS_TRUE,
				// Inspect nested mob filters.
				M.idFilter(null, '-') === M.ALWAYS_TRUE
			].join('/') +
			' END'
	)
})
```

## What it does

MobFilter interpreted #creature as a mob category. A pair of mob IDs under or remained grouped when a separate not condition was present. For a cow spawn entry in the creature category, `*` matched and `-` rejected. `and()` required both filters to match, `or()` accepted either, and `negate()` reversed each result.
