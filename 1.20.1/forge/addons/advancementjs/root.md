---
title: "Register a root advancement"
topic_id: addon.advancementjs.root
kind: guide
addon_id: advancementjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.advancementjs.root.example1
---

Requires [AdvancementJS 2.9.4](https://modrinth.com/mod/advancementjs/version/VQzrob7v).

`kubejs/server_scripts/advancementjs_root.js`

## Syntax

`AdvJSEvents.advancement(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `AdvJSEvents.advancement` fires. |

Use `AdvJSEvents.advancement` to define the dirt trigger and register it as `dig`. The root entry uses the generated `/root` suffix.

## Example

```javascript
// Add an advancement for breaking dirt.
AdvJSEvents.advancement(event => {
	// Select dirt for the block destruction trigger.
	const dirt = event.TRIGGER.blockDestroyed(trigger => trigger.setBlock('minecraft:dirt'))
	// Create the advancement and set its title, description and icon.
	event.create('example:first_dig')
		.display(display => {
			display.setTitle('First dig')
			display.setDescription('Break a dirt block')
			display.setIcon('minecraft:iron_shovel')
		})
		// Name the criterion and supply its trigger.
		.criteria(criteria => criteria.add('dig', dirt))
		.rewards(rewards => rewards.setExperience(10))
})
```

## What it does

The registered ID is `example:first_dig/root`. The server loaded the title and the dig criterion. The example requests ten experience points. Player completion and payout have not been checked. The test excluded the generated demo script that expects a separate custom trigger.
