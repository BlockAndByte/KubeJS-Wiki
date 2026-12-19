---
title: "Handle a custom command"
topic_id: core.server.custom-command
kind: reference
folders:
  - server_scripts
---

Register `ServerEvents.customCommand` with the ID `pingprobe` and a callback. Running `kubejs custom_command pingprobe` from the server console gave the callback that ID and a null entity. Check for an entity before using player methods.
