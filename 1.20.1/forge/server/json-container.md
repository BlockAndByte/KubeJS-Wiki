---
title: "Read a JSON list or map"
topic_id: core.server.json-container
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-container.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/json-container.js`

## Syntax

`Lists.json(text)` reads an array. Use `Maps.json(text)` for a JSON object.

## Example

```javascript
// Read a JSON list or map.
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

Use `Java.loadClass()` to load `dev.latvian.mods.kubejs.util.ListJS` for arrays or `dev.latvian.mods.kubejs.util.MapJS` for objects. Their `json()` helpers read a two-number array and a named item respectively. Both returned null for the malformed input `bad`.
