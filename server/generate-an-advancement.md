---
layout: wiki
title: "Generate an advancement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	event.json('kubejs:advancement/audit_torch', {
		criteria: { script: { trigger: 'minecraft:impossible' } }
	})
})
```

## What it does

Loads an advancement with an impossible trigger and a criterion named script.
