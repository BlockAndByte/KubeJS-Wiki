---
title: "Apply an Aer label to a placed jar"
topic_id: addon.kubethaum.jar-mark
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.jar-mark.example1
---

Run `/aer_mark` with permission level 2 and a free inventory slot. Select the new label and use it on the side of an empty normal jar. The command gives one free label per use.

Save this in `kubejs/server_scripts/jar-mark.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.withAspectFilter(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `label` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:aer'` | Aspect ID to use. |

`player.give(gift)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gift` | `marked` | Filtered tube to give to the player. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('aer_mark')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let label = Item.of('thaumaturge:label')
    // Set the label to Aer before giving it to the player.
    let marked = Essentia.withAspectFilter(label, 'thaumaturge:aer')
    player.give(marked)
    return 1
  })
  event.register(command)
})
```

## What it does

The test client used the item on a placed jar in Survival. On a jar already containing Terra, the marked label set the filter to Terra despite the Aer mark. Start with an empty jar to select Aer. On the empty jar, the label was consumed and the jar then refused Terra and accepted Aer.
