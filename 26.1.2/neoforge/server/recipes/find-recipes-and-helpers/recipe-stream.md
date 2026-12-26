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
  - core.server.contains-recipe
  - core.server.find-recipe-ids
  - core.server.look-up-recipe-helper
  - core.server.for-each-recipe
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.recipeStream(filter).count()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Limits which entries the call affects. |

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.recipeStream(filter).count()` consumes the stream and returns the number of matches.

Runs while recipes are being built.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	console.info('recipe-stream ' + event.recipeStream({ id: 'minecraft:glass' }).count())
})
```

## What it does

The stream contains one recipe with the exact ID `minecraft:glass`.
