---
title: "Register a sickle"
topic_id: addon.cucumberjs.sickle
kind: guide
addon_id: cucumberjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.cucumberjs.sickle.example1
---

Requires [CucumberJS 0.0.4-1.20.1](https://modrinth.com/mod/cucumberjs/version/9AooV7W5).

`kubejs/startup_scripts/cucumberjs_sickle.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'garden_sickle'` | The registry name for the new entry. |
| `type` | `'sickle'` | Selects the builder type. |

## Example

```javascript
// Add a sickle to the item registry.
StartupEvents.registry('item', event => {
	// Use garden_sickle for the ID and sickle for the tool type.
	event.create('garden_sickle', 'sickle')
})
```

## What it does

Registers `kubejs:garden_sickle` using the sickle builder.
