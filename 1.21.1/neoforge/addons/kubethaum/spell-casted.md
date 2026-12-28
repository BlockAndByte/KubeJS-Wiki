---
title: "Log the focus after a spell cast"
topic_id: addon.kubethaum.spell-casted
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.spell-casted.example1
---

Read the focus stack after casting.

Save this in `kubejs/server_scripts/spell-casted.js`. Open a test world to load it.

## Syntax

`ThaumaturgeEvents.spellCasted(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

## Example

```javascript
ThaumaturgeEvents.spellCasted(event => {
  console.info('Cast focus ' + event.getFocus().id)
})
```

## What it does

The log identified the supplied stack as `minecraft:stick`. The test used a stick as a stand-in for a focus.

The test dispatched the Thaumaturge event directly on the server. It verified the callback and the supplied event data only.
