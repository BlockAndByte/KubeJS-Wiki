---
title: "Keep the first spell target"
topic_id: addon.kubethaum.spell-first-hit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-first-hit.example1
---

Limit multi-target nodes to their first hit. Save the target before clearing the list.

Save this in `kubejs/server_scripts/spell-first-hit.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`targets.add(savedHit)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `savedHit` | `first` | Target saved before clearing the list. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  let targets = event.getTargets()
  if (targets.size() < 2) return
  let first = targets.getAll().get(0)
  targets.clear()
  targets.add(first)
})
```

## What it does

A node with an entity followed by a block retained only the original entity. A single block hit stayed intact.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
