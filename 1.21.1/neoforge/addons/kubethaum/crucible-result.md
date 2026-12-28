---
title: "Read a crucible result"
topic_id: addon.kubethaum.crucible-result
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-result.example1
---

Log the item made by a crucible and the total aspect amount supplied with the event.

Save this in `kubejs/server_scripts/crucible-result.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.crucibleCrafted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.crucibleCrafted(event => {
  console.info('Crucible ' + event.getResult().id + ' ' + event.getAspects().totalAmount())
})
```

## What it does

The callback received a clay ball and 30 aspect units.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
