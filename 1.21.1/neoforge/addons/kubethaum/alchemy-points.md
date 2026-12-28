---
title: "Set and add theory points"
topic_id: addon.kubethaum.alchemy-points
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.alchemy-points.example1
---

Overwrite the Alchemy theory balance with 12 raw points, then add five. Run `/alchemy_points` as a player with permission level 2 in a disposable world. This command affects only the caller.

Save this in `kubejs/server_scripts/alchemy-points.js`. Run `/reload` before using the command. Check the KubeJS server log for the result.

## Syntax

`ThaumProgress.setKnowledgePoints(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `category` | Research category ID. |
| `points` | `12` | Raw knowledge points. |

`ThaumProgress.addKnowledge(player, type, category, points)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `category` | Research category ID. |
| `points` | `5` | Raw knowledge points. |

`ThaumProgress.knowledgePoints(player, type, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `category` | Research category ID. |

`ThaumProgress.knowledge(player, type, category)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `player` | Player whose state is read or changed. |
| `type` | `'theory'` | Kind of knowledge. |
| `category` | `category` | Research category ID. |

## Example

```javascript
ServerEvents.commandRegistry(event => {
  let command = event.commands.literal('alchemy_points')
  command.requires(source => source.hasPermission(2))
  command.executes(context => {
    let player = context.source.getPlayerOrException()
    let category = 'thaumaturge:alchemy'
    // Set the theory point balance.
    ThaumProgress.setKnowledgePoints(player, 'theory', category, 12)
    // Award five theory points.
    ThaumProgress.addKnowledge(player, 'theory', category, 5)
    // Read raw points.
    let points = ThaumProgress.knowledgePoints(player, 'theory', category)
    // Read whole knowledge units.
    let units = ThaumProgress.knowledge(player, 'theory', category)
    console.info('Theory ' + points + ' ' + units)
    return 1
  })
  event.register(command)
})
```

## What it does

The raw balance was 17. The whole-unit count was still zero.
