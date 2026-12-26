---
title: Run a script when a level loads
topic_id: core.server.on-level-load
kind: guide
folders:
  - server_scripts
examples:
  - core.server.on-level-load.example
section: Server scripts
related:
  - core.server.before-explosion
  - core.server.on-level-tick
  - core.server.on-level-save
  - core.server.on-level-unload
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`LevelEvents.loaded(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:overworld'` | Dimension whose events should reach this listener. |
| `callback` | `event => { … }` | Runs when `LevelEvents.loaded` fires. |

`event.level.server.persistentData.putBoolean(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'audit_overworld_loaded'` | Name under which the value is stored. |
| `value` | `true` | Value stored under the specified key. |

`event.level.server.persistentData.putBoolean('audit_overworld_loaded', true)` Key, value.

## Example

```javascript
// Run this example after the server loads.
// Dimension, event handler.
LevelEvents.loaded('minecraft:overworld', event => {
	// Level using the values below.
	// Key, value.
	event.level.server.persistentData.putBoolean('audit_overworld_loaded', true)
})
```

## What it does

Writes a server persistent-data marker when the Overworld loads.
