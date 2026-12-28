---
title: "Reject spells above a vis limit"
topic_id: addon.kubethaum.spell-vis-limit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-vis-limit.example1
---

Apply a maximum cost of 10 vis to every cast.

Save this in `kubejs/server_scripts/spell-vis-limit.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellCast(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCast(event => {
  if (event.getVisCost() > 10) event.cancel()
})
```

## What it does

A cast costing 11 vis was canceled. A cast costing exactly 10 continued.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
