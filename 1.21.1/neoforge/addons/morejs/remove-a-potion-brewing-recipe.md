---
title: "Remove a potion brewing recipe"
topic_id: addon.morejs.remove-a-potion-brewing-recipe
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.remove-a-potion-brewing-recipe.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_remove-a-potion-brewing-recipe.js`. Restart Minecraft.

## Syntax

`event.removePotionBrewing(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ ingredient: 'minecraft:sugar', input: 'minecraft:awkward', output: 'minecraft:swiftness' }` | Limits which entries the call affects. |

`removePotionBrewing(filter)` matches a brewing ingredient and potion IDs. `input` and `output` describe the potion contents.

## Example

```javascript
// Remove the basic swiftness brewing recipe.
MoreJS.registerPotionBrewing(event => {
	// Match the ingredient, starting potion and resulting potion.
	event.removePotionBrewing({
		ingredient: 'minecraft:sugar',
		input: 'minecraft:awkward',
		output: 'minecraft:swiftness'
	})
})
```

## What it does

Sugar no longer changed an awkward potion into swiftness. Blaze powder still produced strength. This checks the brewing recipe lookup directly, without waiting on a brewing stand.
