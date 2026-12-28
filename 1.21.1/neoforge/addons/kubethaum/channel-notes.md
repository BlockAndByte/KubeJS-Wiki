---
title: "Stop channel pulses when research is revoked"
topic_id: addon.kubethaum.channel-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.channel-notes.example1
---

Install [Field Notes](field-notes.md). Hold Use with Channeled Self → Heal. Revoke the entry while the wand is healing and keep holding. Unlock the entry before trying a new channel.

Save this in `kubejs/server_scripts/channel-notes.js`. Open a test world to load it. Use a wand with vis in all six primal aspects and a tier 3 focus in Survival. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'kubejs:field_notes'` | Research entry ID. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getStyleName() !== 'channeled') return
  let player = event.getEntity()
  // Require Field Notes on each channel pulse.
  if (ThaumProgress.isKnown(player, 'kubejs:field_notes')) return
  console.info('Channel pulse blocked')
  event.cancel()
})
```

## What it does

The test used a prepared wand with all research granted and natural regeneration off. The player kept holding Use. Five blocked callbacks appeared before release, so avoid sending a chat message on every cancellation. Healing and vis use stopped after the player lost Field Notes. A new channel after unlocking the entry restored health and consumed vis again.
