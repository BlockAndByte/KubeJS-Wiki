---
title: "Clear Curios attribute bonuses"
topic_id: addon.kubejs-curios.clear-curios-attribute-bonuses
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.clear-curios-attribute-bonuses.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_clear-curios-attribute-bonuses.js`. Restart Minecraft.

## Syntax

`CuriosJSEvents.attributeModifier(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `CuriosJSEvents.attributeModifier` fires. |

`CuriosJSEvents.attributeModifier(callback)` edits equipment modifiers. This example assumes a ring slot and an amethyst shard with one maximum health modifier.

## Example

```javascript
// Inspect an amethyst ring's existing modifiers before clearing them.
CuriosJSEvents.attributeModifier(event => {
	if (event.stack.id != 'minecraft:amethyst_shard' || !event.player) return
	// Read the current modifiers and select the first health bonus.
	const list = event.modifiers
	if (list.isEmpty()) return
	// Read the attribute and its modifier together.
	const entry = list.entries().iterator().next()
	// Keep the attribute key.
	const attribute = entry.key
	// Keep the modifier value.
	const bonus = entry.value
	// Save the event context and initial size.
	const stats = {
		player: event.entity == event.player,
		world: event.level != null && event.server != null && event.registries != null,
		size: list.size()
	}
	// Remove this attribute and modifier pair.
	stats.removed = event.removeModifier(attribute, bonus)
	// Restore that same pair before removing all bonuses for this attribute.
	event.addModifier(attribute, bonus)
	stats.entries = event.removeAttribute(attribute).size()
	// Add the pair again to check the final clear.
	event.addModifier(attribute, bonus)
	event.clearModifiers()
	stats.left = event.modifiers.size()
	event.player.persistentData.ringStats = stats
})
```

## What it does

The event reported one modifier. Removing it individually succeeded and removing the restored attribute returned one entry. Clearing the list left zero bonuses and the player retained 20 maximum health.
