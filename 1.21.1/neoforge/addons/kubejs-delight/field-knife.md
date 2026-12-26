---
title: "Register a diamond-tier field knife"
topic_id: addon.kubejs-delight.field-knife
kind: guide
addon_id: kubejs-delight
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-delight.field-knife.example1
---

Requires [KubeJS Delight 1.21.1-1.1.6](overview.md).

Save this in `kubejs/startup_scripts/kubejs-delight_field-knife.js`. Restart Minecraft.

## Syntax

`event.create(id, type).displayName(text).tier(material)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:field_knife'` | Registry name for the new entry. |
| `type` | `'farmersdelight:knife'` | Selects the builder type. |
| `text` | `'Field Knife'` | Name shown in game for the registered entry. |
| `material` | `'diamond'` | Material used to build the entry. |

`create(id, type)` selects the knife builder. `tier(material)` sets its tool tier. Supply a matching item texture for a finished resource pack.

## Example

```javascript
// Register an item and configure it through the item builder.
StartupEvents.registry('item', event => {
	// Give the knife its own ID and use the Farmer's Delight knife type.
	event.create('kubejs:field_knife', 'farmersdelight:knife')
		.displayName('Field Knife')
		.tier('diamond')
})
```

## What it does

The field knife registered as a Farmer’s Delight knife with 1,561 durability.
