---
title: "Check for a wrapped object"
topic_id: core.server.is-wrapped
kind: guide
folders:
  - server_scripts
examples:
  - core.server.is-wrapped.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/is-wrapped.js`

## Syntax

`Utils.isWrapped(value)` tests the supplied value. Compare a component with a plain string.

## Example

```javascript
// Check for a wrapped object.
ServerEvents.loaded(event => {
	// Try a registered class.
	const loaded = Java.tryLoadClass('net.minecraft.world.item.ItemStack')
	// Compare a missing class.
	const absent = Java.tryLoadClass('net.minecraft.world.item.NoSuchItemStack')
	// Prepare a counting map.
	const map = Utils.newCountingMap()
	// Use a custom console.
	const log = Java.createConsole('AuditCore')
	// Check for a wrapped object.
	log.infof('Fixture %s %s', 'wrappers', 'ok')
	// Check for a wrapped object.
	map.set('stick', 3)
	// Check for a wrapped object.
	map.add('stick', 4)
	// Check for a wrapped object.
	map.add('apple', 2)
	// Read the total.
	const total = map.totalCount
	// Read the stick count.
	const qty = map.get('stick')
	// Count distinct keys.
	const keys = map.keys.size()
	map.clear()
	console.info('count ' + [total, qty, keys, map.size].join('/'))
	// Prepare an item ingredient.
	const ing = Ingredient.of('minecraft:stick')
	// Prepare a tag ingredient.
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

The expression `Utils.isWrapped(Text.of('X'))` returned true. The plain string and null returned false.
