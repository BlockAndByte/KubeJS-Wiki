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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/json-container.js`

```javascript
// Read a JSON list or map.
ServerEvents.loaded(event => {
	const Lists = Java.loadClass('dev.latvian.mods.kubejs.util.ListJS')
	const Maps = Java.loadClass('dev.latvian.mods.kubejs.util.MapJS')
	const values = Lists.json('[2,4]')
	const data = Maps.json('{"name":"diamond"}')
	const unique = Lists.ofSet([2, 2, 3])
	console.info(
		'CORE1201 fallback ' +
			[
				Lists.orEmpty(null).size(),
				Number(Lists.orSelf(7).get(0)),
				Maps.orEmpty(null).size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 list ' +
			[
				values.size(),
				values.get(1).asInt,
				Lists.json('bad') == null,
				unique.size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 map ' +
			[
				data.get('name').asString,
				Maps.json('bad') == null,
				Maps.of(data).get('name')
			].join('/') +
			' END'
	)
})
```

## What it does

Use `Java.loadClass()` to load `dev.latvian.mods.kubejs.util.ListJS` for arrays or `dev.latvian.mods.kubejs.util.MapJS` for objects. Their `json()` helpers read a two-number array and a named item respectively. Both returned null for the malformed input `bad`.
