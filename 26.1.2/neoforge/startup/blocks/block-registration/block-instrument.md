---
title: Choose a note block instrument
topic_id: core.startup.block-instrument
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-instrument.example
section: Startup scripts
related:
  - core.startup.block-dynamic-map
  - core.startup.block-traits-join
  - core.startup.block-item
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).instrument(instrument)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_instrument'` | Registry name for the new entry. |
| `instrument` | `'bell'` | Instrument used by a note block above this block. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_instrument with the settings below.
	event.create('kubejs:block_instrument').instrument('bell')
})
```

## What it does

The default state reports `bell` for its note block instrument.
