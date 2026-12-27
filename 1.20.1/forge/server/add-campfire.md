---
title: "Cook cod on a campfire"
topic_id: core.recipes.add-campfire
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-campfire.example1
---

Save this in `kubejs/server_scripts/add-campfire.js`. Start the server.

## Syntax

`event.campfireCooking(output, input, experience, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cooked_cod'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:cod'` | The ingredient to process. |
| `experience` | `0.35` | Experience value stored on the recipe. |
| `ticks` | `600` | Processing time in game ticks. |
| `id` | `'kubejs:cod'` | Sets the recipe identifier. |

`.id('kubejs:cod')` — Sets the recipe ID.

## Example

```javascript
// Register a campfire recipe.
ServerEvents.recipes(event => {
	// Give the result, input, experience and duration in ticks.
	event.campfireCooking('minecraft:cooked_cod', 'minecraft:cod', 0.35, 600).id('kubejs:cod')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:cod')` to `.group('garden').id('kubejs:cod')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. Cod matched and produced cooked cod. The recipe stores 0.35 XP and 600 ticks. Dirt did not match.
