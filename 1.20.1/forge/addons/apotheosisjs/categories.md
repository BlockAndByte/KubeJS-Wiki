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

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

`kubejs/startup_scripts/apotheosisjs_categories.js`

## Syntax

`ApothEvents.registerLootCategories(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ApothEvents.registerLootCategories` fires. |

Use `ApothEvents.registerLootCategories` to detect when the addon collects its categories. The callback sets a flag for later checks.

## Example

```javascript
// Record when Apotheosis collects loot categories.
ApothEvents.registerLootCategories(event => {
	global.lootCategoriesReady = true
})
```

## What it does

The startup callback set `global.lootCategoriesReady` to true by the time the client read it in the world. It does not register a new category.
