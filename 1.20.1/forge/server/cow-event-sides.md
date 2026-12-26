---
title: "Follow a cow on the client and server"
topic_id: core.server.cow-event-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cow-event-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/cow-event-sides.js`

## Syntax

`EntityEvents.spawned(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.spawned` fires. |

The example reads `event.entity` from the callback parameter.

## Example

```javascript
// Follow a cow on the client and server.
let cow = null,
	spawn = 0,
	feed = 0,
	hits = 0,
	deaths = 0,
	drops = 0
// The first argument selects the entity type. The function handles matching events.
EntityEvents.spawned('minecraft:cow', event => {
	cow = event.entity
	spawn++
})
```

## What it does

The same cow triggered `EntityEvents.spawned`, `hurt` and `death` on both sides. After one point of damage each side saw nine health points. A later lethal hit triggered one death on each side. Only the server received `EntityEvents.drops`.
