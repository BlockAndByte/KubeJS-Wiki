---
title: Run commands and automate tasks
topic_id: tasks.run-commands-and-automate-tasks
kind: directory
directory: true
---

## Commands

- [Check for a command exception](../server/utilities/commands/guide-commands-exception.md)
- [Check for parsing errors](../server/utilities/commands/guide-commands-errors.md)
- [Check for the command’s block location](../server/utilities/commands/guide-commands-block.md)
- [Check the command player’s head slot](../server/utilities/commands/guide-commands-equipment.md)
- [Check the command player’s undead flag](../server/utilities/commands/guide-commands-undead.md)
- [Check the command registration environment](../server/utilities/commands/guide-collections-command-single.md)
- [Compare the command entity and player](../server/utilities/commands/guide-commands-entity.md)
- [Count parsed command nodes](../server/utilities/commands/guide-commands-node.md)
- [Count the command player’s active effects](../server/utilities/commands/guide-commands-effects.md)
- [Create a command reply on demand](../server/utilities/commands/guide-commands-lazy.md)
- [Get the argument type helpers](../server/utilities/commands/guide-collections-command-arguments.md)
- [Get the built-in suggestion helpers](../server/utilities/commands/guide-collections-command-suggest.md)
- [Get the command builder class](../server/utilities/commands/guide-collections-command-commands.md)
- [Get the command’s level](../server/utilities/commands/guide-commands-level.md)
- [Get the player running a public command](../server/utilities/commands/guide-commands-player.md)
- [Observe a server command](../server/utilities/commands/observe-a-server-command.md)
- [Read a command literal](../server/utilities/commands/guide-collections-command-literal.md)
- [Read a command name and its input](../server/utilities/commands/guide-commands-input.md)
- [Read a public command’s ID](../server/utilities/commands/guide-commands-id.md)
- [Read the command parser’s input](../server/utilities/commands/guide-commands-parse.md)
- [Read the command parser’s position](../server/utilities/commands/guide-commands-remaining.md)
- [Read the command source’s player name](../server/utilities/commands/guide-commands-source.md)
- [Register a command with an argument](../server/utilities/commands/register-a-command-with-an-argument.md)
- [Register a public command with basicPublicCommand](../server/utilities/commands/add-a-public-command.md)
- [Register a restricted player command with basicCommand](../server/utilities/commands/add-a-player-command.md)
- [Restore a command’s parse results](../server/utilities/commands/guide-commands-reset.md)
- [Run a player command](../server/utilities/commands/player-cmd.md)
- [Run a player command silently](../server/utilities/commands/player-cmd-silent.md)

## NeoForge events

- [Listen to a NeoForge event](../server/utilities/neoforge-events/listen-to-a-neoforge-event.md)

## Network messages

- [Receive client data](../server/utilities/network-messages/receive-player-data.md)

## Platform

- [Check for data generation](../server/utilities/platform/util-data-generation.md)
- [Check the active mod loader](../server/utilities/platform/util-loader.md)
- [Check the development environment](../server/utilities/platform/util-development.md)
- [Check the physical client environment](../server/utilities/platform/util-client.md)
- [Read the current thread name](../server/utilities/platform/util-thread.md)
- [Read the loader name](../server/utilities/platform/util-platform.md)
- [Read the pack mode](../server/utilities/platform/util-pack-mode.md)

## Scheduling

- [Cancel a pending server task by ID](../server/utilities/scheduling/scheduler-cancel-id.md)
- [Cancel a pending task](../server/utilities/scheduling/server-task-cancel.md)
- [Cancel a scheduled task by ID](../server/utilities/scheduling/server-task-cancel-id.md)
- [Cancel a task during the same tick](../server/utilities/scheduling/scheduler-order.md)
- [Read a background calculation](../server/utilities/scheduling/util-async.md)
- [Repeat a task every two ticks](../server/utilities/scheduling/server-task-repeat-ticks.md)
- [Repeat a task on a timer](../server/utilities/scheduling/server-task-repeat-time.md)
- [Reschedule a task](../server/utilities/scheduling/server-task-again.md)
- [Reschedule with a new delay](../server/utilities/scheduling/server-task-delay.md)
- [Reset a private task queue](../server/utilities/scheduling/scheduler-reset.md)
- [Run a background task](../server/utilities/scheduling/util-finish.md)
- [Run code on a tick interval](../server/utilities/scheduling/run-code-on-a-tick-interval.md)
- [Schedule a callback after a duration](../server/utilities/scheduling/server-task-time.md)
- [Schedule a callback in ticks](../server/utilities/scheduling/server-task-ticks.md)
- [Schedule a repeating server callback](../server/utilities/scheduling/schedule-a-repeating-server-callback.md)
- [Schedule a server callback](../server/utilities/scheduling/schedule-a-server-callback.md)

## Script lifecycle

- [Run a startup lifecycle script](../startup/utilities/script-lifecycle/run-a-startup-lifecycle-script.md)

## Server helpers

- [Check for a dedicated server](../server/utilities/server-helpers/server-dedicated.md)
- [Check the entity iterator](../server/utilities/server-helpers/server-entities.md)
- [List connected players](../server/utilities/server-helpers/server-players.md)
- [Look up a missing entity](../server/utilities/server-helpers/server-entity.md)
- [Look up the Overworld](../server/utilities/server-helpers/server-level.md)

## Time and durations

- [Choose a time conversion](../server/utilities/time-and-durations/compare-durations.md)
- [Add a whole TickDuration to an instant](../server/utilities/time-and-durations/guide-clock-add.md)
- [Add an explicit tick count with TemporalUnit](../server/utilities/time-and-durations/guide-clock-add-unit.md)
- [Check duration strings with readDuration()](../server/utilities/time-and-durations/guide-clock-parse-1m-5s.md)
- [Check whether a tick unit measures time or dates](../server/utilities/time-and-durations/guide-clock-precision.md)
- [Convert one tick to milliseconds](../server/utilities/time-and-durations/guide-clock-millis.md)
- [Convert text to a temporal amount with wrapTemporalAmount()](../server/utilities/time-and-durations/guide-clock-temporal.md)
- [Convert text to milliseconds with wrapDuration()](../server/utilities/time-and-durations/guide-clock-wrap.md)
- [Count ticks between two instants with between](../server/utilities/time-and-durations/guide-clock-between.md)
- [Format a tick count with toString()](../server/utilities/time-and-durations/guide-clock-single.md)
- [Format milliseconds with msToString()](../server/utilities/time-and-durations/guide-clock-format-short.md)
- [Read a duration using its own tick unit](../server/utilities/time-and-durations/guide-clock-units.md)
- [Read an integer tick count with intTicks()](../server/utilities/time-and-durations/guide-clock-integer.md)
- [Read the system clock](../server/utilities/time-and-durations/util-time.md)
- [Read the tick count with ticks()](../server/utilities/time-and-durations/guide-clock-count.md)
- [Subtract a whole TickDuration from an instant](../server/utilities/time-and-durations/guide-clock-subtract.md)
- [Use a zero-length duration](../server/utilities/time-and-durations/guide-clock-zero.md)

## Utilities

- [Cache a calculated value](../server/utilities/utilities/util-lazy.md)
- [Read a time-limited value](../server/utilities/utilities/util-expire.md)
- [Repeat a random sequence](../server/utilities/utilities/util-random.md)
