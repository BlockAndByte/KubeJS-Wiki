---
title: Track status and combat events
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

**Folder** [`kubejs/server_scripts/`](../server/index.md)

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

Applies a custom KubeUI status and checks it immediately. The command does not apply a vanilla potion effect. The test logged `Warm: true`.

## Status duration

For a two-tick status, `KubeUICombatEvents.statusTick` reported 2 and then 1 remaining. The status disappeared on the next update. No event reported zero.

## Combat and scheduled events

After dealing 3 damage, the player's presence changed to `in_combat`. At the check 105 ticks later, `KubeUICombatEvents.combatEnded` reported 3 damage dealt, no damage taken and a victory. Presence returned to `online`.

Scheduling a guild event twice with the same guild and event ID replaced the first schedule. Only the new name reached `KubeUIGuildScriptEvents.scheduledEventTriggered`.