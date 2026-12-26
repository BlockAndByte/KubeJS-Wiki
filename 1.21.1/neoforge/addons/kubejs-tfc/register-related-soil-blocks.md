---
title: "Register related soil blocks"
topic_id: addon.kubejs-tfc.register-related-soil-blocks
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.register-related-soil-blocks.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-tfc_register-related-soil-blocks.js`. Restart Minecraft.

## Syntax

`event.create(id, type).grass(id, callback).farmland(id, callback).mud(id, callback).rooted(id, callback).path(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `create.id` | `'kubejs:field_soil'` | Registry name for the new entry. |
| `type` | `'tfc:dirt'` | Selects the builder type. |
| `grass.id` | `'kubejs:field_grass'` | Identifies the entry. |
| `grass.callback` | `block => { … }` | Configures the grass-covered soil variant. |
| `farmland.id` | `'kubejs:field_farmland'` | Identifies the entry. |
| `farmland.callback` | `block => { … }` | Configures the tilled soil variant. |
| `mud.id` | `'kubejs:field_mud'` | Identifies the entry. |
| `mud.callback` | `block => { … }` | Configures the mud variant. |
| `rooted.id` | `'kubejs:field_rooted'` | Identifies the entry. |
| `rooted.callback` | `block => { … }` | Configures the rooted soil variant. |
| `path.id` | `'kubejs:field_path'` | Identifies the entry. |
| `path.callback` | `block => { … }` | Configures the path variant. |

`event.create(id, "tfc:dirt")` defines the main block. Each chained call accepts a related block ID and a callback. Omit the ID to use a suffix generated from the parent ID.

## Example

```javascript
// Register the main block and name the related blocks.
StartupEvents.registry('block', event => {
	// Supply the block ID and TerraFirmaCraft builder type.
	event.create('kubejs:field_soil', 'tfc:dirt')
		// Supply the grass ID and a callback that keeps its defaults.
		.grass('kubejs:field_grass', block => {})
		// Supply the farmland ID and a callback that keeps its defaults.
		.farmland('kubejs:field_farmland', block => {})
		// Supply the mud ID and a callback that keeps its defaults.
		.mud('kubejs:field_mud', block => {})
		// Supply the rooted ID and a callback that keeps its defaults.
		.rooted('kubejs:field_rooted', block => {})
		// Supply the path ID and a callback that keeps its defaults.
		.path('kubejs:field_path', block => {})
})
```

## What it does

The main block and all five related IDs appeared in the block registry. With callbacks alone the generated suffixes were `_grass`, `_farmland`, `_mud`, `_rooted`, `_path`. This verifies registration only.
