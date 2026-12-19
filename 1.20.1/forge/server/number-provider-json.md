---
title: "Serialize a loot number range"
topic_id: core.server.number-provider-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.number-provider-json.example1
---

Look for `CORE1201 number-provider-json` in the log.

Save this in `kubejs/server_scripts/number-provider-json.js`. Start the server.

```javascript
// Serialize a loot number range.
ServerEvents.loaded(event => {
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	const range = H.numberProviderOf({ min: 2, max: 6 })
	const loot = H.numberProviderJson({ min: 2, max: 6 })
	console.info(
		'CORE1201 number-provider-json nested ' +
			[range.getClass().getSimpleName(), H.numberProviderJson(range).toString()].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 number-provider-json provider ' +
			[
				loot.get('type').asString,
				loot.get('min').asFloat,
				loot.get('max').asFloat
			].join('/') +
			' END'
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.numberProviderJson({min: 2, max: 6})` produced a uniform range with both bounds intact.

## Issues

Passing the uniform generator from `Helpers.numberProviderOf({min: 2, max: 6})` into the same JSON helper produced `0.0`. Pass the range object directly.
