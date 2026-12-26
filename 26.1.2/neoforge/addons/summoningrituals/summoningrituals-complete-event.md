---
title: Identify a completed ritual
topic_id: addon.summoningrituals.summoningrituals-complete-event
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-complete-event.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the recipe ID when an altar ritual finishes.

## Syntax

`SummoningRituals.complete(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when the ritual completes. |

`SummoningRituals.complete(callback)` runs after completion. Read `event.recipeInfo.recipeId` for the finished recipe.

## Example

```javascript
// Log the recipe ID at completion.
SummoningRituals.complete(event => {
	// Read the recipe information for this altar.
	const info = event.recipeInfo
	console.info('Ritual complete ' + info.recipeId)
})
```

## What it does

The completion handler printed the ID after the altar produced the item.
