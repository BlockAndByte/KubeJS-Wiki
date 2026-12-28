---
title: "Reset a test player’s research"
topic_id: addon.kubethaum.reset-research
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.reset-research.example1
---

**This clears research progress.** Only install this example in a throwaway test world. Run `/reset_research` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/reset-research.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.reset(player)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |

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
  let command = event.commands.literal('reset_research')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    ThaumProgress.reset(player)
    let known = ThaumProgress.known(player).size()
    let completed = ThaumProgress.completed(player).size()
    console.info('Reset ' + known + ' ' + completed)
    return 1
  })
  event.register(command)
})
```

## What it does

Both lists were empty after resetting a player who had completed the tree.
