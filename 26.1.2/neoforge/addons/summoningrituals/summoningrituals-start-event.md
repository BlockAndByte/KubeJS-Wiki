---
title: Identify a starting ritual
topic_id: addon.summoningrituals.summoningrituals-start-event
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-start-event.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Print the recipe ID when an altar ritual starts.

## Syntax

`SummoningRituals.start(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when the ritual begins. |

`SummoningRituals.start(callback)` runs when the ritual starts. Read `event.recipeInfo.recipeId` for the active recipe.

## Example

```javascript
// Log the recipe ID at the start of the ritual.
SummoningRituals.start(event => {
	// Read the recipe information for this altar.
	const info = event.recipeInfo
	console.info('Ritual start ' + info.recipeId)
})
```

## What it does

The start handler printed the active recipe ID before the timer finished.
