---
title: Start a hand swing
topic_id: core.server.entity-swing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-swing.example
section: Server scripts
related:
  - core.server.entity-health-limit
  - core.server.entity-alias-snap
  - core.server.entity-offhand-swing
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
| `swing` | `'main_hand'` | Hand to swing. |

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
	mob.swing('main_hand')
	console.info('entity-swing ' + mob.swinging)
})
```

## What it does

This example uses an unspawned chicken. The main-hand swing sets the entity’s swinging flag to `true`.

On a player, `swing()` selected the main hand. Explicit `main_hand` and `off_hand` selected the corresponding arm when the player was idle.
