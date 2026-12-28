---
title: "Forget a research entry"
topic_id: addon.kubethaum.forget-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.forget-notes.example1
---

Install [Field Notes](field-notes.md) first. This removes progress on Field Notes. Run `/forget_notes` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/forget-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.forget(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.isKnown(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('forget_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Forget this entry.
    let changed = ThaumProgress.forget(player, id)
    // Check whether the entry is known.
    let known = ThaumProgress.isKnown(player, id)
    console.info('Forgot ' + changed + ' ' + known)
    return 1
  })
  event.register(command)
})
```

## What it does

The completed entry was forgotten and the known check returned `false`.
