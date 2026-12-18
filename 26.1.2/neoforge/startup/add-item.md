---
title: Add an item
topic_id: core.startup.add-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-item.example
section: Startup scripts
related:
  - core.startup.item-effect
  - core.startup.item-tooltip
  - core.startup.item-immune
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

`StartupEvents.registry('item', …)` supplies a registration event. Call `event.create` with a namespaced ID in a startup script.

```javascript
// Register the content below during startup.
StartupEvents.registry('item', event => {
	// Register example:token with the settings below.
	event.create('example:token')
})
```

## What it does

Registers one new item, `example:token`, at startup.
