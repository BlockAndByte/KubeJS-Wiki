---
title: "Replace the gravel crushing recipe"
topic_id: addon.kubejs-industrial-foregoing.crusher
kind: guide
addon_id: kubejs-industrial-foregoing
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-industrial-foregoing.crusher.example1
---

Requires [KubeJS Industrial Foregoing 1.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-industrial-foregoing/files/5636455).

`kubejs/server_scripts/kubejs-industrial-foregoing_crusher.js`

## What it does

The recipe manager contained `kubejs:gravel_sand` and no longer contained the original recipe. Both tests included Patchouli and logged the same Industrial Foregoing advancement error for `forge:plastic`.

```javascript
// Recreate the gravel-to-sand recipe in the Industrial Foregoing crusher.
ServerEvents.recipes(event => {
	// Remove the original recipe.
	event.remove({ id: 'industrialforegoing:crusher/gravel_sand' })
	// Accept the Forge gravel tag as input and produce one sand block.
	event.recipes.industrialforegoing.crusher('#forge:gravel', 'minecraft:sand').id('kubejs:gravel_sand')
})
```
