---
title: "Change composting chances"
topic_id: core.server.set-a-compostable-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-compostable-item.example1
---

Save this in `kubejs/server_scripts/set-a-compostable-item.js`. Start the server.

## Syntax

`ServerEvents.compostableRecipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.compostableRecipes` fires. |

`event.add(item, chance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Item or stack to use. |
| `chance` | `1.25` | Composting probability. A value of 1.25 was capped at 1 in this example. |

`event.add('minecraft:diamond', 1.25)` Set the diamond entry to a chance above the maximum.

## Example

```javascript
// Change the composting map.
ServerEvents.compostableRecipes(event => {
	// Set the diamond entry to a chance above the maximum.
	event.add('minecraft:diamond', 1.25)
	// Remove the apple entry.
	event.remove('minecraft:apple')
})
```

## What it does

A chance of 1.25 was capped at 1. The apple entry was absent from the composting map. `removeAll()` cleared the entire composting list. Adding one apple at 0.5 then removing it worked. The test restored the original list and verified every entry.
