---
title: "Check whether an item rule matches"
topic_id: addon.progressivestages.check-whether-an-item-rule-matches
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.check-whether-an-item-rule-matches.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_check-whether-an-item-rule-matches.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.explain(player, category, action, target)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `category` | `'item'` | Category whose behavior is being explained. |
| `action` | `'use'` | Action whose result should be explained. |
| `target` | `'minecraft:bow'` | Selects the target of the call. |

`explain(player, category, action, target)` returns a decision map. The example assumes the bundled Ranger showcase rule and a player without the Ranger stage.

## Example

```javascript
// Check the bow restriction for the joining player.
PlayerEvents.loggedIn(event => {
	// Supply the player, target category, action and item ID.
	const decision = ProgressiveStages.explain(event.player, 'item', 'use', 'minecraft:bow')
	console.info('Bow rule matched: ' + decision.get('matched'))
})
```

## What it does

The bow matched a rule, the stick did not, and an invalid item ID returned an invalid target error. A match indicates a rule was found.
