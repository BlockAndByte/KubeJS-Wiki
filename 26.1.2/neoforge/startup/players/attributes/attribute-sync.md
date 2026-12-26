---
title: Enable attribute synchronization
topic_id: core.startup.attribute-sync
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-sync.example
section: Startup scripts
related:
  - core.startup.attribute-monster
  - core.startup.attribute-boolean
  - core.startup.register-a-player-attribute
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).syncable(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_sync'` | Registry name for the new entry. |
| `defaultValue` | `2` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `10` | Upper bound of the range. |
| `enabled` | `true` | When true, synchronizes the attribute with the client. |

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_sync with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_sync').range(2, 0, 10).syncable(true)
})
```

## What it does

Sets the attribute’s client synchronization flag to `true`.
