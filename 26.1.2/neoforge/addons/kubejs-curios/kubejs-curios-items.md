---
title: Give an equipped emerald an armor bonus
check_scope: Armor on a cow
topic_id: addon.kubejs-curios.items
kind: guide
custom_run: true
addon_id: kubejs-curios
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
  - server_scripts
section: Addons
examples:
  - addon.kubejs-curios.items.example
---

Give an emerald a four-point armor bonus with KubeJSCurios 2.0.0. To wear it, also [create a gem slot](kubejs-curios-slots.md). Restart Minecraft after saving both scripts.

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

## Syntax

`CurioCapability.create().addAttribute(attribute, modifierId, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:armor'` | Attribute to modify. |
| `modifierId` | `'example:gem_armor'` | Identifier that distinguishes this modifier from others on the same attribute. |
| `amount` | `4` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'add_value'` | How the modifier changes the attribute. |

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

`addAttribute(attribute, modifierId, amount, operation)` adds four armor points. `setCurioCapability` attaches that capability to the emerald.

## Example

```javascript
// Change an existing item during startup.
ItemEvents.modification(event => {
	// Select the emerald and configure its item properties.
	event.modify('minecraft:emerald', item => {
		// Set the attribute, unique modifier ID, amount and operation.
		const bonus = CurioCapability.create().addAttribute('minecraft:armor', 'example:gem_armor', 4, 'add_value')
		item.setCurioCapability(bonus)
	})
})
```

## What it does

The bonus applies while the emerald is equipped as a curio. In the equipment check, a cow with a compatible slot gained four armor points and lost them again when the emerald was removed.

## Customize an existing item

In `ItemEvents.modification`, use `setCurioCapability` to attach behavior to an item. A second modification using `wrapCurioCapability` preserved the original tick handler. The original tick ran first, followed by its after-tick handler and then the wrapper’s after-tick handler.

The capability’s `canDrop` predicate returned a drop rule of `ALWAYS_DROP` for true and `ALWAYS_KEEP` for false. This tests how the rule is selected. Other handlers can affect the final drops.

## Further reading

- [Check attribute and slot tooltips](check-attribute-and-slot-tooltips.md)
- [Handle an equipped item breaking](handle-an-equipped-item-breaking.md)
- <span id="override-a-death-drop"></span>[Override a death drop](override-a-death-drop.md)
- <span id="override-item-behavior"></span>[Replace a capability and restrict equipment slots](replace-a-capability-and-restrict-equipment-slots.md)
