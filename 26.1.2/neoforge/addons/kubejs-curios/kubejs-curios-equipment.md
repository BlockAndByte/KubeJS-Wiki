---
title: Read or clear a KubeJSCurios equipment slot
check_scope: Server slot lookup
topic_id: addon.kubejs-curios.equipment
kind: guide
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - server_scripts
section: Addons
examples:
  - addon.kubejs-curios.equipment.example
---

First [create the gem slot](kubejs-curios-slots.md) with KubeJSCurios 2.0.0. Equip the emerald and run `/checkgem` as a player.

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`event.player.curios().getEquippedStack(slotId, index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slotId` | `'gem'` | Accessory slot whose equipped item should be returned. |
| `index` | `0` | Position within this accessory slot type. |

`ServerEvents.basicCommand(command, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `command` | `'checkgem'` | The command name without a leading slash. |
| `callback` | `event => { … }` | Runs when `ServerEvents.basicCommand` fires. |

`getEquippedStack(slotId, index)` reads the first position in the gem slot at index zero.

## Example

```javascript
// Register /checkgem and handle each invocation.
ServerEvents.basicCommand('checkgem', event => {
	if (!event.player) return
	// Read the gem slot at index zero.
	const gem = event.player.curios().getEquippedStack('gem', 0)
	// Write the equipped item ID to the server log.
	console.info('Gem slot: ' + gem.id)
})
```

## What it does

The command writes `Gem slot: minecraft:emerald` to the server log. It leaves the item equipped.

## Read and clear equipment

Read a slot with `player.curios().getEquippedStack`. Passing `Item.empty` to `player.setEquippedCurio` cleared the equipped item on the server.

## Further reading

- <span id="change-armor-while-equipped"></span>[Check an armor bonus while equipped](check-an-armor-bonus-while-equipped.md)
- <span id="look-up-a-newly-equipped-item"></span>[Look up a newly equipped item](look-up-a-newly-equipped-item.md)
- <span id="remove-slot-modifiers"></span>[Remove slot modifiers](remove-slot-modifiers.md)
