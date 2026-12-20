---
title: "Register ranged weapons"
topic_id: addon.rangedjs.bows
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.rangedjs.bows.example1
---

Requires [RangedJS 1.2.5](https://modrinth.com/mod/rangedjs/version/F9FuRulY).

`kubejs/startup_scripts/rangedjs_bows.js`

## What it does

The oak bow has 240 points of durability and the oak crossbow has 320. The script registers items without adding crafting recipes or textures.

```javascript
// Register two ranged weapons.
StartupEvents.registry('item', event => {
	// Give the new bow its item ID and bow builder.
	event.create('example:oak_bow', 'bow').maxDamage(240)
	// Give the new crossbow its item ID and crossbow builder.
	event.create('example:oak_crossbow', 'crossbow').maxDamage(320)
})
```
