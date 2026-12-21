---
title: "Register a custom brush"
topic_id: addon.toolsjs.dusting-brush
kind: guide
addon_id: toolsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.toolsjs.dusting-brush.example1
---

Requires [ToolsJS 0.1.1](overview.md).

Save this in `kubejs/startup_scripts/toolsjs_dusting-brush.js`. Restart Minecraft.

## Syntax

`create(id, type)` selects the brush builder. Set its durability with `maxDamage(points)`. Supply an item texture in your resource pack.

## Example

```javascript
// Register an item with the supplied item builder.
StartupEvents.registry('item', event => {
	// Use this registry ID and the brush builder.
	event.create('kubejs:dusting_brush', 'brush')
		.displayName('Dusting Brush')
		.maxDamage(120)
})
```

## What it does

The registered item was a Minecraft brush with 120 durability.
