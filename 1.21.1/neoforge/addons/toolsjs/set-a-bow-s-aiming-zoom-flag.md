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

ToolsJS 0.1.1 accepted `changeFovWhileAiming(false)` on its bow builder. With RangedJS 1.3.2 installed as well, the selected bow builder lacked that method and the script failed at startup.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:hunting_bow'` | Sets the item ID. |
| `type` | `'bow'` | Uses the bow builder. |

`bow.parentModel(model)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `model` | `'minecraft:item/bow'` | Inherits the vanilla bow model. |

`bow.texture(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `'minecraft:item/bow'` | Uses the vanilla bow texture. |

`bow.maxDamage(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `400` | Sets the maximum durability. |

`bow.changeFovWhileAiming(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `enabled` | `false` | Controls whether aiming changes the player’s field of view. |

`changeFovWhileAiming(false)` sets the builder flag. The example uses vanilla assets so the held bow and its inventory icon render without extra files.

## Example

```javascript
// Register a bow with the ToolsJS builder.
StartupEvents.registry('item', event => {
	// Give the item a registry name and choose the bow type.
	const bow = event.create('kubejs:hunting_bow', 'bow')
	// Use the vanilla bow model for the inventory and held item.
	bow.parentModel('minecraft:item/bow')
	bow.texture('minecraft:item/bow')
	bow.maxDamage(400)
	bow.changeFovWhileAiming(false)
	console.info('Aim zoom: ' + bow.getChangeFovWhileAiming())
})
```

## What it does

The builder reported false and the item registered as a bow with 400 durability. With `bow.changeFovWhileAiming(false)`, the target wall stayed the same size at full draw. Change it to `bow.changeFovWhileAiming(true)` to zoom in. The target filled the same area as it did with a fully drawn vanilla bow.
