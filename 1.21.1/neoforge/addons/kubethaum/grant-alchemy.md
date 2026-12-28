---
title: "Grant Alumentum research"
topic_id: addon.kubethaum.grant-alchemy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.grant-alchemy.example1
---

Grant Alumentum and check its completion state. Run `/grant_alchemy` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/grant-alchemy.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.grant(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.isComplete(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('grant_alchemy')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'thaumaturge:alumentum'
    // Grant the research entry.
    ThaumProgress.grant(player, id)
    // Check completion independently.
    let done = ThaumProgress.isComplete(player, id)
    console.info('Granted ' + done)
    return 1
  })
  event.register(command)
})
```

## What it does

The prepared Alumentum entry became complete.
