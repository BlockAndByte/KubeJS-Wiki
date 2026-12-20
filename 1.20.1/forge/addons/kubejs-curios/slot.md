---
title: "Define a Curios slot type"
topic_id: addon.kubejs-curios.slot
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.slot.example1
---

Requires [KubeJSCurios 2.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-curios/files/10380819).

`kubejs/server_scripts/kubejs-curios_slot.js`

## What it does

Registers `charm_pouch` with size 2. Assigning the slot to an entity is a separate step.

```javascript
// Add a slot type to the Curios registry.
ServerEvents.highPriorityData(event => {
	// Give the charm pouch two spaces.
	event.addCurioSlot('charm_pouch').size(2)
})
```
