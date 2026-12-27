---
title: Set an attribute range
topic_id: core.startup.attribute-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-range.example
section: Startup scripts
related:
  - core.server.entity-speed-base
  - core.startup.attribute-negative
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_range'` | Registry name for the new entry. |
| `defaultValue` | `3` | Starting value of the attribute. |
| `minimum` | `1` | Lower bound of the range. |
| `maximum` | `9` | Upper bound of the range. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_range with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_range').range(3, 1, 9)
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_range')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_range').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

Sets the default to 3, the minimum to 1 and the maximum to 9.
