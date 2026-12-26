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

`event.create(id).slipperiness(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_friction'` | Registry name for the new entry. |
| `value` | `0.93` | Controls how easily entities slide across the block. |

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
