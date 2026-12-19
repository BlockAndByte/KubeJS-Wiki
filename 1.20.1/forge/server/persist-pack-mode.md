---
title: "Save and clear a pack mode"
topic_id: core.server.persist-pack-mode
kind: guide
folders:
  - server_scripts
examples:
  - core.server.persist-pack-mode.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/persist-pack-mode.js`

```javascript
// Save and clear a pack mode.
ServerEvents.loaded(event => {
	const C = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties')
	const c = C.get()
	console.info(
		'CORE1201 flags ' +
			[
				c.hideServerScriptErrors,
				c.serverOnly,
				c.announceReload,
				c.saveDevPropertiesInConfig,
				c.allowAsyncStreams,
				c.matchJsonRecipes,
				c.ignoreCustomUniqueRecipeIds,
				c.startupErrorGUI
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 defaults ' +
			[c.packMode === '', c.startupErrorReportUrl === '', c.creativeModeTabIcon].join(
				'/'
			) +
			' END'
	)
	c.setPackMode('orchard')
	C.reload()
	const saved = C.get().packMode
	C.get().setPackMode('')
	C.reload()
	console.info('CORE1201 persisted ' + [saved, C.get().packMode === ''].join('/') + ' END')
})
```

## What it does

The CommonProperties.setPackMode method saved orchard across a configuration reload. Passing an empty string cleared it. This check covered the stored setting.
