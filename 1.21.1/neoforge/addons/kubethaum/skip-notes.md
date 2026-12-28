---
title: "Set a specific research stage"
topic_id: addon.kubethaum.skip-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.skip-notes.example1
---

Install [Field Notes](field-notes.md) first. Unlock the entry first. This command skips its normal requirements. Run `/skip_notes` as a player with permission level 2 in a disposable world. This command affects only the caller. See [Unlock a research entry](open-notes.md) for the starting state.

Save this in `kubejs/server_scripts/skip-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.setStage(player, entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

`ThaumProgress.hasReachedStage(player, entry, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `stage` | `2` | Stage number for the condition or progress change. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('skip_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Select the second numbered stage.
    let changed = ThaumProgress.setStage(player, id, 2)
    // Check whether the target stage was reached.
    let reached = ThaumProgress.hasReachedStage(player, id, 2)
    // Read the current stage.
    let stage = ThaumProgress.stage(player, id)
    console.info('Skip ' + changed + ' ' + reached + ' ' + stage)
    return 1
  })
  event.register(command)
})
```

## What it does

The current stage changed from 0 to 2. The stage check returned `true`.
