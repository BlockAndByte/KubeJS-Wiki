---
title: "Let sticks supply the aspects of coal"
topic_id: addon.kubethaum.crucible-substitute
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.crucible-substitute.example1
---

Install the [clay recipe](crucible-coal.md). Drop one stick into a boiling crucible, then add gravel. This changes every stick dissolved in a crucible.

Save this in `kubejs/server_scripts/crucible-substitute.js`. Open a test world to load it. Check `logs/kubejs/server.log` for messages.

## Syntax

`ThaumaturgeEvents.crucibleDecompose(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { ... }` | Runs when the named event fires. |

`Scanning.itemAspects(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:coal')` | Item stack to inspect or change. |

`event.setAspects(aspects)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `aspects` | `coal` | New aspect list for the dissolved item. |

## Example

```javascript
ThaumaturgeEvents.crucibleDecompose(event => {
  if (event.getItem().id !== 'minecraft:stick') return
  let coal = Scanning.itemAspects(Item.of('minecraft:coal'))
  event.setAspects(coal)
  console.info('Substituted coal ' + coal.totalAmount())
})
```

## What it does

The test used prepared crucibles in Survival with all research granted. The server positioned player drops above the water and let them fall into the crucibles. The stick supplied 20 units. The gravel consumed four Ignis and produced two clay balls. A separate crucible with gravel alone produced none.
