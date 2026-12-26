---
title: "Record a player milestone"
topic_id: addon.applied-kubejs.record-a-player-milestone
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.record-a-player-milestone.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_record-a-player-milestone.js`. Restart Minecraft.

## Syntax

`AE2Progression.grantMilestone(player, id, detail)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `id` | `'example:first_login'` | Identifies the advancement or milestone. |
| `detail` | `'Joined the world'` | Extra information associated with the milestone. |

`grantMilestone(player, id, detail)` records a milestone. `hasMilestone(player, id)` checks for it.

## Example

```javascript
// Record the first time a player joins.
PlayerEvents.loggedIn(event => {
	// Give the milestone to this player using an ID and a short description.
	const granted = AE2Progression.grantMilestone(event.player, 'example:first_login', 'Joined the world')
	console.info('First login recorded: ' + granted)
})
```

## What it does

The first grant returned true. Repeating it returned false and the ID appeared in the player’s milestone list.
