---
title: "Check a jar filter after placement"
topic_id: addon.kubethaum.jar-label
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-label.example1
---

Run `/aer_label` as a player with permission level 2 and an empty inventory slot. Place the jar beside a plain jar to compare the aspects they accept. Each use creates a new jar.

Save this in `kubejs/server_scripts/jar-label.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.withAspectFilter(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `jar` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |

`player.give(gift)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gift` | `filtered` | Filtered tube to give to the player. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('aer_label')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let jar = Item.of('thaumaturge:jar_normal')
    // Request an Aer filter for the jar item.
    let filtered = Essentia.withAspectFilter(jar, 'thaumaturge:aer')
    player.give(filtered)
    return 1
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player and placed the jar from the client. The plain jar accepted Terra. The filtered jar refused Terra and accepted Aer through the same face.
