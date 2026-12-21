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

`kubejs/server_scripts/common-config-defaults.js`

Use a separate game directory. This writes the pack mode to disk and resets it to an empty string, even if a different mode was configured.

## Syntax

`C.get()` reads the current common configuration. The listed defaults assume a fresh file.

## Example

```javascript
// Check common settings in a fresh instance.
ServerEvents.loaded(event => {
	// Load common configuration access.
	const C = Java.loadClass('dev.latvian.mods.kubejs.CommonProperties')
	// Read the current settings.
	const c = C.get()
	console.info(
		'flags ' +
			[
				c.hideServerScriptErrors,
				c.serverOnly,
				c.announceReload,
				c.saveDevPropertiesInConfig,
				c.allowAsyncStreams,
				c.matchJsonRecipes,
				c.ignoreCustomUniqueRecipeIds,
				c.startupErrorGUI
			].join('/')
	)
	console.info(
		'defaults ' +
			[c.packMode === '', c.startupErrorReportUrl === '', c.creativeModeTabIcon].join(
				'/'
			)
	)
	c.setPackMode('orchard')
	C.reload()
	// Read the mode after reloading.
	const saved = C.get().packMode
	C.get().setPackMode('')
	C.reload()
	console.info('persisted ' + [saved, C.get().packMode === ''].join('/'))
})
```

## What it does

A fresh common.properties enabled reload announcements, asynchronous streams, JSON recipe matching and the startup error screen. Server-only mode, hiding server script errors and ignoring custom unique recipe IDs were off. The creative tab icon was minecraft:purple_dye.
