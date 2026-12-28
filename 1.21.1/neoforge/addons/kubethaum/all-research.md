---
title: "Grant all research to a test player"
topic_id: addon.kubethaum.all-research
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.all-research.example1
---

This changes the entire research tree. Use a new test player. Run `/all_research` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/all-research.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.grantAll(player)`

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
  let command = event.commands.literal('all_research')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    ThaumProgress.grantAll(player)
    let total = ThaumProgress.completed(player).size()
    let repeat = ThaumProgress.grantAll(player)
    console.info('All ' + total + ' ' + repeat)
    return 1
  })
  event.register(command)
})
```

## What it does

The player had 279 completed entries including the custom Field Notes entry. A second grant returned zero.
