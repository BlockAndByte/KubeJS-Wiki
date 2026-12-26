---
title: Use player points in a quest
topic_id: addon.questjs.questjs-points
kind: guide
addon_id: questjs
folders:
  - server_scripts
examples:
  - addon.questjs.questjs-points.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set a numeric task to read `sample_quest_points` with `GREATER_THAN_OR_EQUAL` and a threshold of 5. Run `/samplepoints` as a player in a test world.

## Syntax

`player.persistentData.putInt(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'sample_quest_points'` | Name under which the value is stored. |
| `value` | `5` | Value stored under the specified key. |

`player.persistentData.putInt(key, value)` stores the score the task reads. This command allows players to set their own score. Use it only in a test world.

## Example

```javascript
// Register a demonstration command that sets the caller's sample points.
ServerEvents.commandRegistry(event => {
	// Give the command a name and attach its action.
	event.register(event.commands.literal('samplepoints').executes(context => {
		// Store the number on the player who ran the command.
		const player = context.source.playerOrException
		// Key, value.
		player.persistentData.putInt('sample_quest_points', 5)
		console.info('Sample quest points set to 5')
		return 1
	}))
})
```

## What it does

The command stored 5 on the player. The numeric task stayed at zero with 4 points and advanced at 5. Removing the key left a fresh task at zero.
