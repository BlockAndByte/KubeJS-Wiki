---
layout: wiki
title: "Add a recipe note to research"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

With both Thaumaturge addons installed, target KubeThaum’s research event directly. Load the world after saving the script.

```javascript
// Select the research event provided by KubeThaum.
const research = Java.loadClass('org.bmp.kubethaum.ThaumaturgeEvents').RESEARCH
// Append a page without replacing the existing research stages.
research(event => {
	// Attach the existing crucible recipe to the note.
	event.edit('thaumaturge:alumentum', entry => {
		entry.addendum(page => page.text('Alumentum uses coal.').recipe('thaumaturge:crucible/alumentum'))
	})
})
```

## What it does

The loaded Alumentum research entry contains an additional note with its crucible recipe ID. A server script reload alone did not load the edit. The client received the note, but the initial Alumentum research spread still showed the original text. The note did not replace the opening pages.
