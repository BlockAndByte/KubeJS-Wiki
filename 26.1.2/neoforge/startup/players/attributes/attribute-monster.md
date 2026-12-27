---
title: Attach an attribute to monsters
topic_id: core.startup.attribute-monster
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-monster.example
section: Startup scripts
related:
  - core.server.player-attribute
  - core.startup.attribute-category
  - core.startup.attribute-boolean
  - core.startup.attribute-sync
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).attachToMonsters()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_monster'` | Registry name for the new entry. |
| `defaultValue` | `1` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `4` | Upper bound of the range. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_monster with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_monster').range(1, 0, 4).attachToMonsters()
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_monster')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_monster').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

A zombie had the new attribute. A chicken and a cow did not.
