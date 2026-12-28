---
title: "Delay a scripted spell continuation"
topic_id: addon.kubethaum.delay-spell
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.delay-spell.example1
---

Request a delay only when another node follows the scripted spell.

Save this in `kubejs/server_scripts/delay-spell.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.scriptedSpell(key, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'pause'` | Only handle the matching spell key. |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`event.setStat(stat, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stat` | `'kubejs:charge'` | Spell statistic ID. |
| `value` | `4` | Value to store for that statistic. |

`event.getStat(stat)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stat` | `'kubejs:charge'` | Spell statistic ID. |

`event.proceedLater(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `12` | Delay before the next node, in ticks. |

## Example

```javascript
// Match only the named scripted spell.
ThaumaturgeEvents.scriptedSpell('pause', event => {
  if (!event.hasNext()) return
  // Store the value in this spell state.
  event.setStat('kubejs:charge', 4)
  console.info('Charge ' + event.getStat('kubejs:charge'))
  event.proceedLater(12)
})
```

## What it does

The callback stored and read back 4, requested a delay of 12 ticks and stopped immediate continuation. The test captured the request without running the next node.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
