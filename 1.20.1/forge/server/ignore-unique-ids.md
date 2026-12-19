---
title: "Skip a custom recipe ID rule"
topic_id: core.server.ignore-unique-ids
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ignore-unique-ids.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ignore-unique-ids.js`

```javascript
// Skip a custom recipe ID rule.
let generated = []
ServerEvents.recipes(event => {
	const settings = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties').get()
	const prior = settings.ignoreCustomUniqueRecipeIds
	function add(name, ignore) {
		const id = 'minecraft:' + name + '_planks'
		event.remove({ id: id })
		const r = event
			// Pass the result and ingredient list.
			.shapeless('4x ' + id, ['#minecraft:' + name + '_logs'])
			.group('planks')
		const schema = r.getSchema()
		const old = schema.uniqueIdFunction
		try {
			schema.uniqueId(recipe => 'boards:' + name)
			settings.ignoreCustomUniqueRecipeIds = ignore
			var result = r.getOrCreateId()
			generated.push(result)
			settings.ignoreCustomUniqueRecipeIds = !ignore
			return [
				result.path.includes('boards_' + name),
				result === r.getOrCreateId()
			].join('/')
		} finally {
			settings.ignoreCustomUniqueRecipeIds = prior
			schema.uniqueId(old)
		}
	}
	console.info(
		'CORE1201 strategy ' +
			[
				// Skip a custom recipe ID rule.
				add('birch', false),
				// Skip a custom recipe ID rule.
				add('oak', true),
				settings.ignoreCustomUniqueRecipeIds === prior
			].join(',') +
			' END'
	)
})
ServerEvents.loaded(event => {
	const s = event.server
	console.info(
		'CORE1201 products ' +
			generated
				.map(
					id => s.recipeManager.byKey(id).get().getResultItem(s.registryAccess()).id
				)
				.join('/') +
			' END'
	)
})
```

## What it does

With ignoreCustomUniqueRecipeIds disabled, the generated birch recipe path contained boards_birch. Enabling the setting skipped the matching rule for oak. An ID already assigned to a recipe stayed the same when the setting changed.
