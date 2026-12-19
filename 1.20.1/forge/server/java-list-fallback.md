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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/java-list-fallback.js`

```javascript
// Wrap a value as a list.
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

Load `dev.latvian.mods.kubejs.util.ListJS` with `Java.loadClass()`. Calling `orEmpty(null)` returned an empty list. Calling `orSelf(7)` kept 7 as the first element. Converting `[2, 2, 3]` with `ofSet()` kept two distinct values.
