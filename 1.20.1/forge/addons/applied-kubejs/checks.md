---
title: "Check AE2 and KubeJS availability"
topic_id: addon.applied-kubejs.checks
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.checks.example1
---

Requires [Applied KubeJS v1.0.0](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz).

`kubejs/server_scripts/applied-kubejs_checks.js`

## Syntax

`AE2Compat.isAe2Loaded()`

`AE2Compat.isKubeJsLoaded()`

Use `AE2Compat.isAe2Loaded()` and `AE2Compat.isKubeJsLoaded()` when the server loads to check both mods.

## Example

```javascript
// Check the two dependencies once the server is ready.
ServerEvents.loaded(event => {
	console.info('AE2 loaded ' + AE2Compat.isAe2Loaded())
	console.info('KubeJS loaded ' + AE2Compat.isKubeJsLoaded())
})
```

## What it does

Both checks returned true on a server running AE2 15.4.12 and KubeJS.
