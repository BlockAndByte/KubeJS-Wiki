---
title: Apply a timed player status
check_scope: Server command
topic_id: addon.kubeui.status
kind: guide
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubeui.status.example
---

With KubeUI 0.4.0 installed, run `/warmup` as a player and check the server log.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'warmup'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when someone enters this command. The example requires a player. |

`KubeUIActions.applyStatus(player, status, duration)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `status` | `'example:warm'` | Status to apply to the player. |
| `duration` | `100` | Duration of the applied effect. |

`KubeUIActions.applyStatus(event.player, 'example:warm', 100)` Apply the named status to this player for 100 ticks.

## Example

```javascript
// Register /warmup and run this handler for each command.
ServerEvents.basicCommand('warmup', event => {
	if (!event.player) return
	// Set the status ID, display name and icon.
	KubeUIActions.defineStatus('example:warm', 'Warm', 'minecraft:coal')
	// Apply the named status to this player for 100 ticks.
	KubeUIActions.applyStatus(event.player, 'example:warm', 100)
	// Check this player for the same status immediately.
	const active = KubeUIActions.hasStatus(event.player, 'example:warm')
	console.info('Warm: ' + active)
})
```

## What it does

The server logs `Warm: true` immediately after applying the 100-tick KubeUI status. This status does not apply a vanilla potion effect.

## Status duration

Handle expiration separately from the countdown. For a two-tick status, `KubeUICombatEvents.statusTick` reported 2 and then 1. The next update removed the status without reporting zero.

## Further reading

- [Schedule a guild event](schedule-a-guild-event.md)
- <span id="combat-and-scheduled-events"></span>[Track combat presence](track-combat-presence.md)
