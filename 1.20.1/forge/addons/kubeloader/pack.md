---
title: "Load a Harvest content pack"
topic_id: addon.kubeloader.pack
kind: guide
addon_id: kubeloader
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubeloader.pack.example1
---

Requires [KubeLoader 0.0.9-GE-2](https://modrinth.com/mod/kubeloader/version/c44XmXzN).

`kubejs/contentpacks/harvest/server_scripts/check.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

Run KubeLoader with KubePackages disabled. `ServerEvents.loaded(callback)` prints a message when the server loads the Harvest pack.

## Example

Save `{"id":"harvest","name":"harvest","version":"1.0.0"}` in `kubejs/contentpacks/harvest/contentpack.json`. Create common_scripts and server_scripts beside it.

```javascript
// Record when the server loads this package.
ServerEvents.loaded(event => {
	global.harvestLoaded = true
	console.info('harvest loaded')
})
```

## What it does

The log prints harvest loaded.

## Issues

> KubeLoader 0.0.9-GE-2 and KubePackages 1.0.0 both redirect the same script-loading method. Forge failed to start with both enabled. Use one loader at a time.
