---
title: "Access the client in a timer"
topic_id: core.client.timer-context
kind: reference
folders:
  - client_scripts
---

Use `Client.level` inside callbacks from `Client.scheduleInTicks()` and `setTimeout()`. Both callbacks had a live level through `Client`. Their argument’s `client` field was undefined. The tick callback reported `ofTicks` as true and the 100-millisecond timeout reported false with `timer` equal to 100.
