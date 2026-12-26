---
title: "Check for an empty main hand with TaCZ"
topic_id: addon.tacz-js.hand
kind: guide
addon_id: tacz-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.tacz-js.hand.example1
---

Requires [TaCZ JS 1.5.0+mc1.20.1](https://modrinth.com/mod/tacz-js/version/lejyYcrK).

`kubejs/server_scripts/tacz-js_hand.js`

## Syntax

`TaCZJSUtils.mainHandHoldGun(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |

`TaCZJSUtils.mainHandHoldGun(player)` checks the joining player’s selected item.

## Example

```javascript
// Check the player's main hand when they join.
PlayerEvents.loggedIn(event => {
	console.info(TaCZJSUtils.mainHandHoldGun(event.player))
})
```

## What it does

The helper checks for a TaCZ gun. It returned false for a player with an empty main hand.

## Check the held gun

Use an unfiltered client callback. The TaCZ hand and swap events supply no gun key.

Check `Client.player.mainHandItem` and read the gun ID with `IGun.getIGunOrNull(stack)` followed by `gun.getGunId(stack)`. Guard against a missing player or gun. The five rendering callbacks and the simulated offhand swap matched `tacz:ak47`. This identifies the held item only.
