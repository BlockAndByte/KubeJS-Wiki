---
title: "Register a forge controller"
topic_id: addon.alloy-smelter-js.controller
kind: guide
addon_id: alloy-smelter-js
section: Addons
folders:
  - startup_scripts
examples:
  - addon.alloy-smelter-js.controller.example1
---

Requires [Alloy Smelter JS 1.1.2](https://www.curseforge.com/minecraft/mc-mods/alloy-smelter-js).

`kubejs/startup_scripts/alloy-smelter-js_controller.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'forge_core'` | The registry name for the new entry. |
| `type` | `'forge_controller'` | Selects the builder type. |

## Example

```javascript
// Register a controller block.
StartupEvents.registry('block', event => {
	// Use forge_core as the block ID and forge_controller as the builder type.
	event.create('forge_core', 'forge_controller')
})
```

## What it does

The item form of `kubejs:forge_core` registered with the controller builder. The check did not assemble a multiblock.
