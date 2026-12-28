---
title: "Compare overflow in normal and void jars"
topic_id: addon.kubethaum.jar-overflow
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-overflow.example1
---

In a test world stand just west of a full normal jar of Aer with a full void jar of Aer one block farther east. Run `/overflow_aer` with permission level 2. The command creates extra Aer and the void jar can destroy it.

Save this in `kubejs/server_scripts/jar-overflow.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.insert(level, pos, side, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `normal`, `overflow` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `5` | Maximum units to insert. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('overflow_aer')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let level = player.level
    let normal = player.blockPosition().east()
    let overflow = normal.east()
    let aspect = 'thaumaturge:aer'
    // Offer five more units to the normal jar.
    let first = Essentia.insert(level, normal, 'up', aspect, 5)
    // Offer the same amount to the void jar.
    let second = Essentia.insert(level, overflow, 'up', aspect, 5)
    console.info('Overflow ' + first + ' ' + second)
    return 1
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player and placed the jar from the client. The normal jar refused all five units. The void jar accepted five but retained only its original 250. An insertion count alone cannot tell you how much was stored.
