---
title: Add a recipe note to research
topic_id: addon.kubethaum.kubethaum-addendum
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.kubethaum-addendum.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

With both Thaumaturge addons installed, target KubeThaum’s research event directly. Load the world after saving the script.

## Syntax

Use `event.edit(id, callback)` on the research event. `entry.addendum` appends a page with text and a recipe ID without clearing the existing stages.

## Example

```javascript
// Select the research event provided by KubeThaum.
const research = Java.loadClass('org.bmp.kubethaum.ThaumaturgeEvents').RESEARCH
// Append a page without replacing the existing research stages.
research(event => {
	// Attach the existing crucible recipe to the note.
	// ID, callback.
	event.edit('thaumaturge:alumentum', entry => {
		entry.addendum(page => page.text('Alumentum uses coal.').recipe('thaumaturge:crucible/alumentum'))
	})
})
```

## What it does

The loaded Alumentum research entry contains an additional note with its crucible recipe ID. A server script reload alone did not load the edit. The client received the note, but the initial Alumentum research spread still showed the original text. The note did not replace the opening pages.

## Find the addendum

After completing Alumentum research, turn to the next spread. The first page stayed the same. The next spread showed “Addendum 1” and “Alumentum uses coal.”
