---
title: "Register a furnace fuel"
topic_id: core.startup.furnace-fuel
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.furnace-fuel.example1
---

Save this in `kubejs/startup_scripts/furnace-fuel.js`. Restart the server.

## Syntax

`.burnTime(ticks)` sets the custom item’s fuel duration.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Register a fire-resistant ember and request 400 ticks of burn time.
	event.create('ember').unstackable().fireResistant(true).burnTime(400)
})
```

## What it does

The furnace accepted the ember as fuel and rejected the charge item. Forge reported 400 ticks of smelting fuel for the ember and zero for an unconfigured item. The ember with `unstackable()` stacked to one and the control stacked to 64.
