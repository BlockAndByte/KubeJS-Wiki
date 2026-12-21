---
title: "Read ingredient JSON"
topic_id: core.recipes.ingredient-json
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.ingredient-json.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-json.js`

## Syntax

`ing.toJson()`

Read the last two fields of `match` to compare the JSON for a single item and a tag.

## Example

```javascript
// Read ingredient JSON.
ServerEvents.loaded(event => {
	// Look up the stack class.
	const loaded = Java.tryLoadClass('net.minecraft.world.item.ItemStack')
	// Compare a missing class.
	const absent = Java.tryLoadClass('net.minecraft.world.item.NoSuchItemStack')
	// Prepare a count by key.
	const map = Utils.newCountingMap()
	// Create a separate logger.
	const log = Java.createConsole('AuditCore')
	// Read ingredient JSON.
	log.infof('Fixture %s %s', 'wrappers', 'ok')
	// Read ingredient JSON.
	map.set('stick', 3)
	// Read ingredient JSON.
	map.add('stick', 4)
	// Read ingredient JSON.
	map.add('apple', 2)
	// Total all counts.
	const total = map.totalCount
	// Read the stick count.
	const qty = map.get('stick')
	// Count distinct keys.
	const keys = map.keys.size()
	map.clear()
	console.info('count ' + [total, qty, keys, map.size].join('/'))
	// Select a single item.
	const ing = Ingredient.of('minecraft:stick')
	// Select a tag.
	const tag = Ingredient.of('#minecraft:planks')
	console.info(
		'classes ' +
			[loaded != null, absent == null, map.getSize() === 0].join('/')
	)
	console.info(
		'wrapped ' +
			[Utils.isWrapped(Text.of('X')), Utils.isWrapped('X'), Utils.isWrapped(null)].join(
				'/'
			)
	)
	console.info(
		'match ' +
			[
				ing.canBeUsedForMatching(),
				tag.canBeUsedForMatching(),
				String(ing.toJson()),
				String(tag.toJson())
			].join('/')
	)
})
```

## What it does

Both tested ingredients returned true from `canBeUsedForMatching()`. The result of `toJson()` used the item key for a stick and the tag key for the planks tag.
