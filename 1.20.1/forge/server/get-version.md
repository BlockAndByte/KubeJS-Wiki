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

`kubejs/server_scripts/get-version.js`

## Syntax

`Platform.getInfo(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs'` | Identifies the entry. |

`Platform.getInfo(id).version` reads one mod’s version. Check the ID before requesting metadata.

## Example

```javascript
// Read the installed mod version.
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
	// Read the installed mod version.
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

On this installation, `Platform.getInfo('kubejs').version` and `Platform.getModVersion()` returned `2001.6.5-build.26`. The Minecraft version string was `1.20.1` and `Platform.getMinecraftVersion()` returned the number 2001. Calling `setName()` on a temporary mod entry changed its display name and custom name. Its version stayed the same.

## Related tasks

- [Change a display name](../startup/custom-mod-name.md)
