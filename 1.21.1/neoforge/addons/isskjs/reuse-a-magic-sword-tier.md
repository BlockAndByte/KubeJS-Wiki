---
title: "Reuse a magic sword tier"
topic_id: addon.isskjs.reuse-a-magic-sword-tier
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.reuse-a-magic-sword-tier.example1
---

Requires [Iron’s Spells JS 7.2-3.16-r2](overview.md).

Save this in `kubejs/startup_scripts/isskjs_reuse-a-magic-sword-tier.js`. Restart Minecraft.

## Syntax

`tier.useBaseTier(name, mergeAttributes)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'claymore'` | Tier whose properties form the starting point. |
| `mergeAttributes` | `true` | Controls whether the base tier’s attributes are merged. |

`useBaseTier(name, mergeAttributes)` selects a base weapon tier and whether to merge attributes.

## Example

```javascript
// Give a magic sword the existing claymore tier.
StartupEvents.registry('item', event => {
	// Set the new sword ID and its builder type.
	event.create('kubejs:hill_blade', 'magic_sword')
		.setTier(tier => {
			// Select the claymore tier and enable attribute merging.
			tier.useBaseTier('claymore', true)
		})
})
```

## What it does

The sword matched the claymore tier for uses, speed, attack damage bonus and enchantment value. These checks compare tier values before combat.
