---
title: "Register a sanity helmet"
topic_id: addon.kubejs-sanity.quiet-hood
kind: guide
addon_id: kubejs-sanity
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-sanity.quiet-hood.example1
---

Requires [KubeJS Sanity 1.2.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-sanity/files/7859038).

`kubejs/startup_scripts/kubejs-sanity_quiet-hood.js`

## What it does

The client recognized `kubejs:quiet_hood` after startup. This check covers item registration.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use quiet_hood as the item ID and sanity_helmet as the builder type.
	event.create('quiet_hood', 'sanity_helmet')
})
```
