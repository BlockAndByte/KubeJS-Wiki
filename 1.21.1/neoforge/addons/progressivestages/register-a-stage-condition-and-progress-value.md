---
title: "Register a stage condition and progress value"
topic_id: addon.progressivestages.register-a-stage-condition-and-progress-value
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.register-a-stage-condition-and-progress-value.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_register-a-stage-condition-and-progress-value.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.condition(id, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:has_gem'` | Identifies the entry. |
| `predicate` | `player => { … }` | Decides which values match. |

`ProgressiveStages.progressCondition(id, callback, metadata)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:health'` | Identifies the entry. |
| `callback` | `player => { … }` | Checks whether the required progress has been reached. |
| `metadata` | `{ displayName: 'Current health' }` | Data checked when evaluating progress. |

`condition(id, predicate)` registers a yes-or-no check. `progressCondition(id, callback, metadata)` registers a number. Registering these hooks alone does not grant a stage.

## Example

```javascript
// Register a condition that checks the player's inventory.
ProgressiveStages.condition('kubejs:has_gem', player => {
	return player.inventory.contains(Item.of('minecraft:diamond'))
})

// Supply a progress ID, a numeric callback and a display name.
ProgressiveStages.progressCondition('kubejs:health', player => player.health, {
	displayName: 'Current health'
})
```

## What it does

The condition changed from false to true after a diamond entered the inventory. The progress value matched the player’s health. This checked registered callbacks through the stage dispatcher.
