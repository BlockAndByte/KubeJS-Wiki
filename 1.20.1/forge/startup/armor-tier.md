---
title: "Create a helmet tier"
topic_id: core.startup.armor-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-tier.example1
---

Save this in `kubejs/startup_scripts/armor-tier.js`. Restart the server.

## Syntax

`event.add(name, base, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'trial'` | Name used to identify the entry. |
| `base` | `'iron'` | Existing tier whose settings serve as a starting point. |
| `callback` | `tier => { … }` | Configures the entry being added. |

`event.add(name, base, callback)` derives a tier from iron. The helmet registration uses the new tier name.

## Example

```javascript
// Define an armor material.
ItemEvents.armorTierRegistry(event => {
	// Give the tier name, parent tier and callback.
	event.add('trial', 'iron', tier => {
		tier.durabilityMultiplier = 20
		tier.slotProtections = [1, 2, 3, 4]
		tier.toughness = 2
	})
})
// Select the item registry and supply a builder callback.
StartupEvents.registry('item', event => {
	// Give the item ID and armor type, then assign the tier.
	event.create('trial_helm', 'helmet').tier('trial')
})
```

### Example with optional settings

Replace `event.create('trial_helm', 'helmet')` with the following expression. Keep the rest of the chain in place.

`event.create('trial_helm', 'helmet').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The helmet reports 220 durability, four defense points and two toughness points. Omitting the parent used iron. With no adjustments, the default and explicit iron helmets each had 165 durability, 2 defense and zero toughness. An explicit diamond parent gave 363 durability, 3 defense and 2 toughness. The four entries in `slotProtections` apply to boots, leggings, chestplate and helmet, in that order. A durability multiplier of 20 gave those pieces 260, 300, 320 and 220 durability respectively. A MutableArmorTier created from diamond inherited its equip sound and diamond repair ingredient. Changing the copy to 4 toughness and 0.25 knockback resistance left the original values at 2 and 0.
