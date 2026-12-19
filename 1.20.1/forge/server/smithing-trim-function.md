---
title: "Find the smithing trim function"
topic_id: core.server.smithing-trim-function
kind: guide
folders:
  - server_scripts
examples:
  - core.server.smithing-trim-function.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/smithing-trim-function.js`

```javascript
// Find the smithing trim function.
ServerEvents.recipes(event => {
	console.info(
		'CORE1201 functions ' +
			[
				typeof event.vanillaShaped,
				typeof event.vanillaShapeless,
				typeof event.smithingTrim,
				event.smithingTrim === event.recipes.minecraft.smithing_trim
			].join('/') +
			' END'
	)
})
```

## What it does

event.smithingTrim and event.recipes.minecraft.smithing_trim referred to the same function. The fields vanillaShaped and vanillaShapeless were undefined on this event.
