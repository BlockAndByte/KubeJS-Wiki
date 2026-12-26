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

## What it does

Opening either test gate triggered the bamboo wood gate sound. The string and typed selections agreed.
