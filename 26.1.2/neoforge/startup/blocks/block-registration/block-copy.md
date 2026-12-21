---
title: Copy ice friction
topic_id: core.startup.block-copy
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-copy.example
section: Startup scripts
related:
  - core.startup.block-traits-join
  - core.startup.block-item
  - core.startup.block-box
  - core.startup.block-box-units
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.copyPropertiesFrom('minecraft:ice')`.

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_copy with the settings below.
	event.create('kubejs:block_copy').copyPropertiesFrom('minecraft:ice')
})
```

## What it does

The block inherits ice friction, approximately 0.98. A plain block measured 0.6. Check other properties separately because builder defaults can override individual values.
