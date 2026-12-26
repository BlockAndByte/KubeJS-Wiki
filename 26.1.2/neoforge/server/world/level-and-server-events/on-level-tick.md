---
title: Run a script on a level tick
topic_id: core.server.on-level-tick
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-level-tick.example
section: Server scripts
related:
  - core.server.after-explosion
  - core.server.before-explosion
  - core.server.on-level-load
  - core.server.on-level-save
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`LevelEvents.tick(dimension, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `dimension` | `'minecraft:overworld'` | Only handle this dimension. |
| `callback` | `event => { … }` | Runs when `LevelEvents.tick` fires. |

`event.level.server.persistentData.putBoolean(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'audit_overworld_tick'` | Name under which the value is stored. |
| `value` | `true` | Value stored under the specified key. |

`event.level.server.persistentData.putBoolean('audit_overworld_tick', true)` Key, value.

## Example

```javascript
// Run this handler on each matching game tick.
// Dimension, event handler.
LevelEvents.tick('minecraft:overworld', event => {
	// Level using the values below.
	// Key, value.
	event.level.server.persistentData.putBoolean('audit_overworld_tick', true)
})
```

## What it does

Writes a server persistent-data marker when the Overworld ticks.
