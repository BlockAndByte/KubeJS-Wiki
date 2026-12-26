---
title: Record an event before an explosion
topic_id: core.server.before-explosion
kind: guide
folders:
  - server_scripts
examples:
  - core.server.before-explosion.example
section: Server scripts
related:
  - core.server.after-explosion
  - core.server.on-level-tick
  - core.server.on-level-load
  - core.server.guide-access-level-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`LevelEvents.beforeExplosion(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.beforeExplosion` fires. |

`event.level.server.persistentData.putBoolean(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'queue_loot_explosion_before'` | Name under which the value is stored. |
| `value` | `true` | Value stored under the specified key. |

`event.level.server.persistentData.putBoolean('queue_loot_explosion_before', true)` Key, value.

## Example

```javascript
// Handle LevelEvents.beforeExplosion with the callback below.
// Dimension, event handler.
LevelEvents.beforeExplosion('minecraft:overworld', event => {
	// Level using the values below.
	// Key, value.
	event.level.server.persistentData.putBoolean('queue_loot_explosion_before', true)
})
```

## What it does

Sets a persistent server flag when the before-explosion event runs in the Overworld. The flag stays true until changed.
