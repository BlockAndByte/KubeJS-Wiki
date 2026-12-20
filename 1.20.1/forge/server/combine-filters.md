---
title: "Combine recipe filters"
topic_id: core.server.combine-filters
kind: guide
folders:
  - server_scripts
examples:
  - core.server.combine-filters.example1
---

Look for `CORE1201 combine-filters` in the log.

Save this in `kubejs/server_scripts/combine-filters.js`. Start the server.

```javascript
// Combine recipe filters.
ServerEvents.recipes(event => {
	const exact = { id: 'minecraft:diamond_hoe' }
	console.info(
		'CORE1201 combine-filters filter ' +
			event.countRecipes({
				output: 'minecraft:diamond_hoe',
				input: 'minecraft:diamond'
			}) +
			'/' +
			event.countRecipes({
				output: 'minecraft:diamond_hoe',
				input: 'minecraft:gold_ingot'
			}) +
			' END'
	)
	console.info(
		'CORE1201 combine-filters or ' +
			event.countRecipes([{ id: 'minecraft:iron_hoe' }, exact]) +
			' END'
	)
	console.info(
		'CORE1201 combine-filters negate ' +
			event.countRecipes({ id: /^minecraft:(iron|diamond)_hoe$/, not: exact }) +
			' END'
	)
	console.info(
		'CORE1201 combine-filters type ' +
			event.countRecipes({
				id: 'minecraft:diamond_hoe',
				type: 'minecraft:crafting_shaped',
				mod: 'minecraft'
			}) +
			' END'
	)
})
```

## What it does

An array of two ID filters matched either the iron hoe or the diamond hoe. A single object containing both `output` and `input` required both to match. The diamond hoe matched diamond as input and rejected gold ingots. Adding `not` excluded one of the two hoe IDs. Against the diamond hoe recipe, a diamond hoe ID predicate matched and a diamond axe predicate failed. Their `and()` combination failed, `or()` matched, and negating the axe predicate matched. A RecipeFilterParseEvent object with a parse method received the active server script context while counting a group with no matches. The recipe filter supplied a context that could wrap a shapeless recipe for JavaScript. With this configuration, the shorthand used kubejs:shapeless. Removing the temporary recipe restored the original queue size.
