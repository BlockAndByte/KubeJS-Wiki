---
title: "Set a placed filter tube with a filled phial"
topic_id: addon.kubethaum.tube-phial
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.tube-phial.example1
---

Place an unconfigured filter tube above a normal jar beside an alembic. Run `/terra_sample` as a player with permission level 2 and a free inventory slot. Use the filled phial on the tube before smelting dirt. The command creates a free phial with ten Terra.

Save this in `kubejs/server_scripts/tube-phial.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.fillItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `phial` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:terra'` | Aspect ID to use. |
| `amount` | `10` | Maximum units to add. |

`player.give(gift)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gift` | `sample.resultingStack()` | Filtered tube to give to the player. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('terra_sample')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let phial = Item.of('thaumaturge:phial')
    // Fill a sample phial with Terra.
    let sample = Essentia.fillItem(phial, 'thaumaturge:terra', 10)
    if (sample.amountMoved() !== 10) return 0
    player.give(sample.resultingStack())
    return 1
  })
  event.register(command)
})
```

## What it does

The test client used filled phials on two placed tubes before starting two basic smelters in Survival. Both phials still held ten units after setting the filters. Using the phial on the placed tube set its filter. Terra reached the jar under the Terra tube. An Aer filter kept the second jar empty while Terra collected in its alembic.
