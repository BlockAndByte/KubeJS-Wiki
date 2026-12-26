---
title: "List the dependencies of a stage"
topic_id: addon.progressivestages.list-the-dependencies-of-a-stage
kind: guide
addon_id: progressivestages
section: Addons
folders:
  - server_scripts
examples:
  - addon.progressivestages.list-the-dependencies-of-a-stage.example1
---

Requires [ProgressiveStages 3.2.0](overview.md).

Save this in `kubejs/server_scripts/progressivestages_list-the-dependencies-of-a-stage.js`. Restart Minecraft.

## Syntax

`ProgressiveStages.dependencies(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'showcase:grandmaster'` | Identifies the entry. |

`dependencies(id)` returns the immediate prerequisite list. `allDependencies(id)` follows nested prerequisites too.

## Example

```javascript
// Count the stages listed as direct dependencies for Grandmaster.
ServerEvents.loaded(event => {
	// Look up the built-in showcase stage by its ID.
	const paths = ProgressiveStages.dependencies('showcase:grandmaster')
	console.info('Listed paths: ' + paths.size())
})
```

## What it does

The default Grandmaster stage lists 20 paths and requires any three. For a new player, `missingDependencies(player, id)` returned three entries.
