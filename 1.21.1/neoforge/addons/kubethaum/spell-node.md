---
title: "Count targets at a spell node"
topic_id: addon.kubethaum.spell-node
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-node.example1
---

Inspect the target list before a node runs.

Save this in `kubejs/server_scripts/spell-node.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  console.info('Targets ' + event.getTargets().size())
})
```

## What it does

The empty target list logged `Targets 0`.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
