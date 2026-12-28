---
title: "Give a filled jar that retains Aer when placed"
topic_id: addon.kubethaum.jar-place
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-place.example1
---

Run `/aer_jar` with permission level 2 and one free inventory slot. Place the resulting jar. Each use creates a jar and 20 Aer for testing.

Save this in `kubejs/server_scripts/jar-place.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.fillItem(stack, aspect, amount)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |
| `amount` | `20` | Maximum units to add. |

`player.give(gift)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gift` | `filled.resultingStack()` | Filtered tube to give to the player. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('aer_jar')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let jar = Item.of('thaumaturge:jar_normal')
    // Put 20 Aer in the jar item before giving it to the player.
    let filled = Essentia.fillItem(jar, 'thaumaturge:aer', 20)
    if (filled.amountMoved() !== 20) return 0
    player.give(filled.resultingStack())
    return 1
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player and placed the jar from the client. The placed jar exposed 20 Aer through its top face. A plain jar placed beside it exposed zero.
