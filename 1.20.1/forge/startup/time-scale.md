---
title: "Write a scaled recipe duration"
topic_id: core.startup.time-scale
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.time-scale.example1
---

Look for `time-scale` in the log.

Save this in `kubejs/startup_scripts/time-scale.js`. Restart the server.

## Syntax

`unit.write(context, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `context` | `null` | The example passes null for the serialization context. |
| `value` | `5` | Number of ticks to convert using this time scale. |

The scale is two ticks per unit. The second argument supplies the tick count to convert.

## Example

```javascript
// Write a scaled recipe duration.
StartupEvents.recipeSchemaRegistry(event => {
	// Access the recipe component factories.
	const c = event.components
	// Define a pair as two ticks.
	const unit = c.time({ name: 'pair', scale: 2 })
	console.info(
		'time-scale scale ' +
			[
				unit.scale(),
				// Write a scaled recipe duration.
				Number(unit.write(null, 5).asLong),
				// Write a scaled recipe duration.
				Number(unit.write(null, 6).asLong)
			].join('/')
	)
})
```

## What it does

The component `event.components.time({name: 'pair', scale: 2})` uses two ticks per unit. Writing five ticks returned 2 and writing six returned 3. The partial unit was dropped.
