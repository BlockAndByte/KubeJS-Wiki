---
title: "Register an aura cache"
topic_id: addon.kubejs-natures-aura.cache
kind: guide
addon_id: kubejs-natures-aura
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-natures-aura.cache.example1
---

Requires [KubeJS Nature’s Aura 1.0.2](https://modrinth.com/mod/kubejs-natures-aura/version/2lP5cCFP).

`kubejs/startup_scripts/kubejs-natures-aura_cache.js`

## What it does

Registers `kubejs:spare_cache` on the integrated server. Storage capacity was not measured.

```javascript
// Register a new aura cache item.
StartupEvents.registry('item', event => {
	// Use spare_cache for the ID and naturesaura:aura_cache for the builder.
	event.create('spare_cache', 'naturesaura:aura_cache')
})
```
