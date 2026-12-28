---
title: "Give a player normal warp once"
topic_id: addon.kubethaum.warp
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.warp.example1
---

In a disposable world, give three points of normal warp to a player whose actual warp is zero. The login check runs again if warp returns to zero. Remove the example after testing because it applies to every joining player who meets the condition.

Save this in `kubejs/server_scripts/warp.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Warp.getActualWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

`Warp.addWarp(player, amount, warpType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `amount` | `3` | Points of warp to give. |
| `warpType` | `'normal'` | Kind of warp to apply. |

`Warp.getWarp(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

`Warp.getFinalWarp(stack, player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick')` | Item stack to inspect or change. |
| `player` | `player` | Player whose state is read or changed. |

`warp.get(warpType)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `warpType` | `'normal'` | Kind of warp to read from the player’s warp data. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let player = event.player
  if (Warp.getActualWarp(player) !== 0) return
  // Apply three points of normal warp.
  Warp.addWarp(player, 3, 'normal')
  let normal = Warp.getWarp(player).get('normal')
  // Check the warp contribution of a stick.
  let stick = Warp.getFinalWarp(Item.of('minecraft:stick'), player)
  console.info('Warp ' + normal + ' ' + Warp.getActualWarp(player) + ' ' + stick)
})
```

## What it does

Normal warp and actual warp both read 3. The stick contributed zero.
