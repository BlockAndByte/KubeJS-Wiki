---
title: "Control which item can replace a block"
topic_id: core.startup.replaceable
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.replaceable.example1
---

Save this in `kubejs/startup_scripts/replaceable.js`. Restart the server.

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).canBeReplaced(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'pad'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Decides whether a new placement may replace the block. |

`.canBeReplaced(callback)` returns the decision for the held item. This example permits stone.

## Example

```javascript
// Select the block registry and supply the callback.
StartupEvents.registry('block', event => {
	// Register a pad that only permits stone to replace it.
	event.create('pad').canBeReplaced(ctx => ctx.item.id === 'minecraft:stone')
})
```

### Example with optional settings

Replace `event.create('pad')` with the following expression. Keep the rest of the chain in place.

`event.create('pad').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

Placing stone on the pad replaced it. Placing oak planks on the pad left it in place and put the planks above it.
