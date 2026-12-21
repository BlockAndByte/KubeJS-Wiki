---
title: "Remove deprecated text wrappers"
topic_id: core.server.text-component-wrappers
kind: reference
folders:
  - server_scripts
---

Use `Text.literal('Guide')` directly wherever you need a text component. If an older script adds `.component()` or `.rawComponent()` to this expression, remove that final call.

Both methods returned the original component and wrote deprecation warnings to the server log. Removing the wrapper keeps the same text object.
