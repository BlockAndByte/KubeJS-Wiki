---
title: "Reuse an entity selector"
topic_id: core.server.entity-selector-identity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-selector-identity.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/entity-selector-identity.js`

## Syntax

`U.entitySelector(value)` accepts a selector expression or an existing selector.

## Example

```javascript
// Reuse an entity selector.
ServerEvents.loaded(event => {
	// Load utility functions.
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Collect callback values.
	const values = []
	// Reuse an entity selector.
	const filter = U.onMatchDo(
		x => x > 2,
		x => values.push(x)
	)
	// Record predicate outcomes.
	const checks = [filter.test(1), filter.test(3), filter.test(5), values.join(',')]
	U.tryIO(() => values.push('io'))
	console.info('test ' + checks.concat([values.join(',')]).join('/'))
	// Resolve the stick ID.
	const id = Utils.id('minecraft:stick')
	// Build a single-pig selector.
	const selector = U.entitySelector('@e[type=minecraft:pig,limit=1]')
	console.info(
		'same ' +
			[
				U.cast(id) === id,
				U.entitySelector(null) === U.entitySelector(' '),
				U.entitySelector(selector) === selector,
				U.entitySelector('@e[type=minecraft:pig,limit=1]') === selector,
				selector.maxResults
			].join('/')
	)
})
```

## What it does

UtilsJS.entitySelector returned the same selector when given an existing selector or the same selector string twice. The pig selector kept its limit of one. Null and blank values resolved to the same default selector.
