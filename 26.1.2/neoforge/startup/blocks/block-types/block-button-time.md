---
title: Set a button press duration
topic_id: core.startup.block-button-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-button-time.example
section: Startup scripts
related:
  - core.startup.block-plate-time
  - core.startup.block-type-button
  - core.startup.block-type-stairs
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).ticksToStayPressed(ticksToStayPressed)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_button_time'` | The registry name for the new entry. |
| `type` | `'button'` | Selects the builder type. |
| `ticksToStayPressed` | `40` | Number of ticks before the pressed button releases. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_button_time with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_button_time', 'button').ticksToStayPressed(40)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_button_time', 'button')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_button_time', 'button').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The registered button stores a press duration of 40 ticks.
