---
layout: wiki
title: "Run a player command silently"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click a black wool with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:black_wool', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.runCommandSilent('garden_check_quiet')
	console.info('player-cmd-silent ' + player.entityTags().contains('garden_check_quiet'))
})
```

## What it does

Runs the public command below with feedback suppressed as the clicking player. Its callback added a tag to that player. The logged value checks for the tag.

## Register the command

Include this second listener in the same file.

```javascript
// Register the public command and its handler.
ServerEvents.basicPublicCommand('garden_check_quiet', event => {
	// Get sender from this event.
	const sender = event.getPlayer()
	if (sender) sender.addTag('garden_check_quiet')
})
```
