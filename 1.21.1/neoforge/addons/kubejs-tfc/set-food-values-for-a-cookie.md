---
title: "Set food values for a cookie"
topic_id: addon.kubejs-tfc.set-food-values-for-a-cookie
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.set-food-values-for-a-cookie.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_set-food-values-for-a-cookie.js`. Restart Minecraft.

## Syntax

`event.food(definition, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `definition` | `{ ingredient: 'minecraft:cookie', food: { hunger: 4, saturation: 0.5, decayModifier: 2 }, edible: true }` | Nutritional properties assigned to the food. |
| `id` | `'kubejs:sample_food'` | Identifies the entry. |

`food(definition, id)` associates an ingredient with food data.

## Example

```javascript
// Add a food definition for a vanilla cookie.
TFCEvents.data(event => {
	// Pass the food settings and the resource ID.
	event.food({
		ingredient: 'minecraft:cookie',
		food: { hunger: 4, saturation: 0.5, decayModifier: 2 },
		edible: true
	}, 'kubejs:sample_food')
})
```

## What it does

The generated cookie definition stored hunger 4 and decay modifier 2. This checks the data file only.
