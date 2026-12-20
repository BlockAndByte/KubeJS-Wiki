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

```javascript
// Check for a wrapped object.
ServerEvents.loaded(event => {
	const loaded = Java.tryLoadClass('net.minecraft.world.item.ItemStack')
	const absent = Java.tryLoadClass('net.minecraft.world.item.NoSuchItemStack')
	const map = Utils.newCountingMap()
	const log = Java.createConsole('AuditCore')
	// Check for a wrapped object.
	log.infof('Fixture %s %s', 'wrappers', 'ok')
	// Check for a wrapped object.
	map.set('stick', 3)
	// Check for a wrapped object.
	map.add('stick', 4)
	// Check for a wrapped object.
	map.add('apple', 2)
	const total = map.totalCount
	const qty = map.get('stick')
	const keys = map.keys.size()
	map.clear()
	console.info('count ' + [total, qty, keys, map.size].join('/'))
	const ing = Ingredient.of('minecraft:stick')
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
