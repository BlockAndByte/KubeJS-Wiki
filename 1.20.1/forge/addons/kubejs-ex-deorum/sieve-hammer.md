---
title: "Register an Ex Deorum hammer"
topic_id: addon.kubejs-ex-deorum.sieve-hammer
kind: guide
addon_id: kubejs-ex-deorum
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-ex-deorum.sieve-hammer.example1
---

Requires [ExDeorumKJS 2001.1.0.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-ex-deorum/files/9796019).

`kubejs/startup_scripts/kubejs-ex-deorum_sieve-hammer.js`

## What it does

The client recognized `kubejs:sieve_hammer` after startup. This check covers item registration.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use sieve_hammer as the item ID and exdeorum:hammer as the builder type.
	event.create('sieve_hammer', 'exdeorum:hammer')
})
```
