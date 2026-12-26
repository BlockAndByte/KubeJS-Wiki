---
title: Read a player’s quest state
check_scope: Server command
topic_id: addon.kubeui.quests
kind: guide
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubeui.quests.example
---

With KubeUI 0.4.0 installed, run `/huntstate` as a player and check the server log.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'huntstate'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.questState(player, quest)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `quest` | `'example_hunt'` | Quest whose current state should be returned. |

`KubeUIActions.questState(event.player, 'example_hunt')` Read this player's state for the hunt.

## Example

```javascript
// Register /huntstate and run this handler for each command.
ServerEvents.basicCommand('huntstate', event => {
	if (!event.player) return
	// Set the quest ID and define a goal of defeating two zombies.
	KubeUIActions.defineQuest('example_hunt', {
		title: 'Zombie hunt',
		objectives: [{ id: 'hits', type: 'kill', entity: 'minecraft:zombie', target: 2 }]
	})
	// Read this player's state for the hunt.
	const state = KubeUIActions.questState(event.player, 'example_hunt')
	console.info('Hunt: ' + state)
})
```

## What it does

Until the player accepts the quest, the server logs `Hunt: not_started`. Reading the state does not accept the quest.

## Further reading

- [Advance a quest objective](advance-a-quest-objective.md)
- <span id="dungeon-progress"></span>[Check dungeon room progress](check-dungeon-room-progress.md)
- <span id="skills-quests-and-dialogue"></span>[Set up a quest giver](set-up-a-quest-giver.md)
- [Unlock and refund skill points](unlock-and-refund-skill-points.md)
