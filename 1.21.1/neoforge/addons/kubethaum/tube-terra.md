---
title: "Check a filter tube before and after placement"
topic_id: addon.kubethaum.tube-terra
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.tube-terra.example1
---

In KubeThaum 1.4 with Thaumaturge 1.1.1, the filter on the item did not survive placement. Use this example to reproduce the issue in a test world. Use the [smelter and jar layout](tube-monitor.md), leaving the tube position empty. Run `/terra_tube` with permission level 2 and a free inventory slot. Select the new tube and place it on the jar. This command creates a free item each time.

Save this in `kubejs/server_scripts/tube-terra.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`Essentia.withAspectFilter(stack, aspect)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `tube` | Item stack to inspect or change. |
| `aspect` | `'thaumaturge:terra'` | Aspect ID to use. |

`player.give(gift)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `gift` | `filtered` | Filtered tube to give to the player. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('terra_tube')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let tube = Item.of('thaumaturge:tube_filter')
    // Restrict this tube to Terra.
    let filtered = Essentia.withAspectFilter(tube, 'thaumaturge:terra')
    player.give(filtered)
    return 1
  })
  event.register(command)
})
```

## What it does

The test ran the command as a Survival player beside a working smelter. The command supplied a tube item with a Terra filter.

## Issues

The placed block had no stored filter. An Aer-filtered item also produced an unfiltered block and allowed Terra into an empty jar. The test checked both items before placement and both blocks afterward.

To set the filter after placement, [use a filled phial on the tube](tube-phial.md).
