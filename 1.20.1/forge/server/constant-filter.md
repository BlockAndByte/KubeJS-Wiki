---
title: "Check an always-true or always-false recipe filter"
topic_id: core.server.constant-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.constant-filter.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/constant-filter.js`

```javascript
// Check an always-true or always-false recipe filter.
ServerEvents.loaded(event => {
	const F = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.ConstantFilter')
	const hoe = event.server.recipeManager.byKey(Utils.id('minecraft:diamond_hoe')).get()
	console.info(
		'CORE1201 constant ' +
			[
				F.TRUE.filter(),
				F.FALSE.filter(),
				F.TRUE.test(hoe),
				F.FALSE.test(hoe),
				String(F.TRUE),
				String(F.FALSE)
			].join('/') +
			' END'
	)
})
```

## What it does

The Java class `dev.latvian.mods.kubejs.recipe.filter.ConstantFilter` exposes `TRUE` and `FALSE`. Their `test(recipe)` methods accepted and rejected the vanilla diamond hoe recipe, respectively. The filters displayed as `*` and `-`.
