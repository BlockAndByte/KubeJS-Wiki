---
title: "Prepare Alumentum prerequisites"
topic_id: addon.kubethaum.prepare-alchemy
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.prepare-alchemy.example1
---

Prepare the path to Alumentum for a new player. This changes other entries in the research tree. Run `/prepare_alchemy` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/prepare-alchemy.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.prepare(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.status(player, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `entry` | `id` | Research entry ID. |

`ThaumProgress.known(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

`ThaumProgress.completed(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('prepare_alchemy')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let id = 'thaumaturge:alumentum'
    // Prepare the research prerequisites.
    ThaumProgress.prepare(player, id)
    // Read the research state.
    let status = ThaumProgress.status(player, id)
    let known = ThaumProgress.known(player).size()
    let completed = ThaumProgress.completed(player).size()
    console.info('Prepared ' + status + ' ' + known + ' ' + completed)
    return 1
  })
  event.register(command)
})
```

## What it does

Alumentum was in progress. The player knew six entries, five of them complete. Other packs can have different prerequisites.
