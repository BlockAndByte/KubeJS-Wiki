---
title: Swing the off hand
topic_id: core.server.entity-offhand-swing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-offhand-swing.example
section: Server scripts
related:
  - core.server.entity-alias-snap
  - core.server.entity-swing
  - core.server.entity-alias-glow
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`mob.swing(swing)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `swing` | `'off_hand'` | Hand to swing. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Choose the overworld.
	const level = event.server.overworld()
	// Create the entity used by this example.
	// X, y, z.
	const mob = level.getBlock(0, 0, 0).createEntity('minecraft:chicken')
	mob.swing('off_hand')
	console.info('entity-offhand-swing ' + mob.swingingArm.name())
})
```

## What it does

This example uses an unspawned chicken. The swinging arm reports `OFF_HAND`.
