---
title: "Choose a value with SwitchMap"
topic_id: addon.modifyjs.choose-a-value-with-switchmap
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.choose-a-value-with-switchmap.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_choose-a-value-with-switchmap.js`. Restart Minecraft.

## Syntax

`SwitchMap.caseOf(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'gem'` | Key to look up or store. |
| `value` | `'diamond'` | Value to compare against the cases. |

`SwitchMap.defOf(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `() => { … }` | Supplies the fallback value when no case matches. |

`caseOf(key, value)` pairs a key and value. `defOf(callback)` supplies the default.

## Example

```javascript
// Map a label to an item name.
ServerEvents.loaded(event => {
	// Supply the label and its value.
	const gem = SwitchMap.caseOf('gem', 'diamond')
	// Supply a fallback case followed by the matching case.
	const items = SwitchMap.of(SwitchMap.defOf(() => 'stone'), gem)
	console.info('Gem: ' + items.get('gem'))
})
```

## What it does

The gem key returned diamond. An unknown key returned stone.
