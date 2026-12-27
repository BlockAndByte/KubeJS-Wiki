---
title: Set positive attribute sentiment
topic_id: core.startup.attribute-positive
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-positive.example
section: Startup scripts
related:
  - core.startup.attribute-negative
  - core.startup.attribute-neutral
  - core.startup.attribute-reference
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).sentiment(sentiment)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_positive'` | Registry name for the new entry. |
| `defaultValue` | `1` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `4` | Upper bound of the range. |
| `sentiment` | `'positive'` | Determines how an increase or decrease in the attribute is presented. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_positive with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_positive').range(1, 0, 4).sentiment('positive')
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_positive')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_positive').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

The positive change style is blue and the negative change style is red.
