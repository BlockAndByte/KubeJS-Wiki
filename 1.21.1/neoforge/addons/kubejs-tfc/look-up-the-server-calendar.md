---
title: "Look up the server calendar"
topic_id: addon.kubejs-tfc.look-up-the-server-calendar
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.look-up-the-server-calendar.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_look-up-the-server-calendar.js`. Restart Minecraft.

## Syntax

`TFC.calendar.getCalendar(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `event.player` | Level whose calendar to read. |

`TFC.calendar.getCalendar` accepts a player, a level, a block entity, a client-side flag or no argument.

## Example

```javascript
// Check the player's calendar when they join.
PlayerEvents.loggedIn(event => {
	// Resolve the calendar for the joining player.
	const calendar = TFC.calendar.getCalendar(event.player)
	console.info('Calendar ready: ' + (calendar != null))
})
```

## What it does

In a server script, the player, overworld, chest block entity and no-argument forms all returned the same calendar as passing `false`.
