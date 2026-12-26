---
title: Skip fluid block registration
topic_id: core.startup.fluid-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.fluid-block.example
section: Startup scripts
related:
  - core.startup.fluid-decrease
  - core.startup.fluid-bucket
  - core.startup.tint-a-flowing-fluid
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).noBlock()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fluid_block'` | Registry name for the new entry. |

## Example

```javascript
// Target the fluid registry and use the callback to register entries.
StartupEvents.registry('fluid', event => {
	// Register kubejs:fluid_block with the settings below.
	event.create('kubejs:fluid_block').noBlock()
})
```

## What it does

The fluid’s default state maps to air when converted to a block state.
