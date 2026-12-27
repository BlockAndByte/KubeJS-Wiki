---
title: "Register an effect category"
topic_id: core.startup.mob-effect
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.mob-effect.example1
---

Save this in `kubejs/startup_scripts/mob-effect.js`. Restart the server.

## Syntax

`event.create(id).beneficial().color(color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'test_boost'` | Registry name for the new entry. |
| `color` | `0xFF0000` | Colour used for rendering. |

## Example

```javascript
// Select the effect registry and supply a builder callback.
StartupEvents.registry('mob_effect', event => {
	// Create a red beneficial effect.
	event.create('test_boost').beneficial().color(0xFF0000)
	// Create a harmful effect.
	event.create('test_drain').harmful()
})
```

## What it does

The first effect was beneficial with red as its color. The second was harmful.

## Related tasks

- [Run an effect each tick](effect-tick.md)
- [Modify an attribute](effect-attribute.md)
