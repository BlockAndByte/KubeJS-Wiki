---
title: "Detect loot category registration"
topic_id: addon.apotheosisjs.categories
kind: guide
addon_id: apotheosisjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.apotheosisjs.categories.example1
---

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

`kubejs/startup_scripts/apotheosisjs_categories.js`

## What it does

The stock ApotheosisJS 1.0.0 file failed at startup on this Forge build. The test used a separate mapping resource on the Java classpath and included Patchouli for the guide book. The startup callback set `global.lootCategoriesReady` to true by the time the client read it in the world. It does not register a new category.

```javascript
// Record when Apotheosis collects loot categories.
ApothEvents.registerLootCategories(event => {
	global.lootCategoriesReady = true
})
```
