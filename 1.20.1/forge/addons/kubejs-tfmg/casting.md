---
title: "Replace the cinderblock casting recipe"
topic_id: addon.kubejs-tfmg.casting
kind: guide
addon_id: kubejs-tfmg
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfmg.casting.example1
---

Requires [KubeJS TFMG 1.20.1-1.3.2](https://modrinth.com/mod/kubejs-tfmg/version/eydRRf0X).

`kubejs/server_scripts/kubejs-tfmg_casting.js`

## Syntax

`event.recipes.tfmg.casting(inputs, outputs, ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `[concrete]` | Ingredients consumed by the recipe. |
| `outputs` | `['tfmg:cinderblock']` | Results produced by the recipe. |
| `ticks` | `50` | Length of time in ticks. |
| `id` | `'kubejs:cinderblock'` | Recipe ID used to look up or replace this recipe. |

`event.recipes.tfmg.casting(inputs, outputs, ticks)` uses 144 mB of liquid concrete for one cinderblock and sets a processing time of 50 ticks.

## Example

```javascript
// Recreate the casting recipe for a cinderblock.
ServerEvents.recipes(event => {
	// Remove the original casting recipe.
	event.remove({ id: 'tfmg:casting/cinderblock' })
	// Use liquid concrete as the fluid and 144 millibuckets as the amount.
	const concrete = Fluid.of('tfmg:liquid_concrete', 144)
	// Set the liquid concrete input, cinderblock output and processing time of 50 ticks.
	event.recipes.tfmg.casting([concrete], ['tfmg:cinderblock'], 50).id('kubejs:cinderblock')
})
```

## What it does

The recipe manager contained `kubejs:cinderblock` and no longer contained `tfmg:casting/cinderblock`. Both runs logged the same TFMG model and tag errors. The check covered recipe registration only.
