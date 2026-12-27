---
title: Check the recent hit flag for drops
topic_id: core.server.guide-mobevents-drops-recent
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-drops-recent.example
section: Server scripts
related:
  - core.server.guide-mobevents-drops-attacker
  - core.server.guide-mobevents-death-attacker
  - core.server.guide-mobevents-checkspawn-level
  - core.server.guide-mobevents-drops-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

The example reads `event.recentlyHit` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Check the recent hit flag for drops = ' + event.recentlyHit)
})
```

## What it does

A lethal hit attributed to the nearest player returned `true`.

The cow’s drops event returned `false` for generic damage without a player hit.
