---
title: "Register a TerraFirmaCraft hoe"
topic_id: addon.kubejs-tfc.sample-hoe
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-tfc.sample-hoe.example1
---

Requires [KubeJS TFC 1.3.6](https://modrinth.com/mod/kubejs-tfc/version/8SZRYO65).

`kubejs/startup_scripts/kubejs-tfc_sample-hoe.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'sample_hoe'` | The registry name for the new entry. |
| `type` | `'tfc:hoe'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_hoe as the item ID and tfc:hoe as the builder type.
	event.create('sample_hoe', 'tfc:hoe')
})
```

## What it does

The client recognized `kubejs:sample_hoe` after startup. This check covers item registration.
