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

`kubejs/server_scripts/dev-logging-defaults.js`

## Syntax

`D.get()` reads the current developer configuration. Customized instances may differ from the defaults below.

## Example

```javascript
// Check development logging defaults.
ServerEvents.loaded(event => {
	// Access developer settings.
	const D = Java.loadClass('dev.latvian.mods.kubejs.DevProperties')
	// Read the current configuration.
	const d = D.get()
	console.info(
		'disabled ' +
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
			].join('/')
	)
	console.info(
		'enabled ' +
			[d.logErroringRecipes, d.logInvalidRecipeHandlers, d.logSkippedPlugins].join(
				'/'
			)
	)
	// Load client settings for comparison.
	const C = Java.loadClass('dev.latvian.mods.kubejs.client.ClientProperties')
	console.info('blur ' + C.get().blurScaledPackIcon)
})
```

## What it does

On a fresh integrated instance, `DevProperties.get()` enabled `logErroringRecipes`, `logInvalidRecipeHandlers` and `logSkippedPlugins`. It disabled `logAddedRecipes`, `logRemovedRecipes`, `logModifiedRecipes`, `logSkippedRecipes`, `logSkippedTags` and `logGeneratedData`. The other disabled flags were `debugInfo`, `dataPackOutput`, `strictTags` and `alwaysCaptureErrors`. These are the observed defaults before local configuration changes. The log types on this build are `INIT`, `DEBUG`, `INFO`, `WARN` and `ERROR`.
