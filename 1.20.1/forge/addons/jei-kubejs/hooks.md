---
title: "Listen for JEI registration"
topic_id: addon.jei-kubejs.hooks
kind: guide
addon_id: jei-kubejs
section: Addons
folders:
  - client_scripts
examples:
  - addon.jei-kubejs.hooks.example1
---

Requires [JEI KubeJS 1.1.0](https://www.curseforge.com/minecraft/mc-mods/jei-kubejs/files/9414954).

`kubejs/client_scripts/jei-kubejs_hooks.js`

## Syntax

`JEIKubeJSEvents.registerCategories(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `JEIKubeJSEvents.registerCategories` fires. |

## Example

```javascript
// Run when JEI asks for custom categories.
JEIKubeJSEvents.registerCategories(event => {
	console.info('JEI is collecting categories')
})

// Run when JEI asks for custom recipes.
JEIKubeJSEvents.registerRecipes(event => {
	console.info('JEI is collecting recipes')
})
```

## What it does

JEI calls the category hook before the recipe hook. Both messages appeared in the client log with JEI 15.75.0.244.
