---
title: "Choose a pressure plate sound"
topic_id: core.startup.plate-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.plate-sound.example1
---

Save this in `kubejs/startup_scripts/plate-sound.js`. Restart the server.

## Syntax

`event.create(id, type).behaviour(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'test_plate'` | Registry name for the new entry. |
| `type` | `'pressure_plate'` | Selects the builder type. |
| `name` | `'stone'` | Name used to identify the entry. |

`.behaviour(name)` selects pressure plate behavior. The typed comparison used `BlockSetType.STONE`.

## Example

```javascript
// Register blocks in the block registry.
StartupEvents.registry('block',event=>{
	// Pass the block ID and pressure plate type, then select stone behavior.
	event.create('test_plate','pressure_plate').behaviour('stone')
})
```

### Example with optional settings

Replace `event.create('test_plate','pressure_plate')` with the following expression. Keep the rest of the chain in place.

`event.create('test_plate','pressure_plate').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Both the string and typed selections produced the stone pressure plate activation sound when a cow stepped on the plate.
