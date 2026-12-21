---
title: "Run a callback for matching values"
topic_id: core.server.on-match-do
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-match-do.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/on-match-do.js`

## Syntax

`U.onMatchDo(predicate, action)` runs the action when the predicate succeeds.

## Example

```javascript
// Run a callback for matching values.
ServerEvents.loaded(event => {
	// Load utility functions.
	const U = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Collect callback values.
	const values = []
	// Run a callback for matching values.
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

The Java class dev.latvian.mods.kubejs.util.UtilsJS exposes onMatchDo. It returned a predicate that kept the original test result and called the consumer only for matches. With a threshold above two, only three and five reached the consumer.
