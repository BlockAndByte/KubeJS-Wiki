---
title: "Pack multiple return values"
topic_id: addon.kubejs-pluscc-tweaked.pair
kind: guide
addon_id: kubejs-pluscc-tweaked
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-pluscc-tweaked.pair.example1
---

Requires [KubeJS + CC Tweaked 1.0.1-beta](https://modrinth.com/mod/kubejs-pluscc-tweaked/version/lgxMlIXC).

`kubejs/server_scripts/kubejs-pluscc-tweaked_pair.js`

## Syntax

`LuaJS.pack(first, second)` packs two values here. Read the item name from `results[0]` and the count from `results[1]`.

## Example

```javascript
// Pack the two values after the server loads.
ServerEvents.loaded(event => {
	// Load the addon's Java helper.
	const LuaJS = Java.loadClass('com.wolfieboy09.kjscc.LuaJS')
	// Pack the material name first and the quantity second.
	const pair = LuaJS.pack('diamond', 3)
	console.info(pair.results[0])
	console.info(pair.results[1])
})
```

## What it does

The Java helper packs `diamond` and `3` in order. The example reads both entries from the results array.
