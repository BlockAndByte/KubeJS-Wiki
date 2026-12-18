---
title: Count a filtered recipe stream
topic_id: core.server.recipe-stream
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-stream.example
section: Server scripts
related:
  - core.server.recipe-optional-fields
  - core.server.recipe-function
  - core.server.guide-matches-inputs
  - core.server.guide-matches-outputs
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info('recipe-stream ' + event.recipeStream({ id: 'minecraft:glass' }).count())
})
```

## What it does

The stream contains one recipe with the exact ID `minecraft:glass`.
