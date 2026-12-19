---
title: "Recognize obsolete script bindings"
topic_id: core.server.legacy-bindings
kind: reference
folders:
  - server_scripts
---

Use event groups such as `ServerEvents.loaded` and load Java classes with `Java.loadClass()`.

## Issues

A server tick script reported unsupported calls for `onEvent()`, `new onEvent()` and `java()`. Reading or assigning entries on the old `settings` object also failed, whether keyed by name, index or symbol.
