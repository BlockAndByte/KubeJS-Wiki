---
title: Track quests, skills and dungeons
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

## Skills, quests and dialogue

With three skill points, a player could spend two on a prerequisite and one on its dependent node. Unlocking the same node twice failed. `respecSkillTree` returned all three points.

A quest with a target of two stayed active after one scripted increment. After the second, the server allowed completion once. Choosing the next dialogue node added both the starting and destination nodes to `dialogueHistory` in order.

## Dungeon progress

The second room stayed locked until the player visited the first. The boss could only be marked defeated after both visits. Opening the same chest twice counted once. `resetDungeon` cleared the chest count and locked the second room again.