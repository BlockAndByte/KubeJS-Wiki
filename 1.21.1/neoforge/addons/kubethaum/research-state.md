---
title: "Check a player’s research status"
topic_id: addon.kubethaum.research-state
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.research-state.example1
---

Read Alumentum progress when a player joins. The values appear in the KubeJS server log.

Save this in `kubejs/server_scripts/research-state.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`ThaumProgress.status(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.isComplete(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.stageCount(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let player = event.player
  let id = 'thaumaturge:alumentum'
  // Read the research state.
  let status = ThaumProgress.status(player, id)
  // Check whether the entry is known.
  let known = ThaumProgress.isKnown(player, id)
  // Check completion independently.
  let done = ThaumProgress.isComplete(player, id)
  // Read the current stage.
  let stage = ThaumProgress.stage(player, id)
  // Count the stages defined by the entry.
  let count = ThaumProgress.stageCount(player, id)
  console.info('Progress ' + status + ' ' + known + ' ' + done + ' ' + stage + ' ' + count)
})
```

## What it does

A new player logged `UNKNOWN false false -1 2`. The unknown entry had stage -1 even though it defines two stages.
