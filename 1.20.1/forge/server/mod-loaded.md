---
title: "Check whether a mod is loaded"
topic_id: core.server.mod-loaded
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mod-loaded.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/mod-loaded.js`

```javascript
// Check whether a mod is loaded.
ServerEvents.loaded(event => {
	const info = Platform.getInfo('kubejs')
	const id = 'audit_missing_mod'
	const absent = Platform.isLoaded(id)
	const unknown = Platform.getInfo(id)
	const changed = Platform.isLoaded(id)
	// Check whether a mod is loaded.
	Platform.setModName(id, 'Sample')
	const custom = unknown.customName
	Platform.getMods().remove(id)
	console.info(
		'CORE1201 loader ' +
			[
				Platform.getName(),
				Platform.isForge(),
				Platform.isFabric(),
				Platform.isDevelopmentEnvironment(),
				Platform.isClientEnvironment(),
				Platform.isGeneratingData()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 version ' +
			[
				Platform.getMinecraftVersion(),
				Platform.getMinecraftVersionString(),
				Platform.getMcVersion(),
				Platform.getModVersion()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 info ' +
			[
				Platform.getList().contains('minecraft'),
				Platform.isLoaded('kubejs'),
				info.id,
				info.name,
				info.version
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 unknown ' +
			[absent, changed, unknown.version, custom, Platform.isLoaded(id)].join('/') +
			' END'
	)
})
```

## What it does

Check `Platform.isLoaded('kubejs')` before requesting mod details. The installed KubeJS entry returned true and an unknown ID returned false.

## Issues

Calling `Platform.getInfo` on a missing ID created a placeholder with version `0.0.0`. A later `Platform.isLoaded` check then returned true for that absent mod.
