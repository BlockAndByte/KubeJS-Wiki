---
title: "Register an animatable hoe"
topic_id: addon.geckojs.hoe
kind: guide
addon_id: geckojs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.geckojs.hoe.example1
---

Requires [GeckoJS 2001forge-1.5.0](https://modrinth.com/mod/geckojs/version/xiAPrqOU).

`kubejs/startup_scripts/geckojs_hoe.js`

## What it does

The integrated client recognizes `kubejs:animated_hoe`. This check covers the item ID only.

```javascript
// Register a new item at startup.
StartupEvents.registry('item', event => {
	// Use animated_hoe as the item ID and anim_hoe as its builder type.
	event.create('animated_hoe', 'anim_hoe')
})
```
