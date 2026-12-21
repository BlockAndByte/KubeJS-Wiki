---
title: "Register a machine speed augment"
topic_id: addon.kubejs-thermal-augments.speed
kind: guide
addon_id: kubejs-thermal-augments
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-thermal-augments.speed.example1
---

Requires [KubeJS Thermal Augments 1.20.1-1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-thermal-augments/files/6039588).

`kubejs/startup_scripts/kubejs-thermal-augments_speed.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'speed_part'` | The registry name for the new entry. |
| `type` | `'thermal:machine_speed_augment'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use speed_part as the item ID and thermal:machine_speed_augment as the builder type.
	event.create('speed_part', 'thermal:machine_speed_augment')
})
```

## What it does

The speed augment builder registers `kubejs:speed_part`. The check covers registration only.
