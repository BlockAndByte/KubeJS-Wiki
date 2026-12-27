---
title: "Create a pickaxe tier"
topic_id: core.startup.tool-tier
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.tool-tier.example1
---

Save this in `kubejs/startup_scripts/tool-tier.js`. Restart the server.

## Syntax

`event.add(name, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'trial'` | Name used to identify the entry. |
| `callback` | `tier => { … }` | Configures the entry being added. |

`event.add(name, callback)` defines a named tool tier before the pickaxe registration uses it.

## Example

```javascript
// Define a tool material.
ItemEvents.toolTierRegistry(event => {
	// Name the tier and set its properties in the callback.
	event.add('trial', tier => {
		tier.uses = 321
		tier.speed = 7
		tier.level = 2
	})
})
// Select the item registry and provide the item builder.
StartupEvents.registry('item', event => {
	// Give the item ID and tool type, then assign the tier.
	event.create('trial_pick', 'pickaxe').tier('trial')
})
```

### Example with optional settings

Replace `event.create('trial_pick', 'pickaxe')` with the following expression. Keep the rest of the chain in place.

`event.create('trial_pick', 'pickaxe').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The pickaxe reports 321 durability, speed 7 and mining level 2. A MutableToolTier built from diamond copied its mining level, attack bonus, speed, durability, enchantability and repair ingredient. Read that ingredient with `vanillaRepairIngredient`. Changing the copy to 400 uses and speed 6 left diamond at 1,561 uses and speed 8. Iron and diamond tier copies kept mining levels 2 and 3. `getTag()` returned null on both copies, even though the original tiers exposed `minecraft:needs_iron_tool` and `minecraft:needs_diamond_tool`. With durability changed to 500 uses, both iron and diamond pickaxes recovered a gold block. Only the diamond pickaxe recovered obsidian. Each matched its vanilla counterpart for these two blocks.

## Related tasks

- [Change one existing tool](edit-tier.md)
