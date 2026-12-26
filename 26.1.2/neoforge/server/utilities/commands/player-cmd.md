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
  - core.server.guide-commands-reset
  - core.server.player-cmd-silent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click brown wool with your main hand. Read the result in the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:brown_wool'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.runCommand(command)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_check'` | Command to run. |

`ServerEvents.basicPublicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'garden_check'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Handles an invocation of the public command. |

`sender.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'garden_check'` | Scoreboard tag added to the entity. |

## Examples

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
