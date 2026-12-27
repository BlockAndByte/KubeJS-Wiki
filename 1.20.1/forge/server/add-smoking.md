---
title: "Smoke beef"
topic_id: core.recipes.add-smoking
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smoking.example1
---

Save this in `kubejs/server_scripts/add-smoking.js`. Start the server.

## Syntax

`event.smoking(output, input, experience).cookingTime(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cooked_beef'` | The item or stack produced by the recipe. |
| `input` | `'minecraft:beef'` | The ingredient to process. |
| `experience` | `0.35` | Experience value stored on the recipe. |
| `ticks` | `100` | Number of ticks needed to finish cooking. |
| `id` | `'kubejs:beef'` | Sets the recipe identifier. |

`.cookingTime(100)` — Sets the cooking time in ticks.

## Example

```javascript
// Register a smoker recipe.
ServerEvents.recipes(event => {
	// Give the result, input and experience, then set the duration in ticks.
	event.smoking('minecraft:cooked_beef', 'minecraft:beef', 0.35).cookingTime(100).id('kubejs:beef')
})
```

### Example with optional settings

Change the recipe ending from `.id('kubejs:beef')` to `.group('garden').id('kubejs:beef')`. The group name is `garden`. Recipes can share a group while keeping distinct IDs.

## What it does

This script adds a recipe under a new ID and leaves the vanilla recipe in place. Beef matched and produced cooked beef. The recipe stores 0.35 XP and 100 ticks. Dirt did not match.
