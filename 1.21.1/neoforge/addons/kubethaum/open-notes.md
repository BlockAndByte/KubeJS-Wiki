---
title: "Unlock a research entry"
topic_id: addon.kubethaum.open-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.open-notes.example1
---

Install [Field Notes](field-notes.md) first. Check eligibility before unlocking the entry. Run `/open_notes` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/open-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.canUnlock(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.unlock(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.isKnown(player, entry)`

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
  let command = event.commands.literal('open_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Test whether the prerequisites allow unlocking.
    let ready = ThaumProgress.canUnlock(player, id)
    // Try to unlock the entry.
    if (ready) ThaumProgress.unlock(player, id)
    // Check whether the entry is known.
    let known = ThaumProgress.isKnown(player, id)
    // Read the current stage.
    let stage = ThaumProgress.stage(player, id)
    console.info('Open ' + ready + ' ' + known + ' ' + stage)
    return 1
  })
  event.register(command)
})
```

## What it does

A new player could unlock Field Notes. It became known at stage 0.
