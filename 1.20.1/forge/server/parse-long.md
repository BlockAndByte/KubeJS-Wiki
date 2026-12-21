---
title: "Parse a number with a fallback"
topic_id: core.server.parse-long
kind: guide
folders:
  - server_scripts
examples:
  - core.server.parse-long.example1
---

Look for `parse-long` in the log.

Save this in `kubejs/server_scripts/parse-long.js`. Start the server.

## Syntax

`Helpers.parseLong(text, fallback)` uses the second value when the text cannot be parsed.

## Example

```javascript
// Parse a number with a fallback.
ServerEvents.loaded(event => {
	// Load number and duration helpers.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	console.info(
		'parse-long duration ' +
			[
				// Parse a number with a fallback.
				Helpers.parseLong('52', 5),
				// Parse a number with a fallback.
				Helpers.parseLong('invalid', 5),
				Helpers.getTickDuration(45),
				Helpers.getTickDuration('3s')
			].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.parseLong('52', 5)` returns 52. Replacing the first argument with `'invalid'` returns the fallback value 5.
