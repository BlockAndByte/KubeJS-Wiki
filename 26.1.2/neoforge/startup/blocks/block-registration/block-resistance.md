---
title: Set blast resistance
topic_id: core.startup.block-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-resistance.example
section: Startup scripts
related:
  - core.startup.block-friction
  - core.startup.block-hardness
  - core.startup.block-speed
  - core.startup.block-map
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).resistance(resistance)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_resistance'` | Registry name for the new entry. |
| `resistance` | `12` | Resistance to explosion damage. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_resistance with the settings below.
	event.create('kubejs:block_resistance').resistance(12)
})
```

## What it does

The registered block reports a blast resistance of 12.
