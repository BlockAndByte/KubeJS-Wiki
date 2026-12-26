---
title: Register a ring item
topic_id: addon.kubecurios.register-a-ring-item
kind: guide
addon_id: kubecurios
folders:
  - startup_scripts
examples:
  - addon.kubecurios.overview.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

## Syntax

`event.create(id, type).slot(slot)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:audit_ring'` | The registry name for the new entry. |
| `type` | `'kubecurios:curio'` | Selects the builder type. |
| `slot` | `'ring'` | Slot to which this rule applies. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:audit_ring with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_ring', 'kubecurios:curio').slot('ring')
})
```

## What it does

Registers a scripted Curios item with a ring slot declaration. The registered class was checked on a headless server.

Next, [assign the ring slot to players](assign-and-validate-the-ring-slot.md).

In a separate inventory check, a scripted ring with an emerald texture appeared once in the Curios panel beside the player. After a server reload the panel opened without accessory slots. A fresh launch showed the slots again. If your slots disappear, check them after restarting before changing your script.
