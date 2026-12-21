---
title: "Register a kitchen shovel"
topic_id: addon.kubejs-kaleidoscope.kitchen-spatula
kind: guide
addon_id: kubejs-kaleidoscope
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-kaleidoscope.kitchen-spatula.example1
---

Requires [KubeJS Kaleidoscope 1.1.0-mc1.20.1-forge](https://modrinth.com/mod/kubejs-kaleidoscope/version/jQEViu5y).

`kubejs/startup_scripts/kubejs-kaleidoscope_kitchen-spatula.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kitchen_spatula'` | The registry name for the new entry. |
| `type` | `'kaleidoscope_cookery:kitchen_shovel'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use kitchen_spatula as the item ID and kaleidoscope_cookery:kitchen_shovel as the builder type.
	event.create('kitchen_spatula', 'kaleidoscope_cookery:kitchen_shovel')
})
```

## What it does

The client recognized `kubejs:kitchen_spatula` after startup. This check covers item registration.
