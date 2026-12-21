---
title: "Register a harvest sickle"
topic_id: addon.kubejs-kaleidoscope.harvest-sickle
kind: guide
addon_id: kubejs-kaleidoscope
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-kaleidoscope.harvest-sickle.example1
---

Requires [KubeJS Kaleidoscope 1.1.0-mc1.20.1-forge](https://modrinth.com/mod/kubejs-kaleidoscope/version/jQEViu5y).

`kubejs/startup_scripts/kubejs-kaleidoscope_harvest-sickle.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'harvest_sickle'` | The registry name for the new entry. |
| `type` | `'kaleidoscope_cookery:sickle'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use harvest_sickle as the item ID and kaleidoscope_cookery:sickle as the builder type.
	event.create('harvest_sickle', 'kaleidoscope_cookery:sickle')
})
```

## What it does

The client recognized `kubejs:harvest_sickle` after startup. This check covers item registration.
