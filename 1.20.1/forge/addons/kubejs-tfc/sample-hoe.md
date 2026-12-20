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

## What it does

The client recognized `kubejs:sample_hoe` after startup. This check covers item registration.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sample_hoe as the item ID and tfc:hoe as the builder type.
	event.create('sample_hoe', 'tfc:hoe')
})
```
