---
title: Duplicate a black banner
topic_id: core.server.recipe-black-banner-duplicate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-black-banner-duplicate.example
section: Server scripts
related:
  - core.server.recipe-tipped-arrow
  - core.server.recipe-shield-decoration
  - core.server.recipe-black-bundle
  - core.server.recipe-leather-boots-dyed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_special_bannerduplicate` recipe under its original ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:black_banner_duplicate'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_special_bannerduplicate'
		}
	).merge({
		banner: 'minecraft:black_banner',
		result: {
			id: 'minecraft:black_banner'
		}
	}).id(id)
})
```

## What it does

Selects black banners for the duplication recipe. The output is another black banner.

## Modifiers

Use the field names in the example when changing this recipe.

{% include modifiers.md type="special" %}

Minecraft keeps this recipe in `misc` with an empty group. Calling `.category()` or `.group()` did not change those values.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
