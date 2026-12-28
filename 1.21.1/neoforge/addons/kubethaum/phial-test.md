---
title: "Check how much Aer a phial can collect"
topic_id: addon.kubethaum.phial-test
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.phial-test.example1
---

Stand three blocks north of a normal jar at foot level. Run `/check_phial` as a player with permission level 2 before using an empty phial. The command only reads the jar.

Save this in `kubejs/server_scripts/phial-test.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`player.blockPosition().south(blocksSouth)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blocksSouth` | `3` | Distance south from the player in blocks. |

`Essentia.amount(level, pos, side, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `player.level` | World containing the position. |
| `pos` | `jar` | Block position to inspect or change. |
| `side` | `'up'` | Face to access. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |

`Math.floor(ratio)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ratio` | `aer / 10` | Divide the Aer balance by ten and round down to whole phials. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('check_phial')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let jar = player.blockPosition().south(3)
    // Count the Aer stored in the jar.
    let aer = Essentia.amount(player.level, jar, 'up', 'thaumaturge:aer')
    console.info('Full phials ' + Math.floor(aer / 10))
    return 1
  })
  event.register(command)
})
```

## What it does

The test client used the item on a placed jar in Survival. The command reported zero full phials at nine Aer and one at ten. The first click left the nine units in place. At ten the player filled a phial and then emptied it into a second jar.
