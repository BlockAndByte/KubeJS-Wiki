---
title: Run an active command with a cooldown
topic_id: addon.kubecurios.run-an-active-command-with-a-cooldown
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
  - server_scripts
examples:
  - addon.kubecurios.run-an-active-command-with-a-cooldown.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Add this to `kubejs/startup_scripts/` with the [ring slot configured](assign-and-validate-the-ring-slot.md).

## Syntax

`event.create(id, type).slot(slot).onActiveCommand(command, cooldownTicks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:skill_ring'` | Registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |
| `command` | `'audit_curio_skill_effect'` | Command to run. |
| `cooldownTicks` | `40` | Minimum interval between command activations in ticks. |

`.onActiveCommand(command, cooldownTicks)` names the command registered in the server file and sets the activation cooldown. The public command increments the server counter.

## Examples

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:skill_ring with the settings below.
	event
		// ID, builder type.
		.create('kubejs:skill_ring', 'kubecurios:curio')
		.slot('ring')
		// Command, cooldown ticks.
		.onActiveCommand('audit_curio_skill_effect', 40)
})
```

Add the command to `kubejs/server_scripts/`.

```javascript
// Register the public command and its handler.
// Name, command handler.
ServerEvents.basicPublicCommand('audit_curio_skill_effect', event => {
	// Access the persistent data used by this example.
	const data = event.server.persistentData
	// data.putInt: key, value. data.getIntOr: key, fallback.
	data.putInt('audit_curio_skill_count', data.getIntOr('audit_curio_skill_count', 0) + 1)
})
```

## What it does

Server-side activation runs the command once and starts a 40-tick cooldown. An immediate second request has no effect. Once the cooldown ends, the next request runs the command again.
