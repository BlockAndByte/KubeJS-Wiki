---
title: "Check development logging defaults"
topic_id: core.server.dev-logging-defaults
kind: guide
folders:
  - server_scripts
examples:
  - core.server.dev-logging-defaults.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/dev-logging-defaults.js`

```javascript
// Check development logging defaults.
ServerEvents.loaded(event => {
	const D = Java.loadClass('dev.latvian.mods.kubejs.DevProperties')
	const d = D.get()
	console.info(
		'CORE1201 disabled ' +
			[
				d.debugInfo,
				d.dataPackOutput,
				d.logAddedRecipes,
				d.logRemovedRecipes,
				d.logModifiedRecipes,
				d.logSkippedRecipes,
				d.logSkippedTags,
				d.logGeneratedData,
				d.strictTags,
				d.alwaysCaptureErrors
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 enabled ' +
			[d.logErroringRecipes, d.logInvalidRecipeHandlers, d.logSkippedPlugins].join(
				'/'
			) +
			' END'
	)
	const C = Java.loadClass('dev.latvian.mods.kubejs.client.ClientProperties')
	console.info('CORE1201 blur ' + C.get().blurScaledPackIcon + ' END')
})
```

## What it does

On a fresh integrated instance, `DevProperties.get()` enabled `logErroringRecipes`, `logInvalidRecipeHandlers` and `logSkippedPlugins`. It disabled `logAddedRecipes`, `logRemovedRecipes`, `logModifiedRecipes`, `logSkippedRecipes`, `logSkippedTags` and `logGeneratedData`. The other disabled flags were `debugInfo`, `dataPackOutput`, `strictTags` and `alwaysCaptureErrors`. These are the observed defaults before local configuration changes. The log types on this build are `INIT`, `DEBUG`, `INFO`, `WARN` and `ERROR`.
