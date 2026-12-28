---
title: "Complete a research category"
topic_id: addon.kubethaum.finish-alchemy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.finish-alchemy.example1
---

Grant the entire Alchemy category. This can unlock many entries at once. Run `/finish_alchemy` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/finish-alchemy.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.completeCategory(player, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `category` | `category` | Research category ID. |

`ThaumProgress.isComplete(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `'thaumaturge:alumentum'` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('finish_alchemy')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let category = 'thaumaturge:alchemy'
    // Complete the Alchemy category.
    ThaumProgress.completeCategory(player, category)
    // Check completion independently.
    let done = ThaumProgress.isComplete(player, 'thaumaturge:alumentum')
    // Complete the Alchemy category.
    let repeat = ThaumProgress.completeCategory(player, category)
    console.info('Category ' + done + ' ' + repeat)
    return 1
  })
  event.register(command)
})
```

## What it does

Alumentum became complete. Repeating the category grant returned zero.
