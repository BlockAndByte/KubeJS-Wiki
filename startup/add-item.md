---
layout: wiki
title: "Add an item"
section: Startup scripts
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
