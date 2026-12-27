---
title: Set falling block dust color
topic_id: core.startup.block-falling-color
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-falling-color.example
section: Startup scripts
related:
  - core.startup.block-friction
  - core.startup.block-hardness
  - core.startup.block-tag
  - core.startup.block-tagblock
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id, type).dustColor(dustColor)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:block_falling_color'` | The registry name for the new entry. |
| `type` | `'falling'` | Selects the builder type. |
| `dustColor` | `0x123456` | Colour of the particles released as the block falls. |

## Example

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_falling_color with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_falling_color', 'falling').dustColor(0x123456)
})
```

### Example with optional settings

Replace `event.create('kubejs:block_falling_color', 'falling')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:block_falling_color', 'falling').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The dust color query returns `-15584170`, the signed integer for opaque `#123456`.
