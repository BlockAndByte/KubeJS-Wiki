---
title: "Change fuel burn time"
topic_id: core.startup.burn-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.burn-time.example1
---

Save this in `kubejs/startup_scripts/burn-time.js`. Restart the server.

## Syntax

`item.burnTime` sets the fuel duration in ticks for the modified item.

## Example

```javascript
// Change an existing fuel at startup.
ItemEvents.modification(event => {
	// Choose coal and set its burn time in ticks.
	event.modify('minecraft:coal', item => item.burnTime = 900)
})
```

## What it does

Forge reported 900 ticks for smelting with coal. The vanilla base fuel map still held 1,600. Read the Forge burn time when checking the override.
