---
title: Measure a distance between entities
topic_id: core.server.entity-alias-distance-to
kind: guide
folders:
  - server_scripts
examples:
  - core.server.entity-alias-distance-to.example
section: Server scripts
related:
  - core.server.entity-types
  - core.server.entity-team
  - core.server.entity-distance
  - core.server.entity-alias-distance-squared
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`mob.distanceToEntity(cow)`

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
	console.info('entity-alias-distance-to ' + mob.distanceToEntity(cow))
})
```

## What it does

This example uses an unspawned chicken. The two entities are five blocks apart.
