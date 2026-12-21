---
title: Set block friction
topic_id: core.startup.block-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-friction.example
section: Startup scripts
related:
  - core.startup.block-resistance
  - core.startup.block-hardness
  - core.startup.block-falling-color
  - core.startup.block-speed
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.slipperiness(0.93)`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_friction with the settings below.
	event.create('kubejs:block_friction').slipperiness(0.93)
})
```

## What it does

Sets the block’s friction to approximately 0.93. The default block measured 0.6.
