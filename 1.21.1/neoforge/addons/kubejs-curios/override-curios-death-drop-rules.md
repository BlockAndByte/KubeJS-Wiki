---
title: "Override Curios death drop rules"
topic_id: addon.kubejs-curios.override-curios-death-drop-rules
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.override-curios-death-drop-rules.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_override-curios-death-drop-rules.js`. Restart Minecraft.

## Syntax

`event.addOverride(predicate, rule)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `stack => { … }` | Decides which values match. |
| `rule` | `'always_keep'` | Determines what happens to this slot on death. |

`event.addOverride(predicate, rule)` adds an item filter and a drop policy. `CuriosJSEvents.drops` exposes the looting level separately.

## Example

```javascript
// Apply these rules only to a player in a server world.
function hasCurioPlayer(event) {
	return event.player && event.entity == event.player
		&& event.server && event.level && event.registries
}

// Keep diamonds in Curios slots when a player dies.
CuriosJSEvents.dropRules(event => {
	if (!hasCurioPlayer(event)) return
	// Supply the item predicate and the rule for matching items.
	event.addOverride(stack => stack.id == 'minecraft:diamond', 'always_keep')
})

// Record the looting level supplied by the drops event.
CuriosJSEvents.drops(event => {
	if (hasCurioPlayer(event)) event.player.persistentData.lastCurioLooting = event.lootingLevel
})
```

## What it does

A server event with looting level 2 recorded 2. The keep rule matched a diamond and ignored a stick. This checked the event data without killing a player.
