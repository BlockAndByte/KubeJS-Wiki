---
title: "Check common settings in a fresh instance"
topic_id: core.server.common-config-defaults
kind: guide
folders:
  - server_scripts
examples:
  - core.server.common-config-defaults.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/common-config-defaults.js`

```javascript
// Check common settings in a fresh instance.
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

A fresh common.properties enabled reload announcements, asynchronous streams, JSON recipe matching and the startup error screen. Server-only mode, hiding server script errors and ignoring custom unique recipe IDs were off. The creative tab icon was minecraft:purple_dye.
