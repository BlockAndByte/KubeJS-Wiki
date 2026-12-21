---
title: "Serialize a loot number range"
topic_id: core.server.number-provider-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.number-provider-json.example1
---

Look for `number-provider-json` in the log.

Save this in `kubejs/server_scripts/number-provider-json.js`. Start the server.

## Syntax

`H.numberProviderJson(bounds)` serializes the range. Compare with `numberProviderOf` for the provider itself.

## Example

```javascript
// Serialize a loot number range.
ServerEvents.loaded(event => {
	// Load provider helpers.
	const H = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	// Build a range.
	const range = H.numberProviderOf({ min: 2, max: 6 })
	// Serialize the same limits.
	const loot = H.numberProviderJson({ min: 2, max: 6 })
	console.info(
		'number-provider-json nested ' +
			[range.getClass().getSimpleName(), H.numberProviderJson(range).toString()].join(
				'/'
			)
	)
	console.info(
		'number-provider-json provider ' +
			[
				loot.get('type').asString,
				loot.get('min').asFloat,
				loot.get('max').asFloat
			].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.numberProviderJson({min: 2, max: 6})` produced a uniform range with both bounds intact.

## Issues

> Passing the uniform generator from `Helpers.numberProviderOf({min: 2, max: 6})` into the same JSON helper produced `0.0`. Pass the range object directly.
