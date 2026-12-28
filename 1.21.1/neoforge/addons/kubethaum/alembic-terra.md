---
title: "Move Terra from a working alembic to a jar"
topic_id: addon.kubethaum.alembic-terra
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.alembic-terra.example1
---

Stand immediately west of a basic smelter with an alembic on top. Put an empty normal jar one block east of the smelter at the same height as the smelter. Use coal as fuel and dirt as input. Wait for Terra to collect, then run `/collect_terra` as a player with permission level 2.

Save this in `kubejs/server_scripts/alembic-terra.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.transfer(level, source, fromSide, target, toSide, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `level` | World containing the position. |
| `source` | `alembic` | Position of the alembic above the smelter. |
| `fromSide` | `'up'` | Face to extract through. |
| `target` | `jar` | Position of the receiving jar. |
| `toSide` | `'up'` | Face to insert through. |
| `aspect` | `aspect` | Aspect ID to use. |
| `amount` | `3` | Maximum units to transfer. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('collect_terra')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let level = player.level
    let smelter = player.blockPosition().east()
    let alembic = smelter.above()
    let jar = smelter.east()
    let aspect = 'thaumaturge:terra'
    // Move at most three units through the top faces.
    let moved = Essentia.transfer(level, alembic, 'up', jar, 'up', aspect, 3)
    console.info('Collected Terra ' + moved)
    return moved
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player beside a working smelter. The alembic contained ten Terra before the second command. Before smelting, the command moved zero units. After the alembic filled, three units left it and appeared in the jar.
