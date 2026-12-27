---
title: "Use translucent block defaults"
topic_id: core.startup.translucent-block
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.translucent-block.example1
---

Save this in `kubejs/startup_scripts/translucent-block.js`. Restart the server.

## Syntax

`event.create(id).defaultTranslucent()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'crystal'` | Registry name for the new entry. |

## Example

```javascript
// Select the block registry and provide the callback.
StartupEvents.registry('block', event => {
	// Register the crystal with translucent defaults.
	event.create('crystal').defaultTranslucent()
})
```

### Example with optional settings

Replace `event.create('crystal')` with the following expression. Keep the rest of the chain in place.

`event.create('crystal').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The crystal did not suffocate, block sight or conduct redstone. Its surface also rejected zombie spawning. These checks cover block behavior only.
