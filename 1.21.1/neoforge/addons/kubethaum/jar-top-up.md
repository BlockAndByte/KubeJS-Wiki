---
title: "Top up a nearly full normal jar"
topic_id: addon.kubethaum.jar-top-up
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-top-up.example1
---

Stand west of two normal jars of Aer lined up eastward. Put at least ten units in the nearer jar and leave only two spaces in the farther jar. Run `/top_up_aer` twice with permission level 2. Avoid void jars because they can discard overflow.

Save this in `kubejs/server_scripts/jar-top-up.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.transfer(level, source, fromSide, target, toSide, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `source` | `source` | Position of the first jar. |
| `fromSide` | `'up'` | Face to extract through. |
| `target` | `target` | Position of the receiving jar. |
| `toSide` | `'up'` | Face to insert through. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `10` | Maximum units to transfer. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('top_up_aer')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let source = player.blockPosition().east()
    let target = source.east()
    let level = player.level
    let aspect = 'thaumaturge:aer'
    // Transfer at most ten units across the two top faces.
    let moved = Essentia.transfer(level, source, 'up', target, 'up', aspect, 10)
    console.info('Top up ' + moved)
    return moved
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player and placed the jar from the client. The first command moved two units into the nearly full jar. The second moved zero. The jars ended with 8 and 250 units, preserving all 258 units.
