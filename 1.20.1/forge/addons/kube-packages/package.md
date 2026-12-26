---
title: "Load an Orchard package"
topic_id: addon.kube-packages.package
kind: guide
addon_id: kube-packages
section: Addons
folders:
  - server_scripts
examples:
  - addon.kube-packages.package.example1
---

Requires [KubePackages 1.0.0](https://modrinth.com/mod/kube_packages/version/sGycx4ri).

`kube_packages/packages/orchard/server_scripts/check.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

`ServerEvents.loaded(callback)` sets a flag and prints a message when the server loads the package. Use the package directory above and disable KubeLoader before starting Forge.

## Example

Start in the Minecraft game folder. In `kube_packages/packages/orchard/kube_package.json`, save `{"id":"orchard","name":"orchard","version":"1.0.0"}`. Put the script at the path above.

```javascript
// Record when the server loads this package.
ServerEvents.loaded(event => {
	global.orchardLoaded = true
	console.info('orchard loaded')
})
```

## What it does

The log prints orchard loaded.

## Issues

> KubeLoader 0.0.9-GE-2 and KubePackages 1.0.0 both redirect the same script-loading method. Forge failed to start with both enabled. Use one loader at a time.
