---
title: "Write a scaled recipe duration"
topic_id: core.startup.time-scale
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.time-scale.example1
---

Look for `CORE1201 time-scale` in the log.

Save this in `kubejs/startup_scripts/time-scale.js`. Restart the server.

```javascript
// Write a scaled recipe duration.
StartupEvents.recipeSchemaRegistry(event => {
	const c = event.components
	const unit = c.time({ name: 'pair', scale: 2 })
	console.info(
		'CORE1201 time-scale scale ' +
			[
				unit.scale(),
				// Write a scaled recipe duration.
				Number(unit.write(null, 5).asLong),
				// Write a scaled recipe duration.
				Number(unit.write(null, 6).asLong)
			].join('/') +
			' END'
	)
})
```

## What it does

The component `event.components.time({name: 'pair', scale: 2})` uses two ticks per unit. Writing five ticks returned 2 and writing six returned 3. The partial unit was dropped.
