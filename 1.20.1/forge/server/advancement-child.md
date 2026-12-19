---
title: "Add an advancement to a child list"
topic_id: core.server.advancement-child
kind: reference
folders:
  - server_scripts
---

Calling `root.addChild(other)` twice added one child to the story root. The adventure root still had no parent after the call. This changes the child list in memory. It does not reassign the parent.
