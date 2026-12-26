---
title: Measure squared entity distance
topic_id: core.server.entity-alias-distance-squared
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-distance-squared.example
section: Server scripts
related:
  - core.server.entity-alias-distance-to
  - core.server.entity-distance
  - core.server.entity-teleport-level
  - core.server.entity-teleport
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`mob.distanceToEntitySqr(cow)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `cow` | `cow` | Other entity whose position is used to measure the distance. |

Runs when the server finishes loading.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().createEntity('minecraft:chicken')
	// Create the entity used by this example.
	const cow = event.server.overworld().createEntity('minecraft:cow')
	// X, y, z.
	mob.setPos(0, 64, 0)
	// X, y, z.
	cow.setPos(3, 64, 4)
	console.info('entity-alias-distance-squared ' + mob.distanceToEntitySqr(cow))
})
```

## What it does

This example uses an unspawned chicken. The squared distance between the two entities is 25.
