---
title: "Read the installed mod version"
topic_id: core.server.get-version
kind: guide
folders:
  - server_scripts
examples:
  - core.server.get-version.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/get-version.js`

```javascript
// Read the installed mod version.
ServerEvents.loaded(event => {
	const info = Platform.getInfo('kubejs')
	const id = 'audit_missing_mod'
	const absent = Platform.isLoaded(id)
	const unknown = Platform.getInfo(id)
	const changed = Platform.isLoaded(id)
	// Read the installed mod version.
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

On this installation, `Platform.getInfo('kubejs').version` and `Platform.getModVersion()` returned `2001.6.5-build.26`. The Minecraft version string was `1.20.1` and `Platform.getMinecraftVersion()` returned the number 2001. Calling `setName()` on a temporary mod entry changed its display name and custom name. Its version stayed the same.
