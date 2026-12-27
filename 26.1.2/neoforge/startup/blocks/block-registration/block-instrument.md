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

### Example with optional settings

Replace `event.create('kubejs:block_instrument')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_instrument').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The default state reports `bell` for its note block instrument.
