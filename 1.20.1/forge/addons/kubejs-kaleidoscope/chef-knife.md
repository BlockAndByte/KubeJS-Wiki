---
title: "Register a kitchen knife"
topic_id: addon.kubejs-kaleidoscope.chef-knife
kind: guide
addon_id: kubejs-kaleidoscope
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-kaleidoscope.chef-knife.example1
---

Requires [KubeJS Kaleidoscope 1.1.0-mc1.20.1-forge](https://modrinth.com/mod/kubejs-kaleidoscope/version/jQEViu5y).

`kubejs/startup_scripts/kubejs-kaleidoscope_chef-knife.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'chef_knife'` | The registry name for the new entry. |
| `type` | `'kaleidoscope_cookery:knife'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use chef_knife as the item ID and kaleidoscope_cookery:knife as the builder type.
	event.create('chef_knife', 'kaleidoscope_cookery:knife')
})
```

## What it does

The client recognized `kubejs:chef_knife` after startup. This check covers item registration.
