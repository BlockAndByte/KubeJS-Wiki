---
title: Register a player attribute
topic_id: core.startup.register-a-player-attribute
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-player-attribute.example
section: Startup scripts
related:
  - core.startup.attribute-boolean
  - core.startup.attribute-sync
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).attachToPlayers()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_attribute'` | Registry name for the new entry. |
| `defaultValue` | `3` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `10` | Upper bound of the range. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:audit_attribute with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:audit_attribute').range(3, 0, 10).attachToPlayers()
})
```

### Example with optional settings

Replace `event.create('kubejs:audit_attribute')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:audit_attribute').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

Attaches a ranged attribute to players. Its default value is 3 and its range is 0 to 10.
