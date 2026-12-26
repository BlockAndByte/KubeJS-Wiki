---
title: Change pulverizer processing time
topic_id: addon.kubejs-oritech.oritech-bone-time
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-bone-time.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Keep the existing bone recipe and change its duration. Supply the pulverizer with power and insert one bone.

## Syntax

`recipe.timeInSeconds(seconds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seconds` | `6` | Length of time in seconds. |

Use `recipe.timeInSeconds(seconds)` inside `event.forEachRecipe` to edit the selected pulverizer recipe.

## Example

```javascript
// Change only the processing time for the existing bone recipe.
ServerEvents.recipes(event => {
	// Let the pulverizer process a bone in six seconds.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'oritech:pulverizer/bone' }, recipe => {
		recipe.timeInSeconds(6)
	})
})
```

## What it does

The script sets the duration to six seconds. In the powered machine the bone was still present after 80 ticks, and six bone meal were ready by tick 160.
