---
title: Run a player command silently
topic_id: core.server.player-cmd-silent
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-cmd-silent.example
section: Server scripts
related:
  - core.server.guide-commands-reset
  - core.server.player-cmd
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click a black wool with your main hand. Read the result in the server log.

```javascript
// Match minecraft:black_wool, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:black_wool', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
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
// Name, command handler.
ServerEvents.basicPublicCommand('garden_check_quiet', event => {
	// Get sender from this event.
	const sender = event.player
	if (sender) sender.addTag('garden_check_quiet')
})
```
