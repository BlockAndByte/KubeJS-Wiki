---
title: "Toggle a research popup flag"
topic_id: addon.kubethaum.popup-notes
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.popup-notes.example1
---

Install [Field Notes](field-notes.md) first. Use an unlocked entry. This example sets and then clears its popup flag. Run `/popup_notes` as a player with permission level 2 in a disposable world. This command affects only the caller. See [Unlock a research entry](open-notes.md) for the starting state.

Save this in `kubejs/server_scripts/popup-notes.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.addFlag(player, entry, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `flag` | `'popup'` | Player flag on this entry. |

`ThaumProgress.hasFlag(player, entry, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `flag` | `'popup'` | Player flag on this entry. |

`ThaumProgress.removeFlag(player, entry, flag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |
| `flag` | `'popup'` | Player flag on this entry. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('popup_notes')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'kubejs:field_notes'
    // Mark the entry for a popup.
    ThaumProgress.addFlag(player, id, 'popup')
    // Read the popup flag.
    let marked = ThaumProgress.hasFlag(player, id, 'popup')
    // Clear the popup flag.
    ThaumProgress.removeFlag(player, id, 'popup')
    // Read the popup flag.
    let cleared = ThaumProgress.hasFlag(player, id, 'popup')
    console.info('Popup ' + marked + ' ' + cleared)
    return 1
  })
  event.register(command)
})
```

## What it does

The flag was present after adding it and absent after removal. This checks stored state only.
