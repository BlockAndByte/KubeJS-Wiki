---
title: "Check whether a full phial fits in a normal jar"
topic_id: addon.kubethaum.phial-room
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.phial-room.example1
---

Stand three blocks north of an unfiltered normal jar already holding Aer at foot level. Hold a phial filled with ten Aer. Run `/aer_room` as a player with permission level 2 to compare the top face capacity with the phial contents.

Save this in `kubejs/server_scripts/phial-room.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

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

`Essentia.itemContents(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `player.mainHandItem` | Item stack to inspect or change. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('aer_room')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let jar = player.blockPosition().south(3)
    // Check how much Aer the jar can still accept.
    let stored = Essentia.amount(player.level, jar, 'up', 'thaumaturge:aer')
    let room = 250 - stored
    let held = Essentia.itemContents(player.mainHandItem).totalAmount()
    console.info('Aer fits ' + (held === 10 && room >= held))
    return 1
  })
  event.register(command)
})
```

## What it does

The test client used the item on a placed jar in Survival. With nine spaces left the jar rejected the phial. With ten spaces left all ten units moved into the jar. The check assumes an unfiltered normal jar already holding Aer and a full Aer phial.
