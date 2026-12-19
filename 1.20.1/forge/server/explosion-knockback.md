---
title: "Check explosion knockback timing"
topic_id: core.server.explosion-knockback
kind: reference
folders:
  - server_scripts
---

The player was in the affected list and had zero velocity when the callback ran.

## Issues

Calling `event.removeKnockback()` during the callback did not prevent the push. After the explosion the player's velocity was nonzero and the hit-player map contained the player. The control without the call gave the same result.
