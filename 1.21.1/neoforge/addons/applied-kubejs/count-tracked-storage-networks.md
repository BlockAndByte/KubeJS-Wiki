---
title: "Count tracked storage networks"
topic_id: addon.applied-kubejs.count-tracked-storage-networks
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.count-tracked-storage-networks.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_count-tracked-storage-networks.js`. Restart Minecraft.

## Syntax

`AE2Network.grids()`

`grids.size()`

`AE2Network.grids()` returns the list of tracked grids. `size()` counts the entries.

## Example

```javascript
// Print the number of storage networks known to Applied KubeJS on login.
PlayerEvents.loggedIn(event => {
	// Read the currently tracked grids.
	const grids = AE2Network.grids()
	console.info('Tracked grids: ' + grids.size())
})
```

## What it does

In a world with no storage networks the list was empty. This reads the tracked list without forcing a scan.
