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

`kubejs/server_scripts/mod-loaded.js`

## Syntax

`Platform.isLoaded(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `id` | Mod ID to check against the loaded mod list. |

`Platform.isLoaded(id)` checks installation. Perform this check before creating a metadata entry for an unknown ID.

## Example

```javascript
// Check whether a mod is loaded.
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
	// Check whether a mod is loaded.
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

Check `Platform.isLoaded('kubejs')` before requesting mod details. The installed KubeJS entry returned true and an unknown ID returned false.

## Issues

> Calling `Platform.getInfo` on a missing ID created a placeholder with version `0.0.0`. A later `Platform.isLoaded` check then returned true for that absent mod.
