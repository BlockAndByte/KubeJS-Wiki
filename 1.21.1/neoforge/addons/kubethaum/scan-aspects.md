---
title: "Read the aspects of an item and an entity"
topic_id: addon.kubethaum.scan-aspects
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-aspects.example1
---

Compare the total aspect amounts reported by the scanner without starting a scan.

Save this in `kubejs/server_scripts/scan-aspects.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Scanning.itemAspects(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `gem` | Item stack to inspect or change. |

`Scanning.entityAspects(entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entity` | `event.player` | Entity to inspect. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let gem = Item.of('minecraft:diamond')
  let item = Scanning.itemAspects(gem)
  let player = Scanning.entityAspects(event.player)
  console.info('Aspects ' + item.totalAmount() + ' ' + player.totalAmount())
})
```

## What it does

A diamond returned 30 units and the test player returned zero. Aspect assignments depend on the pack.
