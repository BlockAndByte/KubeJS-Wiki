---
title: "Register a knife"
topic_id: addon.kubejs-delight.knife
kind: guide
addon_id: kubejs-delight
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-delight.knife.example1
---

Requires [KubeJS Delight 1.20.1-1.1.2](https://modrinth.com/mod/kubejs-delight/version/NNnpTXLw).

`kubejs/startup_scripts/kubejs-delight_knife.js`

## What it does

Registers `kubejs:copper_knife` with the Farmer’s Delight knife builder. The ID alone does not select a material or crafting recipe.

```javascript
// Register a new item at startup.
StartupEvents.registry('item', event => {
	// Use copper_knife as the item ID and farmersdelight:knife as its builder type.
	event.create('copper_knife', 'farmersdelight:knife')
})
```
