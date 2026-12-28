---
title: "Transfer essentia between placed jars"
topic_id: addon.kubethaum.jar-transfer
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-transfer.example1
---

This demonstration creates 20 units of Aer and discards three before moving six to the other jar. Use it only for testing. Place two empty normal jars side by side in a test world. Stand one block west of the first jar, with the second jar directly east of it, all at foot level. Run `/jar_transfer` as a player with permission level 2.

Save this in `kubejs/server_scripts/jar-transfer.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.insert(level, pos, side, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `source` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `20` | Maximum units to insert. |

`Essentia.extract(level, pos, side, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `source` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `3` | Maximum units to take. |

`Essentia.transfer(level, source, fromSide, target, toSide, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `source` | `source` | Position of the first jar. |
| `fromSide` | `'up'` | Face to extract through. |
| `target` | `target` | Position of the receiving jar. |
| `toSide` | `'up'` | Face to insert through. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `6` | Maximum units to transfer. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('jar_transfer')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let level = player.level
    let source = player.blockPosition().east()
    let target = source.east()
    let aspect = 'thaumaturge:aer'
    // Add up to 20 units to the first jar.
    let added = Essentia.insert(level, source, 'up', aspect, 20)
    // Remove up to three units from that jar.
    let taken = Essentia.extract(level, source, 'up', aspect, 3)
    // Move up to six units through the two top faces.
    let moved = Essentia.transfer(level, source, 'up', target, 'up', aspect, 6)
    console.info('Moved ' + added + ' ' + taken + ' ' + moved)
    return 1
  })
  event.register(command)
})
```

## What it does

The calls returned 20, 3 and 6. The first jar held 11 Aer and the second held 6.
