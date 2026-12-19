---
title: "Read a client setting"
topic_id: core.client.read-config
kind: reference
folders:
  - client_scripts
---

ClientProperties.get() returned the active client settings. Its two-argument get methods accepted string, boolean, integer and double defaults. After save() and ClientProperties.reload(), the stored integer 42 took precedence over the new default of zero.
