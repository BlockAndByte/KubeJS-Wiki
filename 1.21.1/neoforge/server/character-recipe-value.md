---
title: "Read a recipe character"
topic_id: core.server.character-recipe-value
kind: reference
folders:
  - server_scripts
---

Wrapping `A` with `CharacterComponent.wrap` returned the number `65`. The null character returned `0`.

## Issues

> Passing these wrapped numbers back into `toString` or `isEmpty` raised a Java type error. Those methods expected a character.
