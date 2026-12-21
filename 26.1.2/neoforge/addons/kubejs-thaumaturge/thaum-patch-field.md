---
title: Identify a catalyst patch
topic_id: addon.kubejs-thaumaturge.thaum-patch-field
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-patch-field.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the original recipe data without changing the recipe.

## Syntax

Check the original infusion JSON for `catalyst_patch` and the absence of `result` before selecting a schema.

## Example

```javascript
// Inspect the recipe before any script replacements.
ServerEvents.recipes(event => {
	// Find the recipe by its exact identifier.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'thaumaturge:infusion/verdant_charm_life') return
		// Read the fields directly from the original JSON.
		const data = recipe.json
		console.info('catalyst patch ' + (data.has('catalyst_patch') && !data.has('result')))
	})
})
```

## What it does

This infusion changes the catalyst through a patch. The ordinary infusion schema expects a result. The infusion patch schema read the patch from a copy of this recipe.
