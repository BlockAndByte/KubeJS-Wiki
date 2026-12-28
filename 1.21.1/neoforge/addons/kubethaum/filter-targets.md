---
title: "Keep only entity targets at a spell node"
topic_id: addon.kubethaum.filter-targets
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.filter-targets.example1
---

Remove block hits and misses from the node’s target list.

Save this in `kubejs/server_scripts/filter-targets.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellNode(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`targets.keepIf(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `target => { ... }` | Keep matching targets. |

## Example

```javascript
ThaumaturgeEvents.spellNode(event => {
  let targets = event.getTargets()
  targets.keepIf(target => target.isEntity())
  console.info('Entities ' + targets.getEntities().size())
})
```

## What it does

The test started with an entity hit and a block hit. The node retained the entity alone.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
