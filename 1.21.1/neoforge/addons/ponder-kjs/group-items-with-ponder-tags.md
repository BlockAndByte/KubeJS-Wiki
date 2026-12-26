---
title: "Group items with Ponder tags"
topic_id: addon.ponder-kjs.group-items-with-ponder-tags
kind: guide
addon_id: ponder-kjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.ponder-kjs.group-items-with-ponder-tags.example1
---

Requires [PonderJS 1.21.1-2.4.0+neoforge](overview.md).

Save this in `kubejs/client_scripts/ponder-kjs_group-items-with-ponder-tags.js`. Restart Minecraft.

## Syntax

`createTag(name, callback)` exposes the builder. The positional forms take a name, icon, title and description, with an optional item to include.

## Example

```javascript
// Group tools in Ponder.
Ponder.tags(event => {
	// Give this tag a name and configure it with a callback.
	event.createTag('field_tools', tag => {
		tag.icon('minecraft:diamond_hoe')
			.title('Field tools')
			.description('Tools for preparing soil')
			.items('minecraft:iron_hoe')
			.addIconToItems()
	})
	// Supply a name, icon, title and description.
	event.createTag('cutting', 'minecraft:shears', 'Cutting', 'Cutting tools')
	// Supply a name, icon, title, description and an associated item.
	event.createTag('digging', 'minecraft:diamond_shovel', 'Digging', 'Digging tools', 'minecraft:iron_shovel')
	// Use this name and callback for a tag outside the index.
	event.createTag('hidden_tools', tag => {
		tag.icon('minecraft:stone_hoe').title('Other tools').description('Extra tools').noIndex()
	})
})
```

## What it does

The index included the iron hoe and iron shovel. The diamond hoe remained absent even with `addIconToItems()`. Use `items()` to list the tool explicitly. A stick had no entry either.
