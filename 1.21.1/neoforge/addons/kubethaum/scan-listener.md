---
title: "Observe blue ice scan checks"
topic_id: addon.kubethaum.scan-listener
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-listener.example1
---

Use a fresh session. Point a Thaumometer at blue ice and hold Use for one second. This diagnostic adds a listener. Restart the game after testing to avoid accumulating listeners.

Save this in `kubejs/server_scripts/scan-listener.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`Scanning.register(listener)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `listener` | `{ matches: (player, target) => { ... }, research: () => null }` | Scan handler that observes matches and returns false to leave the scan to other handlers. |

`Scanning.stackOf(player, scanTarget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `scanTarget` | `target` | Target of the scan. |

## Example

```javascript
// Observe matching checks without claiming a scan.
Scanning.register({
  // Inspect the target supplied by Thaumaturge.
  matches: (player, target) => {
    // Resolve the checked item for this player.
    let stack = Scanning.stackOf(player, target)
    if (stack && stack.id === 'minecraft:blue_ice') {
      console.info('Checking blue ice')
    }
    return false
  },
  research: () => null
})
```

## What it does

In Survival with all aspects discovered, a tap left the block scannable. A full scan made it ineligible. The listener observed a blue ice check. Returning false left the normal scan available. A check can run more than once and does not prove that a scan completed.
