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

## What it does

Save `{"id":"harvest","name":"harvest","version":"1.0.0"}` in `kubejs/contentpacks/harvest/contentpack.json`. Create common_scripts and server_scripts beside it. The log prints harvest loaded.

## Issues

KubeLoader 0.0.9-GE-2 and KubePackages 1.0.0 both redirect the same script-loading method. Forge failed to start with both enabled. Use one loader at a time.

```javascript
// Record when the server loads this package.
ServerEvents.loaded(event => {
	global.harvestLoaded = true
	console.info('harvest loaded')
})
```
