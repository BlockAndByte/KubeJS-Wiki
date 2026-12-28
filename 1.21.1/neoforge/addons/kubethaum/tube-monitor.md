---
title: "Read a jar supplied by an essentia tube"
topic_id: addon.kubethaum.tube-monitor
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.tube-monitor.example1
---

Stand immediately west of a smelter. Place an alembic above it, a normal jar just east of the smelter and a tube above the jar, beside the alembic. Smelt dirt using coal. Run `/check_terra` as a player with permission level 2 to sample the jar.

Save this in `kubejs/server_scripts/tube-monitor.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.amount(level, pos, side, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `jar` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `'thaumaturge:terra'` | Aspect ID to use. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('check_terra')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let jar = player.blockPosition().east().east()
    // Read Terra through the top face of the jar.
    let amount = Essentia.amount(player.level, jar, 'up', 'thaumaturge:terra')
    console.info('Jar Terra ' + amount)
    return amount
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player beside a working smelter. The jar held 16 Terra at the second reading, 145 ticks after connection. The amount depends on smelting yield and timing. The jar stayed empty while the alembic was disconnected. After a tube was placed, Terra reached the jar without any scripted insertion or transfer.
