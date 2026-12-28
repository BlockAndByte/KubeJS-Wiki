---
title: "Attempt a research stage with requirements"
topic_id: addon.kubethaum.advance-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.advance-notes.example1
---

Install [Field Notes](field-notes.md) first. Start at stage 0 with an empty inventory. Run `/advance_notes` as a player with permission level 2 in a disposable world. This command affects only the caller. See [Unlock a research entry](open-notes.md) for the starting state.

Save this in `kubejs/server_scripts/advance-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.canAdvance(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.advance(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('advance_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Check the current stage requirements.
    let ready = ThaumProgress.canAdvance(player, id)
    // Attempt normal progression.
    let changed = ThaumProgress.advance(player, id)
    // Read the current stage.
    let stage = ThaumProgress.stage(player, id)
    console.info('Advance ' + ready + ' ' + changed + ' ' + stage)
    return 1
  })
  event.register(command)
})
```

## What it does

With the two required sticks missing, both checks returned `false` and the stage remained 0.
