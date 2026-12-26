---
title: "Deal damage to an entity"
topic_id: core.server.damage-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.damage-entity.example1
---

Save this in `kubejs/server_scripts/damage-entity.js`. Start the server.

## Syntax

`event.entity.attack(amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `amount` | `4` | Incoming damage before the target processes the hit. |

Apply four health points of damage to each newly spawned creeper.

## Example

```javascript
// Apply four points of damage when a creeper spawns.
EntityEvents.spawned('minecraft:creeper', event => {
	event.entity.attack(4)
})
```

## What it does

The creeper went from 20 health to 16. A zombie kept its 20 health points. Four points equal two hearts.
