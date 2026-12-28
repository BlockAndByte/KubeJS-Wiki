---
title: "Copy a wand with a new vis balance"
topic_id: addon.kubethaum.wand-copy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.wand-copy.example1
---

Prepare a charged wand without changing the source stack.

Save this in `kubejs/server_scripts/wand-copy.js`. Join a test world to run it. The callback runs on each login.

## Syntax

`WandVis.withVis(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `wand` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |
| `amount` | `75` | Balance to store on the copy in centivis. |

`WandVis.getVis(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `wand`, `charged` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |

`WandVis.getAllVis(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `charged` | Item stack to inspect or change. |

## Example

```javascript
PlayerEvents.loggedIn(event => {
  let wand = Item.of('thaumaturge:wand')
  // Put 75 centivis of Aer on a copy.
  let charged = WandVis.withVis(wand, 'thaumaturge:aer', 75)
  // Check Aer on the original wand.
  let before = WandVis.getVis(wand, 'thaumaturge:aer')
  // Read the balance on the returned stack.
  let after = WandVis.getVis(charged, 'thaumaturge:aer')
  let types = WandVis.getAllVis(charged).centivis().size()
  console.info('Wand ' + before + ' ' + after + ' ' + types)
})
```

## What it does

The source held zero Aer. The copy held 75 centivis and one aspect in its balance map. Both stacks stay local to the callback.
