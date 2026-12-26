---
title: "Inspect the wearer of an accessory"
topic_id: addon.kubejs-curios.inspect-the-wearer-of-an-accessory
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.inspect-the-wearer-of-an-accessory.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_inspect-the-wearer-of-an-accessory.js`. Restart Minecraft.

## Syntax

`new Change(wearer, type, index, previous, next)` describes a proposed change. Slot indices start at zero.

## Example

```javascript
// Inspect a proposed accessory change without equipping an item.
PlayerEvents.loggedIn(event => {
	// Load the Curios change event class.
	const Change = Java.loadClass('net.zhaiji.kubejscurios.kubejs.KubeJSCuriosEventJS$CurioChange')
	// Supply the wearer, slot type, slot index, old stack and new stack.
	const sample = new Change(event.player, 'ring', 0, Item.of('minecraft:iron_ingot'), Item.of('minecraft:diamond'))
	console.info('Same wearer: ' + (sample.player == event.player))
})
```

## What it does

The event object identified the joining player as the wearer. This example leaves the player’s equipment alone.
