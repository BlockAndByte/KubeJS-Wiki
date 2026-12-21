---
title: "Wrap a value as a list"
topic_id: core.server.java-list-fallback
kind: guide
folders:
  - server_scripts
examples:
  - core.server.java-list-fallback.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/java-list-fallback.js`

## Syntax

`Lists.orEmpty(value)` supplies a fallback for a missing list.

## Example

```javascript
// Wrap a value as a list.
ServerEvents.loaded(event => {
	// Load list helpers.
	const Lists = Java.loadClass('dev.latvian.mods.kubejs.util.ListJS')
	// Load map helpers.
	const Maps = Java.loadClass('dev.latvian.mods.kubejs.util.MapJS')
	// Parse the array.
	const values = Lists.json('[2,4]')
	// Parse the object.
	const data = Maps.json('{"name":"diamond"}')
	// Remove duplicate entries.
	const unique = Lists.ofSet([2, 2, 3])
	console.info(
		'fallback ' +
			[
				Lists.orEmpty(null).size(),
				Number(Lists.orSelf(7).get(0)),
				Maps.orEmpty(null).size()
			].join('/')
	)
	console.info(
		'list ' +
			[
				values.size(),
				values.get(1).asInt,
				Lists.json('bad') == null,
				unique.size()
			].join('/')
	)
	console.info(
		'map ' +
			[
				data.get('name').asString,
				Maps.json('bad') == null,
				Maps.of(data).get('name')
			].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.util.ListJS` with `Java.loadClass()`. Calling `orEmpty(null)` returned an empty list. Calling `orSelf(7)` kept 7 as the first element. Converting `[2, 2, 3]` with `ofSet()` kept two distinct values.
