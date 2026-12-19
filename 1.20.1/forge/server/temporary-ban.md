---
title: "Set a temporary player ban"
topic_id: core.server.temporary-ban
kind: reference
folders:
  - server_scripts
---

The arguments to `player.ban` are the issuer, reason and duration in milliseconds. The isolated test recorded the supplied issuer and reason with exactly 10,000 milliseconds between creation and expiry. Both sides logged the disconnect. The entry was removed immediately, so reconnecting after natural expiry was not tested.
