---
title: Set neutral attribute sentiment
topic_id: core.startup.attribute-neutral
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-neutral.example
section: Startup scripts
related:
  - core.server.entity-speed-base
  - core.startup.attribute-negative
  - core.startup.attribute-positive
  - core.startup.attribute-reference
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).neutralSentiment()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_neutral'` | Registry name for the new entry. |
| `defaultValue` | `1` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `4` | Upper bound of the range. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_neutral with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_neutral').range(1, 0, 4).neutralSentiment()
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_neutral')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_neutral').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

The attribute returns gray for both positive and negative changes.
