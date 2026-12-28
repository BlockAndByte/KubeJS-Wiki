---
title: "Create and identify Aer crystals"
topic_id: addon.kubethaum.aer-crystals
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.aer-crystals.example1
---

Build a crystal stack when the server loads and read its aspect back.

Save this in `kubejs/server_scripts/aer-crystals.js` and open a world.

## Syntax

`Essentia.crystal(aspect, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspect` | `'thaumaturge:aer'` | Aspect stored in the crystals. |
| `count` | `3` | Stack size. |

`Essentia.crystalAspect(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `crystals` | Stack to inspect. |

## Example

```javascript
ServerEvents.loaded(event => {
  // Make three crystals of Aer.
  let crystals = Essentia.crystal('thaumaturge:aer', 3)
  console.info('Crystals ' + crystals.count + ' ' + Essentia.crystalAspect(crystals))
})
```

## What it does

The server logged `Crystals 3 thaumaturge:aer`. A stick returned `null`. The stack stays in the callback and never enters a player inventory.
