---
title: "Revoke Alumentum research"
topic_id: addon.kubethaum.revoke-alchemy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.revoke-alchemy.example1
---

Remove Alumentum progress. Test this on a disposable player because progression may affect dependent entries. Run `/revoke_alchemy` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/revoke-alchemy.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.revoke(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.status(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('revoke_alchemy')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'thaumaturge:alumentum'
    // Revoke the entry.
    ThaumProgress.revoke(player, id)
    // Read the research state.
    let status = ThaumProgress.status(player, id)
    console.info('Revoked ' + status)
    return 1
  })
  event.register(command)
})
```

## What it does

The granted entry returned to `UNKNOWN`.
