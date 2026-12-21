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

`kubejs/server_scripts/smithing-trim-function.js`

## Syntax

`event.smithingTrim`

Compare the helper with `event.recipes.minecraft.smithing_trim`. The script checks the function without adding a recipe.

## Example

```javascript
// Find the smithing trim function.
ServerEvents.recipes(event => {
	console.info(
		'functions ' +
			[
				typeof event.vanillaShaped,
				typeof event.vanillaShapeless,
				typeof event.smithingTrim,
				event.smithingTrim === event.recipes.minecraft.smithing_trim
			].join('/')
	)
})
```

## What it does

event.smithingTrim and event.recipes.minecraft.smithing_trim referred to the same function. The fields vanillaShaped and vanillaShapeless were undefined on this event.
