---
title: "Scan an item for a player"
topic_id: addon.kubethaum.scan-stack
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-stack.example1
---

Inspect the diamond scan target and request a scan for the joining player. A request alone does not confirm discovery.

Save this in `kubejs/server_scripts/scan-stack.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`Scanning.isStillScannable(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `gem` | Target of the scan. |

`Scanning.stackOf(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `gem` | Target of the scan. |

`Scanning.aspectsOf(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `gem` | Target of the scan. |

`Scanning.scan(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `gem` | Target of the scan. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let player = event.player
  let gem = Item.of('minecraft:diamond')
  // Check whether this player can still scan the item.
  let before = Scanning.isStillScannable(player, gem)
  // Resolve the item associated with the scan.
  let stack = Scanning.stackOf(player, gem)
  // Get the aspect list for this target.
  let aspects = Scanning.aspectsOf(player, gem)
  // Apply the scan to this player.
  Scanning.scan(player, gem)
  // Check the same target again.
  let after = Scanning.isStillScannable(player, gem)
  console.info('Scan ' + stack.id + ' ' + aspects.totalAmount() + ' ' + before + ' ' + after)
})
```

## What it does

The diamond returned 30 aspect units. Eligibility stayed `true` immediately after the scan request. This check does not establish a successful discovery or a knowledge reward.

## Issues

In KubeThaum 1.4, passing a list containing a diamond item stack to `Scanning.scanSilently` raised a type error. The single-target example on this page uses `Scanning.scan`. A separate test with a typed scan target and all prerequisite aspects discovered made the diamond ineligible for a second scan.
