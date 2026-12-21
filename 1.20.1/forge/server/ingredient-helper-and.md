---
title: "Require both ingredient filters"
topic_id: core.server.ingredient-helper-and
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-and.example1
---

Save this in `kubejs/server_scripts/ingredient-helper-and.js`. Start the server.

## Syntax

`IngredientHelper.and([pattern, wood])`

Both filters must match. This example constructs the filter without logging a result.

## Example

```javascript
// Prepare the filter after server startup.
ServerEvents.loaded(event => {
	// Use the platform ingredient helper.
	const h=IngredientHelper
	// Match items in the logs tag.
	const wood=h.tag('minecraft:logs')
	// Match IDs that begin with minecraft followed by the oak prefix.
	const pattern=h.regex(/^minecraft:oak_/)
	// Require both the oak pattern and the logs tag.
	const match=h.and([pattern,wood])
})
```

## What it does

Combining the logs tag with an oak ID pattern accepted oak logs and rejected both birch logs and oak planks. The intersection of logs and oak accepted oak logs and rejected birch logs and iron ingots. A separate pattern for `minecraft:birch_log` accepted only birch in the same set.
