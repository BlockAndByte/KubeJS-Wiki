---
title: "Read a JSON list or map"
topic_id: core.server.json-container
kind: reference
folders:
  - server_scripts
---

Use `Java.loadClass()` to load `dev.latvian.mods.kubejs.util.ListJS` for arrays or `dev.latvian.mods.kubejs.util.MapJS` for objects. Their `json()` helpers read a two-number array and a named item respectively. Both returned null for the malformed input `bad`.
