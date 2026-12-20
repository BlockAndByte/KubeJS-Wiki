---
title: "Register a compressed hammer"
topic_id: addon.kubejs-ex-deorum.double-hammer
kind: guide
addon_id: kubejs-ex-deorum
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-ex-deorum.double-hammer.example1
---

Requires [ExDeorumKJS 2001.1.0.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-ex-deorum/files/9796019).

`kubejs/startup_scripts/kubejs-ex-deorum_double-hammer.js`

## What it does

The client recognized `kubejs:double_hammer` after startup. This check covers item registration.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use double_hammer as the item ID and exdeorum:compressed_hammer as the builder type.
	event.create('double_hammer', 'exdeorum:compressed_hammer')
})
```
