---
title: "Set a bow’s aiming zoom flag"
topic_id: addon.toolsjs.set-a-bow-s-aiming-zoom-flag
kind: guide
addon_id: toolsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.toolsjs.set-a-bow-s-aiming-zoom-flag.example1
---

Requires [ToolsJS 0.1.1](overview.md).

Save this in `kubejs/startup_scripts/toolsjs_set-a-bow-s-aiming-zoom-flag.js`. Restart Minecraft.

## Syntax

`bow.changeFovWhileAiming(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls whether aiming changes the player’s field of view. |

`changeFovWhileAiming(false)` sets the builder flag. Provide a matching bow model and textures for use in a pack.

## Example

```javascript
// Register a bow with the ToolsJS builder.
StartupEvents.registry('item', event => {
	// Give the item a registry name and choose the bow type.
	const bow = event.create('kubejs:hunting_bow', 'bow')
	bow.maxDamage(400)
	bow.changeFovWhileAiming(false)
	console.info('Aim zoom: ' + bow.getChangeFovWhileAiming())
})
```

## What it does

The builder reported false and the item registered as a bow with 400 durability. This checks the setting, not the appearance of the zoom effect.
