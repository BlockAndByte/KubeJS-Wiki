---
title: "Register a brush"
topic_id: addon.toolsjs.register-a-brush
kind: guide
addon_id: toolsjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.toolsjs.register-a-brush.example1
---

Requires [ToolsJS 0.1.1](overview.md). Also requires Ex Deorum 3.12.

Save this in `kubejs/startup_scripts/toolsjs_register-a-brush.js`. Restart Minecraft.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_brush'` | Registry name for the new entry. |
| `type` | `'brush'` | Selects the builder type. |

`brush.maxDamage(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `96` | Durability limit of the item. |

`create(id, "brush")` selects a brush. `maxDamage(amount)` sets the durability.

## Example

```javascript
// Create a brush using the ToolsJS item builder.
StartupEvents.registry('item', event => {
	// Choose the item ID and brush type.
	const brush = event.create('kubejs:field_brush', 'brush')
	brush.maxDamage(96)
	console.info('Brush ID: ' + brush.id)
})
```

## What it does

The registered brush had 96 durability. Supply an item model and texture for display.
