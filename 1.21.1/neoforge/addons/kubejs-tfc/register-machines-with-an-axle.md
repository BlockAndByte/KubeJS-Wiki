---
title: "Register machines with an axle"
topic_id: addon.kubejs-tfc.register-machines-with-an-axle
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-machines-with-an-axle.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-machines-with-an-axle.js`. Restart Minecraft.

## Syntax

`event.create(id, type).windmill(id, callback).waterWheel(id, callback).clutch(id, callback).gearBox(id, callback).bladedAxle(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:mill_axis'` | Registry name for the new entry. |
| `type` | `'tfc:axle'` | Selects the builder type. |
| `windmill.id` | `'kubejs:field_windmill'` | Identifies the entry. |
| `windmill.callback` | `block => { … }` | Configures the corresponding mechanical block during registration. |
| `waterWheel.id` | `'kubejs:field_waterwheel'` | Identifies the entry. |
| `waterWheel.callback` | `block => { … }` | Configures the corresponding mechanical block during registration. |
| `clutch.id` | `'kubejs:field_clutch'` | Identifies the entry. |
| `clutch.callback` | `block => { … }` | Configures the corresponding mechanical block during registration. |
| `gearBox.id` | `'kubejs:field_gearbox'` | Identifies the entry. |
| `gearBox.callback` | `block => { … }` | Configures the corresponding mechanical block during registration. |
| `bladedAxle.id` | `'kubejs:field_bladed'` | Identifies the entry. |
| `bladedAxle.callback` | `block => { … }` | Configures the corresponding mechanical block during registration. |

`event.create(id, "tfc:axle")` defines the main block. Each chained call accepts a related block ID and a callback. Omit the ID to use a suffix generated from the parent ID.

## Example

```javascript
// Register the main block and name the related blocks.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	event.create('kubejs:mill_axis', 'tfc:axle')
		// Supply the windmill ID and a callback that keeps its defaults.
		.windmill('kubejs:field_windmill', block => {})
		// Supply the waterwheel ID and a callback that keeps its defaults.
		.waterWheel('kubejs:field_waterwheel', block => {})
		// Supply the clutch ID and a callback that keeps its defaults.
		.clutch('kubejs:field_clutch', block => {})
		// Supply the gearbox ID and a callback that keeps its defaults.
		.gearBox('kubejs:field_gearbox', block => {})
		// Supply the bladed ID and a callback that keeps its defaults.
		.bladedAxle('kubejs:field_bladed', block => {})
})
```

## What it does

The main block and all five related IDs appeared in the block registry. With callbacks alone the generated suffixes were `_windmill`, `_waterwheel`, `_clutch`, `_gearbox`, `_bladed`. This verifies registration only.
