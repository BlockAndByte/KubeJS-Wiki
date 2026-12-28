---
title: "Inspect a placed essentia jar"
topic_id: addon.kubethaum.jar-check
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-check.example1
---

Check whether the top face supports transport and storage. Place two empty normal jars side by side in a test world. Stand one block west of the first jar, with the second jar directly east of it, all at foot level. Run `/jar_check` as a player with permission level 2.

Save this in `kubejs/server_scripts/jar-check.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.isTransport(level, pos, side)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `source` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |

`Essentia.isStorage(level, pos, side)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `target` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |

`Essentia.contents(level, pos, side)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `source` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |

`Essentia.amount(level, pos, side, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `pos` | `target` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `aspect` | Aspect ID to use. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('jar_check')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let level = player.level
    let source = player.blockPosition().east()
    let target = source.east()
    let aspect = 'thaumaturge:aer'
    // Check the source connection.
    let transport = Essentia.isTransport(level, source, 'up')
    // Check storage on the second jar.
    let storage = Essentia.isStorage(level, target, 'up')
    // Read all aspects in the source.
    let total = Essentia.contents(level, source, 'up').totalAmount()
    // Read only Aer in the target.
    let aer = Essentia.amount(level, target, 'up', aspect)
    console.info('Jars ' + transport + ' ' + storage + ' ' + total + ' ' + aer)
    return 1
  })
  event.register(command)
})
```

## What it does

Both checks returned `true` and both amounts were zero. A separate air block exposed neither capability.
