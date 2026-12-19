---
title: "Choose the maximum crop age"
topic_id: core.startup.register-crop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-crop.example1
---

Save this in `kubejs/startup_scripts/register-crop.js`. Restart the server.

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Give the ID and crop type, then select age, crop item and seed setting.
	event.create('trial_crop', 'crop').age(3).crop('minecraft:carrot').dropSeed(false)
})
```

## What it does

The crop had four possible ages, zero through three. The check read the registered age range only.
