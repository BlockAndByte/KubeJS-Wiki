---
title: "Log the block face hit by a spell"
topic_id: addon.kubethaum.spell-hit-face
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-hit-face.example1
---

Inspect the first hit and log its face only for block targets.

Save this in `kubejs/server_scripts/spell-hit-face.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  let hits = event.getTargets().getAll()
  if (hits.isEmpty()) return
  let hit = hits.get(0)
  if (hit.isBlock()) console.info('Spell face ' + hit.getFace())
})
```

## What it does

The upward block face logged `Spell face up`. Empty, entity and miss inputs produced no face message.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
