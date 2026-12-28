---
title: "Advance research after meeting a requirement"
topic_id: addon.kubethaum.advance-ready
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.advance-ready.example1
---

Install [Field Notes](field-notes.md) and [unlock it](open-notes.md). Start at stage 0 with two sticks in your inventory. Run `/advance_ready` as a player with permission level 2 in a test world.

Save this in `kubejs/server_scripts/advance-ready.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.canAdvance(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.advance(player, entry, consume)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `consume` | `true` | Enable the normal advancement option, which consumed the required sticks in this test. |

`ThaumProgress.stage(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('advance_ready')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Check the current obtain requirement.
    let ready = ThaumProgress.canAdvance(player, id)
    // Request advancement with the explicit boolean option enabled.
    let changed = ThaumProgress.advance(player, id, true)
    // Read the resulting stage.
    let stage = ThaumProgress.stage(player, id)
    console.info('Ready ' + ready + ' ' + changed + ' ' + stage)
    return 1
  })
  event.register(command)
})
```

## What it does

Running `/advance_ready` with permission level 2 produced `Ready true true 1`. Without the sticks the default call left the player at stage 0. The successful attempt consumed both sticks.
