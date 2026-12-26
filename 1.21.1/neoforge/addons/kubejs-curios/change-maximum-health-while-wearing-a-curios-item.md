---
title: "Change maximum health while wearing a Curios item"
topic_id: addon.kubejs-curios.change-maximum-health-while-wearing-a-curios-item
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.change-maximum-health-while-wearing-a-curios-item.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_change-maximum-health-while-wearing-a-curios-item.js`. Restart Minecraft.

## Syntax

`CurioCapability.create().addAttribute(attribute, id, amount, operation).modifyAttribute(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.max_health'` | Attribute to modify. |
| `id` | `'kubejs:heart'` | Identifier of this accessory modifier. |
| `amount` | `2` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'add_value'` | How the modifier changes the attribute. |
| `callback` | `context => { … }` | Changes the modifier supplied by the equipped accessory. |

`addAttribute(attribute, id, amount, operation)` registers the modifier. `modifyAttribute(callback)` allows changes to the active modifier list. The player needs a ring slot that accepts amethyst shards.

## Example

```javascript
// Store the last observed slot and modifier count for inspection.
global.heartAudit = {}

// Set the bonus on an existing item.
ItemEvents.modification(event => {
	// Select the amethyst shard and supply its configuration callback.
	event.modify('minecraft:amethyst_shard', item => {
		// Add two health points and then change that modifier to four.
		const rules = CurioCapability.create()
			// Supply the attribute, modifier ID, amount and operation.
			.addAttribute('minecraft:generic.max_health', 'kubejs:heart', 2, 'add_value')
			.modifyAttribute(context => {
				global.heartAudit.stack = context.stack.id
				global.heartAudit.slot = context.slotContext.identifier()
				global.heartAudit.id = context.identifier != null
				global.heartAudit.initial = context.modifiers.size()
				// Supply the attribute and modifier ID to remove.
				context.remove('minecraft:generic.max_health', 'kubejs:heart')
				// Supply the same attribute and ID, the new amount and addition operation.
				context.modify('minecraft:generic.max_health', 'kubejs:heart', 4, 'add_value')
				global.heartAudit.size = context.modifiers.size()
			})
		item.setCurioCapability(rules)
	})
})
```

## What it does

Equipping the shard raised maximum health from 20 to 24. Removing it restored 20. The active list contained one modifier.
