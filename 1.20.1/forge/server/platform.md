---
title: "Check the loader and environment"
topic_id: core.server.platform
kind: guide
folders:
  - server_scripts
examples:
  - core.server.platform.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/platform.js`

```javascript
// Check the loader and environment.
ServerEvents.loaded(event => {
	const info = Platform.getInfo('kubejs')
	const id = 'audit_missing_mod'
	const absent = Platform.isLoaded(id)
	const unknown = Platform.getInfo(id)
	const changed = Platform.isLoaded(id)
	// Check the loader and environment.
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

On the dedicated server, `Platform.getName()` returned forge and `Platform.isForge()` returned true. The Fabric, client environment, development environment and data generation checks all returned false.
