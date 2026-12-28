---
title: "Read a mob profile"
topic_id: core.server.mob-profile
kind: guide
folders:
  - server_scripts
examples:
  - core.server.mob-profile.example1
---

Load this server script before opening the world.

`kubejs/server_scripts/mob-profile.js`

## Syntax

`pig.getProfile()` returns the profile of the pig created in the example. It takes no arguments.

## Example

```javascript
// Compare a pig’s profile with the entity that supplied it.
ServerEvents.loaded(event => {
  let pig = event.server.overworld().createEntity('minecraft:pig')
  let profile = pig.getProfile()
  console.info('Pig profile matches UUID: ' + profile.id.equals(pig.uuid))
  console.info('Profile name matches UUID text: ' + (profile.name === String(pig.uuid)))
})
```

## What it does

Both checks returned `true`. The profile uses the pig’s UUID as its ID and the text of that UUID as its name. Creating the entity here does not spawn it in the world.
