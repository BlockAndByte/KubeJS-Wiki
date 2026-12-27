---
title: "Choose a fence gate sound"
topic_id: core.startup.gate-sound
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.gate-sound.example1
---

Save this in `kubejs/startup_scripts/gate-sound.js`. Restart the server.

## Syntax

`event.create(id, type).behaviour(name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'test_gate'` | Registry name for the new entry. |
| `type` | `'fence_gate'` | Selects the builder type. |
| `name` | `'bamboo'` | Name used to identify the entry. |

`.behaviour(name)` chooses gate behavior by wood name. The typed comparison used `WoodType.BAMBOO`.

## Example

```javascript
// Register blocks in the block registry.
StartupEvents.registry('block',event=>{
	// Pass the block ID and gate type, then select bamboo behavior.
	event.create('test_gate','fence_gate').behaviour('bamboo')
})
```

### Example with optional settings

Replace `event.create('test_gate','fence_gate')` with the following expression. Keep the rest of the chain in place.

`event.create('test_gate','fence_gate').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

Opening either test gate triggered the bamboo wood gate sound. The string and typed selections agreed.
