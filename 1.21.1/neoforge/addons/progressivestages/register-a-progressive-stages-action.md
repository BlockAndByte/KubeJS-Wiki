---
title: "Register a Progressive Stages action"
topic_id: addon.progressivestages.register-a-progressive-stages-action
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.register-a-progressive-stages-action.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_register-a-progressive-stages-action.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.action(id, callback, metadata)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:mark'` | Identifies the entry. |
| `callback` | `player => { … }` | Defines the action performed when triggered. |
| `metadata` | `{ displayName: 'Mark the player' }` | Additional data supplied when performing the action. |

`action(id, callback, metadata)` registers a callback. A stage or an action dispatcher must invoke the action.

## Example

```javascript
// Supply an action ID, a player callback and display metadata.
ProgressiveStages.action('kubejs:mark', player => {
	player.addTag('marked')
	return true
}, { displayName: 'Mark the player' })
```

## What it does

Dispatching the registered action added the marked tag to the player. Registration alone does not run it.
