---
title: "Register a Thermal augment"
topic_id: addon.kubejs-thermal.augment
kind: guide
addon_id: kubejs-thermal
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-thermal.augment.example1
---

Requires [KubeJS Thermal 2001.1.10-build.5](https://modrinth.com/mod/kubejs-thermal/version/rCUiMkUM).

`kubejs/startup_scripts/kubejs-thermal_augment.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'spare_part'` | The registry name for the new entry. |
| `type` | `'thermal_augment'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use spare_part as the item ID and thermal_augment as the builder type.
	event.create('spare_part', 'thermal_augment')
})
```

## What it does

The item registry contains `kubejs:spare_part`. Registering the item alone does not establish a machine effect.
