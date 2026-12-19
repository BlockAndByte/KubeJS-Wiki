---
title: "Set script loading priority"
topic_id: core.server.header-priority
kind: reference
folders:
  - server_scripts
---

A file using `// priority: 100` initialized a shared list before a file using `// priority=30`. Default priority ran next, followed by `// priority: -2`. With two priority headers, the later value won.
