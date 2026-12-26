---
title: "Change a control category and modifier"
topic_id: addon.keybindjs.change-a-control-category-and-modifier
kind: guide
addon_id: keybindjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.keybindjs.change-a-control-category-and-modifier.example1
---

Requires [KeyBindJS 2101-1.0.1](overview.md).

Save this in `kubejs/client_scripts/keybindjs_change-a-control-category-and-modifier.js`. Restart Minecraft.

## Syntax

`modifyCategory(key, category)` uses translation keys. `modifyModifier(key, modifier)` changes the modifier for that action.

## Example

```javascript
// Move the sprint control and apply a modifier.
KeyBindJSEvents.modify(event => {
	// Put the sprint action in the miscellaneous controls category.
	event.modifyCategory('key.sprint', 'key.categories.misc')
	// Assign Alt as the modifier for sprint.
	event.modifyModifier('key.sprint', KeyModifier.ALT)
})
```

## What it does

Sprint was listed under Miscellaneous and had Alt as its default modifier. This check read the key mappings without simulating a key press.
