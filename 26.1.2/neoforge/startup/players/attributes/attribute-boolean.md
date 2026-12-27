---
title: Create a boolean attribute
topic_id: core.startup.attribute-boolean
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-boolean.example
section: Startup scripts
related:
  - core.startup.attribute-category
  - core.startup.attribute-monster
  - core.startup.attribute-sync
  - core.startup.register-a-player-attribute
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).bool(defaultValue)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_boolean'` | Registry name for the new entry. |
| `defaultValue` | `true` | Starting value of the boolean attribute. |

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_boolean with the settings below.
	event.create('kubejs:attribute_boolean').bool(true)
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_boolean')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_boolean').range(1, 0, 4).syncable(true)`

- `.range(1, 0, 4)` Sets a default of 1 and a range from 0 to 4.
- `.syncable(true)` Sends the attribute value to the client.

## What it does

The boolean attribute starts at `true`, represented by the value 1.
