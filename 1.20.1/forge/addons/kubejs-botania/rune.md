---
title: "Register a rune"
topic_id: addon.kubejs-botania.rune
kind: guide
addon_id: kubejs-botania
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-botania.rune.example1
---

Requires [KubeJS Botania 1.4.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-botania/files/4948244).

`kubejs/startup_scripts/kubejs-botania_rune.js`

## What it does

The rune builder registers `kubejs:moon_rune`. This check covers the item ID.

```javascript
// Add a rune at startup.
StartupEvents.registry('item', event => {
	// Use moon_rune as the item ID and botania:rune as the item type.
	event.create('moon_rune', 'botania:rune')
})
```
