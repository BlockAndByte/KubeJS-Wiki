---
title: Customize items and death drops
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

## Override a death drop

On a cow with a custom slot, `CuriosJSEvents.change` reported an emerald and then a diamond as the equipment changed. After the emerald was put back, `CuriosJSEvents.dropRules` applied an `always_drop` override to it. The `drops` event followed and one emerald appeared in the world despite the item’s own keep rule.

## Override item behavior

Use `setCurioCapability` to replace an earlier capability. After replacement, only the current use and break handlers ran. For changes that need the old behavior, see [how to wrap the capability](#customize-an-existing-item).

The slot and attribute tooltip handlers returned different text. The Fortune hook returned 3 and the Looting hook returned 2. These values describe what the hooks returned. Actual drops and the appearance of the tooltips were not checked here.
