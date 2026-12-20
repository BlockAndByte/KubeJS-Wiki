---
title: "Register a wire cutter"
topic_id: addon.kubejs-diesel-generators.cutter
kind: guide
addon_id: kubejs-diesel-generators
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-diesel-generators.cutter.example1
---

Requires [KubeJS Diesel Generators 1.20.1-1.2.8](https://modrinth.com/mod/kubejs-diesel-generators/version/PXnsHEdn).

`kubejs/startup_scripts/kubejs-diesel-generators_cutter.js`

## What it does

The client recognized `kubejs:shop_cutter`.

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use shop_cutter as the item ID and cdg:wire_cutter as the builder type.
	event.create('shop_cutter', 'cdg:wire_cutter')
})
```
