---
title: "Control debug output"
topic_id: core.server.console-debug
kind: reference
folders:
  - server_scripts
---

When `console.debugEnabled` was false, `console.debug` returned null. After enabling it, `console.debugf` returned a formatted log entry. Save the previous setting and restore it when finished.
