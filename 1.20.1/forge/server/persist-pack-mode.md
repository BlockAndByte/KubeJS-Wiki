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

`kubejs/server_scripts/persist-pack-mode.js`

Use a separate game directory. This writes the pack mode to disk and resets it to an empty string, even if a different mode was configured.

## Syntax

`c.setPackMode(mode)` saves the new mode. Read `C.get().packMode` again after `C.reload()`.

## Example

```javascript
// Save and clear a pack mode.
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

The CommonProperties.setPackMode method saved orchard across a configuration reload. Passing an empty string cleared it. This check covered the stored setting.
