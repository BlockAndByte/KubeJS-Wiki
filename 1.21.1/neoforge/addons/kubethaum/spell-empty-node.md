---
title: "Cancel a node with no targets"
topic_id: addon.kubethaum.spell-empty-node
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-empty-node.example1
---

Skip nodes with an empty target list. Use this only if your spells always need a target. A miss still counts as a list entry.

Save this in `kubejs/server_scripts/spell-empty-node.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  if (event.getTargets().size() === 0) event.cancel()
})
```

## What it does

The empty node was canceled. A node carrying one miss continued.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
