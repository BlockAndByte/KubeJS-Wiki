---
title: "Check for an experience ID"
topic_id: addon.pufferfishskillsjs.experience
kind: guide
addon_id: pufferfishskillsjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.pufferfishskillsjs.experience.example1
---

Requires [Pufferfish Skills JS 1.3.0](https://www.curseforge.com/minecraft/mc-mods/pufferfishskillsjs/files/9453189).

`kubejs/server_scripts/pufferfishskillsjs_experience.js`

## What it does

The lookup returns an optional value. The presence check returned false for the missing ID.

```javascript
// Look up an unregistered experience ID after startup.
ServerEvents.loaded(event => {
	console.info(SkillExperience.getExperience('example:missing').isPresent())
})
```
