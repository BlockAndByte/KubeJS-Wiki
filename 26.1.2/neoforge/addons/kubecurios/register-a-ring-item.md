---
title: Register a ring item
topic_id: addon.kubecurios.register-a-ring-item
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.overview.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:audit_ring with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_ring', 'kubecurios:curio').slot('ring')
})
```

## What it does

Registers a scripted Curios item with a ring slot declaration. The registered class was checked on a headless server.

Next, [assign the ring slot to players](assign-and-validate-the-ring-slot.md).
