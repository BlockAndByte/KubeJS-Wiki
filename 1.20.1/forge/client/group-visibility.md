---
title: "Hide a Painter object independently"
topic_id: core.client.group-visibility
kind: reference
folders:
  - client_scripts
---

Keep a rectangle outside the screen group when it needs its own visibility setting. The standalone rectangle stayed hidden with `visible: false`.

## Issues

During normal in-game rendering a rectangle inside a visible screen group still appeared even though the child had `visible: false`.
