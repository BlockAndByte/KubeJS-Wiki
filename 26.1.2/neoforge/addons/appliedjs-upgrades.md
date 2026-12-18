---
title: Adjust AE2 upgrade slots
topic_id: addon.appliedjs.appliedjs-upgrades
kind: guide
addon_id: appliedjs
folders:
  - startup_scripts
examples:
  - addon.appliedjs.appliedjs-upgrades.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use a stick as a test target for the AE2 upgrade API. Restart Minecraft after saving this startup script.

```javascript
// Configure the machine inventory that AE2 builds for this test target.
AE2Events.upgrades(event => {
	// Add two slots and then one more to the base size.
	event.addSlotSize('minecraft:stick', 2)
	event.addSlotSize('minecraft:stick', 1)
	// Limit speed cards to two.
	event.setMaxInstalledCount('ae2:speed_card', 'minecraft:stick', 2)
})
```

## What it does

AE2 built a five-slot inventory from a base size of two. Its speed card limit was two. The apple control kept two slots and a limit of zero. A stick still has no machine screen.
