---
title: Build dynamic text components
topic_id: core.server.text-special
kind: guide
folders:
  - server_scripts
examples:
  - core.server.text-special.example
section: Server scripts
related:
  - core.server.text-icons-arithmetic
  - core.server.text-icons-components
  - core.server.text-warn
  - core.server.text-icons-types
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`Text.keybind(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'key.jump'` | Key to look up or store. |

`Text.score(name, objective)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'Alex'` | Name used to identify the entry. |
| `objective` | `'points'` | Scoreboard objective whose score should be displayed. |

`Text.selector(selector)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `selector` | `'@a'` | Selector expression used to identify matching entities. |

`Text.selector(selector, separator)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `selector` | `'@a'` | Selector expression used to identify matching entities. |
| `separator` | `', '` | Text between the names of matched entities. |

`Text.keybind(key)` identifies a control. `Text.score(name, objective)` builds a score reference. `Text.selector(selector, separator)` accepts an optional separator.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Set the initial parts value.
	const parts = [
		Text.keybind('key.jump'),
		// Selector, objective.
		Text.score('Alex', 'points'),
		Text.selector('@a'),
		// Selector, separator.
		Text.selector('@a', ', ')
	]
	console.info('text-special ' + parts.map(part => part.contents.toString()).join(' / '))
})
```

## What it does

Builds a jump-key component, a score reference and two selectors. The log inspects their definitions. It does not resolve player names or look up a score.
