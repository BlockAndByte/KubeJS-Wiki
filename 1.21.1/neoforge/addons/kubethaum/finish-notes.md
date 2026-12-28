---
title: "Complete one research entry"
topic_id: addon.kubethaum.finish-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.finish-notes.example1
---

Install [Field Notes](field-notes.md) first. Mark the entry complete. Run `/finish_notes` as a player with permission level 2 in a disposable world. This command affects only the caller. See [Unlock a research entry](open-notes.md) for the starting state.

Save this in `kubejs/server_scripts/finish-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.complete(player, entry)`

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
  let command = event.commands.literal('finish_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Mark the entry complete.
    ThaumProgress.complete(player, id)
    // Check completion independently.
    let done = ThaumProgress.isComplete(player, id)
    console.info('Finished ' + done)
    return 1
  })
  event.register(command)
})
```

## What it does

Field Notes became complete and triggered the completion callback.
