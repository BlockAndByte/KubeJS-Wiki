---
title: "Check the Ender IO bonus type binding"
topic_id: addon.kubejs-enderio.bonus
kind: guide
addon_id: kubejs-enderio
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-enderio.bonus.example1
---

Requires [KubeJS Ender IO 1.20.1-0.6.1+forge](https://modrinth.com/mod/kubejs-enderio/version/hvLlNI2P).

`kubejs/server_scripts/kubejs-enderio_bonus.js`

## Syntax

`typeof EnderIOBonusType` checks whether the binding is defined when the server loads.

## Example

```javascript
// Check for the Ender IO bonus type binding when the server loads.
ServerEvents.loaded(event => {
	global.hasBonusTypes = typeof EnderIOBonusType !== 'undefined'
	console.info(global.hasBonusTypes)
})
```

## What it does

The server logged `true` when it loaded. This checks whether `EnderIOBonusType` is available. It does not apply a bonus.
