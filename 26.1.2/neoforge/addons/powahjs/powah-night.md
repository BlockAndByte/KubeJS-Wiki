---
title: Generate solar energy at night
topic_id: addon.powahjs.powah-night
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-night.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

This example overrides the usual daylight check for basic panels. It changes the output to 40 FE per generating tick.

```javascript
// Give basic panels a fixed output, including at night.
PowahEvents.solarGeneration(event => {
	// Leave every other tier unchanged.
	if (event.tierName !== 'basic') return

	// Allow generation even when the normal daylight check fails.
	event.canGenerate = true
	event.generation = 40
})
```

## What it does

The basic panel stored 120 FE in three ticks while the world was dark enough to stop normal generation. The starter panel retained its original generation setting.
