---
layout: wiki
title: "Run a player command"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a brown wool with your main hand. Read the result in the server log.

```javascript
BlockEvents.rightClicked('minecraft:brown_wool', event => {
  if (event.getHand().name() !== 'MAIN_HAND') return
  const player = event.player
  player.runCommand('garden_check')
  console.info('player-cmd ' + (player.entityTags().contains('garden_check')))
})
```

## What it does

Runs the public command below as the clicking player. Its callback added a tag to that player. The logged value checks for the tag.

## Register the command

Include this second listener in the same file.

```javascript
ServerEvents.basicPublicCommand('garden_check', event => {
  const sender = event.getPlayer()
  if (sender) sender.addTag('garden_check')
})
```
