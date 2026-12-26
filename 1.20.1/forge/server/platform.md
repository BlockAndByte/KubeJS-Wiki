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

`kubejs/server_scripts/platform.js`

## Syntax

`Platform.getName()`

Identifies the loader. Check the environment flags separately.

## Example

```javascript
// Check the loader and environment.
ServerEvents.loaded(event => {
	// Read KubeJS metadata.
	const info = Platform.getInfo('kubejs')
	// Select a missing mod ID.
	const id = 'audit_missing_mod'
	// Check before lookup.
	const absent = Platform.isLoaded(id)
	// Request metadata for the missing ID.
	const unknown = Platform.getInfo(id)
	// Check again after lookup.
	const changed = Platform.isLoaded(id)
	// Check the loader and environment.
	Platform.setModName(id, 'Sample')
	// Read the custom display name.
	const custom = unknown.customName
	Platform.getMods().remove(id)
	console.info(
		'loader ' +
			[
				Platform.getName(),
				Platform.isForge(),
				Platform.isFabric(),
				Platform.isDevelopmentEnvironment(),
				Platform.isClientEnvironment(),
				Platform.isGeneratingData()
			].join('/')
	)
	console.info(
		'version ' +
			[
				Platform.getMinecraftVersion(),
				Platform.getMinecraftVersionString(),
				Platform.getMcVersion(),
				Platform.getModVersion()
			].join('/')
	)
	console.info(
		'info ' +
			[
				Platform.getList().contains('minecraft'),
				Platform.isLoaded('kubejs'),
				info.id,
				info.name,
				info.version
			].join('/')
	)
	console.info(
		'unknown ' +
			[absent, changed, unknown.version, custom, Platform.isLoaded(id)].join('/')
	)
})
```

## What it does

On the dedicated server, `Platform.getName()` returned forge and `Platform.isForge()` returned true. The Fabric, client environment, development environment and data generation checks all returned false.
