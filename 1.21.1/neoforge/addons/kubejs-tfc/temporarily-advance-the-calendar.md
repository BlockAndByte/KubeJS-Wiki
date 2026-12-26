---
title: "Temporarily advance the calendar"
topic_id: addon.kubejs-tfc.temporarily-advance-the-calendar
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.temporarily-advance-the-calendar.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_temporarily-advance-the-calendar.js`. Restart Minecraft.

## Syntax

`calendar.transaction(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `step => { … }` | Runs the operation within a temporary calendar change. |

`step.add(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ticks` | `125` | Length of time in ticks. |

`transaction(callback)` passes a temporary calendar transaction to the callback. `add(ticks)` advances the calendar within it.

## Example

```javascript
// Check a temporary change to the server calendar.
PlayerEvents.loggedIn(event => {
	// Read the calendar for the player’s level.
	const calendar = TFC.calendar.getCalendar(event.player.level)
	// Save the current tick before the transaction.
	const start = calendar.getTicks()
	calendar.transaction(step => {
		step.add(125)
		console.info('Temporary change: ' + (calendar.getTicks() - start))
	})
	console.info('Remaining change: ' + (calendar.getTicks() - start))
})
```

## What it does

Inside the callback the server calendar advanced 125 ticks. Immediately after the callback the difference was zero.
