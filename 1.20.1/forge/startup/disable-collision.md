---
title: "Register a block without collision"
topic_id: core.startup.disable-collision
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.disable-collision.example1
---

Save this in `kubejs/startup_scripts/disable-collision.js`. Restart the server.

## Syntax

`event.create(id).noCollision()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'ghost'` | Registry name for the new entry. |

`event.create(id).notSolid()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'nonsolid'` | Registry name for the new entry. |

`.noCollision()` removes collision. The example compares it with a block using only `.notSolid()`.

## Example

```javascript
// Use the block registry to create two comparison blocks.
StartupEvents.registry('block',event=>{
	// Remove collision from the ghost block.
	event.create('ghost').noCollision()
	// Disable occlusion on the comparison block.
	event.create('nonsolid').notSolid()
})
```

### Example with optional settings

Replace `event.create('ghost')` with the following expression. Keep the rest of the chain in place.

`event.create('ghost').hardness(2).resistance(6).soundType('wood').lightLevel(0.6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.
- `.soundType('wood')` Uses wood sounds.
- `.lightLevel(0.6)` Sets the light level to 0.6 on the builder’s fractional scale.

## What it does

The ghost block had an empty collision shape. The comparison block with only `notSolid()` retained full collision.
