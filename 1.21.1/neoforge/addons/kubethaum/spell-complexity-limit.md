---
title: "Limit inscription complexity"
topic_id: addon.kubethaum.spell-complexity-limit
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-complexity-limit.example1
---

Reject inscriptions above 20 complexity.

Save this in `kubejs/server_scripts/spell-complexity-limit.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellInscribe(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellInscribe(event => {
  if (event.getComplexity() > 20) event.cancel()
})
```

## What it does

The inscription event was canceled at 21 complexity and allowed at 20.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
