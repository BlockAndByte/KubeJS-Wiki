---
title: "Register a spell book"
topic_id: addon.isskjs.spellbook
kind: guide
addon_id: isskjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.isskjs.spellbook.example1
---

Requires [Iron’s Spells JS 6.5-3.16-r3](https://modrinth.com/mod/isskjs/version/tW0HiAWr).

`kubejs/startup_scripts/isskjs_spellbook.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'field_notes'` | The registry name for the new entry. |
| `type` | `'irons_spells_js:spellbook'` | Selects the builder type. |

## Example

```javascript
// Add the item during startup.
StartupEvents.registry('item', event => {
	// Use field_notes as the item ID and irons_spells_js:spellbook as the builder type.
	event.create('field_notes', 'irons_spells_js:spellbook')
})
```

## What it does

Registers `kubejs:field_notes` with the spell book builder. The client recognized the item ID.
