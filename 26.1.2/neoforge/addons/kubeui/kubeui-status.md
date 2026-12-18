---
title: Track status and combat events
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

## Combat and scheduled events

After dealing 3 damage, the player's presence changed to `in_combat`. When checked 105 ticks later, `KubeUICombatEvents.combatEnded` reported 3 damage dealt, no damage taken and a victory. Presence returned to `online`.

Scheduling a guild event twice with the same guild and event ID replaced the first schedule. Only the new name reached `KubeUIGuildScriptEvents.scheduledEventTriggered`.