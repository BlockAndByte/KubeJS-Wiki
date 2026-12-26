---
title: "Change a brewing ingredient"
topic_id: addon.morejs.brewing
kind: guide
addon_id: morejs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.morejs.brewing.example1
---

Requires [MoreJS 0.10.1](https://modrinth.com/mod/morejs/version/KsTniWUD).

`kubejs/startup_scripts/morejs_brewing.js`

## Syntax

`event.removeByPotion(basePotion, ingredient, result)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `basePotion` | `'minecraft:awkward'` | Potion that serves as the brewing input. |
| `ingredient` | `'minecraft:sugar'` | Ingredient to match. |
| `result` | `'minecraft:swiftness'` | Item or stack produced by the recipe. |

`event.addPotionBrewing(ingredient, basePotion, result)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:feather'` | Ingredient to match. |
| `basePotion` | `'minecraft:awkward'` | Potion that serves as the brewing input. |
| `result` | `'minecraft:swiftness'` | Item or stack produced by the recipe. |

`event.removeByPotion(basePotion, ingredient, result)` takes the potion first. `event.addPotionBrewing(ingredient, basePotion, result)` takes the ingredient first. Keep the base and result the same to swap sugar for a feather.

## Example

```javascript
// Change the brewing registry during startup.
MoreJSEvents.registerPotionBrewing(event => {
	// Remove the awkward potion, sugar and swiftness combination.
	event.removeByPotion('minecraft:awkward', 'minecraft:sugar', 'minecraft:swiftness')
	// Use a feather with an awkward potion to brew swiftness.
	event.addPotionBrewing('minecraft:feather', 'minecraft:awkward', 'minecraft:swiftness')
})
```

## What it does

Brew an awkward potion with a feather instead of sugar to make Swiftness. The potion stays awkward until brewing completes. Blaze powder still produces Strength. Restart Minecraft after changing the script.
