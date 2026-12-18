---
title: Run a player command
topic_id: core.server.player-cmd
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-cmd.example
section: Server scripts
related:
  - core.server.register-a-command-with-an-argument
  - core.server.guide-commands-reset
  - core.server.player-cmd-silent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a brown wool with your main hand. Read the result in the server log.

```javascript
// Match minecraft:brown_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:brown_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get player from this event.
	const player = event.player
	player.runCommand('garden_check')
	console.info('player-cmd ' + player.entityTags().contains('garden_check'))
})
```

## What it does

Runs the public command below as the clicking player. Its callback added a tag to that player. The logged value checks for the tag.

## Register the command

Include this second listener in the same file.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('garden_check', event => {
	// Get sender from this event.
	const sender = event.player
	if (sender) sender.addTag('garden_check')
})
```
