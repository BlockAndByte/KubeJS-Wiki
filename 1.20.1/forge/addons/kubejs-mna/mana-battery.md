---
title: "Register a mana battery item"
topic_id: addon.kubejs-mna.mana-battery
kind: guide
addon_id: kubejs-mna
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-mna.mana-battery.example1
---

Requires [KubeJS MNA 0.1.7-hotfix.3](https://www.curseforge.com/minecraft/mc-mods/kubejs-mna/files/8001153).

`kubejs/startup_scripts/kubejs-mna_mana-battery.js`

## What it does

With Mana and Artifice and ProbeJS 6.0.0 installed, the item registry returned `kubejs:mana_store`. This check covers registration only. Both the test and the control logged a missing pylon model and a Forge event export error. Neither charging nor capacity was checked.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use mana_store as the item ID and mana_battery_item as the builder type.
	event.create('mana_store', 'mana_battery_item')
})
```
