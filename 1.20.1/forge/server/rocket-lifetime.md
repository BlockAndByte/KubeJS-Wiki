---
title: "Set a firework rocket's lifetime"
topic_id: core.server.rocket-lifetime
kind: reference
folders:
  - server_scripts
---

Calling `options.createFireworkRocket(level, 2, 85, 3)` created an invisible rocket at the supplied position. Its initial LifeTime of 40 became 70 after `rocket.setLifetimeKJS(70)`. Creating the object alone does not launch it.
