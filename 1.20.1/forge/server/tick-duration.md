---
title: "Convert seconds to ticks"
topic_id: core.server.tick-duration
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tick-duration.example1
---

Look for `tick-duration` in the log.

Save this in `kubejs/server_scripts/tick-duration.js`. Start the server.

## Syntax

`Helpers.getTickDuration(value)` accepts a tick count or a duration string.

## Example

```javascript
// Convert seconds to ticks.
ServerEvents.loaded(event => {
	// Load number and duration helpers.
	const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')
	console.info(
		'tick-duration duration ' +
			[
				// Convert seconds to ticks.
				Helpers.parseLong('52', 5),
				// Convert seconds to ticks.
				Helpers.parseLong('invalid', 5),
				Helpers.getTickDuration(45),
				Helpers.getTickDuration('3s')
			].join('/')
	)
})
```

## What it does

Load `const Helpers = Java.loadClass('dev.latvian.mods.kubejs.util.UtilsJS')` in a server script. `Helpers.getTickDuration('3s')` gives 60. A numeric argument of 45 stays at 45 ticks.
