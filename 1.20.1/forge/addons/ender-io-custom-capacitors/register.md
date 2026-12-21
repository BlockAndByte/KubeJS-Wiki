---
title: "Register a capacitor"
topic_id: addon.ender-io-custom-capacitors.register
kind: guide
addon_id: ender-io-custom-capacitors
section: Addons
folders:
  - startup_scripts
examples:
  - addon.ender-io-custom-capacitors.register.example1
---

Requires [Ender IO Custom Capacitors 1.0.0](https://www.curseforge.com/minecraft/mc-mods/ender-io-custom-capacitors/files/7433686).

`kubejs/startup_scripts/ender-io-custom-capacitors_register.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'reserve_capacitor'` | The registry name for the new entry. |
| `type` | `'custom_capacitors:capacitor'` | Selects the builder type. |

## Example

```javascript
// Register a capacitor when the item registry opens.
StartupEvents.registry('item', event => {
	// Supply the item path and capacitor builder type. The builder sets the custom_capacitors namespace.
	event.create('reserve_capacitor', 'custom_capacitors:capacitor')
})
```

## What it does

The builder registers `custom_capacitors:reserve_capacitor`. Use that full ID when looking up the item. This check covered item registration only.
