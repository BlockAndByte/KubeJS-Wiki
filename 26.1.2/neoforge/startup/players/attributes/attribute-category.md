---
title: Attach an attribute by category
topic_id: core.startup.attribute-category
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-category.example
section: Startup scripts
related:
  - core.server.player-attribute
  - core.startup.attribute-monster
  - core.startup.attribute-boolean
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).range(defaultValue, minimum, maximum).attachToCategory(attachToCategory)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:attribute_category'` | Registry name for the new entry. |
| `defaultValue` | `1` | Starting value of the attribute. |
| `minimum` | `0` | Lower bound of the range. |
| `maximum` | `4` | Upper bound of the range. |
| `attachToCategory` | `'creature'` | Category that groups this attribute with related attributes. |

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_category with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_category').range(1, 0, 4).attachToCategory('creature')
})
```

### Example with optional settings

Replace `event.create('kubejs:attribute_category')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:attribute_category').syncable(true)`

- `.syncable(true)` Sends the attribute value to the client.

## What it does

The creature category included a chicken and a cow. A zombie did not receive the attribute.
