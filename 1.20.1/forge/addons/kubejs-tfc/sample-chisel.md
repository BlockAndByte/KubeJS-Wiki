---
title: "Register a TerraFirmaCraft chisel"
topic_id: addon.kubejs-tfc.sample-chisel
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.sample-chisel.example1
---

Requires [KubeJS TFC 1.3.6](https://modrinth.com/mod/kubejs-tfc/version/8SZRYO65).

`kubejs/startup_scripts/kubejs-tfc_sample-chisel.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_chisel'` | The registry name for the new entry. |
| `type` | `'tfc:chisel'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_chisel as the item ID and tfc:chisel as the builder type.
	event.create('sample_chisel', 'tfc:chisel')
})
```

## What it does

The client recognized `kubejs:sample_chisel` after startup. This check covers item registration.
