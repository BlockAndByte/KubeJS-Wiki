---
title: "Remove a charger recipe by output"
topic_id: addon.applied-kubejs.remove-a-charger-recipe-by-output
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.remove-a-charger-recipe-by-output.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_remove-a-charger-recipe-by-output.js`. Restart Minecraft.

## Syntax

`AE2Recipes.removeByOutput(event, type, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `type` | `'ae2:charger'` | Restricts removal to this recipe type. |
| `item` | `'ae2:charged_certus_quartz_crystal'` | Item or stack to use. |

`removeByOutput(event, type, item)` selects recipes by machine type and result item.

## Example

```javascript
// Remove the recipe for charging Certus Quartz.
ServerEvents.recipes(event => {
	// Match the recipe event, machine recipe type and charged result.
	AE2Recipes.removeByOutput(event, 'ae2:charger', 'ae2:charged_certus_quartz_crystal')
})
```

## What it does

The charged crystal recipe was absent from the recipe manager. The charger guide recipe remained.
