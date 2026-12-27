---
title: Use the KubeJS local web server
topic_id: core.verification.local-web-server
kind: troubleshooting
examples:
  - core.verification.local-web-server.example
section: Verification tools
related:
  - core.verification.reload-server
  - core.verification.gametest
---

KubeJS exposes registry IDs, resolved tags, local files, and script diagnostics. It also accepts reload requests.

[Jump to accepted requests](#routes)

## Syntax

`Invoke-RestMethod <url>`

Use the port from the current game log. Add `-Headers $headers` to protected requests as shown below.

## Set up the connection

1. Open the instance's `minecraft` directory and check `kubejs/config/web_server.json`. Leave `public_address` blank to bind to localhost. Keep the configured `auth` token private.
2. Launch the game. Find the current address in the `Started the local web server` line in `logs/latest.log`. The server may pick another port when its preferred port is busy.
3. Load a world, then run this PowerShell example from the instance's `minecraft` directory.

```powershell
# Use the current Minecraft directory as the instance root.
$root = (Get-Location).Path
# Read the local web server configuration.
$config = Get-Content (Join-Path $root 'kubejs/config/web_server.json') -Raw | ConvertFrom-Json
# Locate the game log.
$log = Join-Path $root 'logs/latest.log'
# Find the most recent local web server address in the log.
$launch = Select-String -LiteralPath $log -Pattern 'Started the local web server at http://localhost:(\d+)' | Select-Object -Last 1
# Check that the authenticated web server is enabled and running.
if (-not $config.enabled -or -not $config.auth -or -not $launch) {
    throw 'Launch the instance with the authenticated KubeJS web server enabled.'
}
# Read the active port from the log match.
$port = $launch.Matches[0].Groups[1].Value
# Build the localhost address for this session.
$base = "http://127.0.0.1:$port"
# Prepare the configured authentication token for protected requests.
$headers = @{ Authorization = "Bearer $($config.auth)" }
# Send the request shown below to the local web server.
Invoke-RestMethod "$base/api/registries/minecraft/item/keys"
# Send the request shown below to the local web server.
Invoke-RestMethod "$base/api/console/server/errors" -Headers $headers
```

## Accepted requests
{: #routes}

These are the built-in routes registered by KubeJS 26.1.2-8.0.8, verified against the installed JAR. Addons can register additional routes. Open `/` on your running instance to see its registered routes.

`GET` reads data, `POST` requests an action, and `WS` opens a WebSocket to receive events. Replace parameters in braces with your values. For registry and tag lookups, write an ID like `minecraft:item` as `minecraft/item`. Load a world to query its loaded registries and resolved tags.

### Without authentication

| Method | Path | What it does |
| --- | --- | --- |
| `GET` | `/` | Opens the web server homepage and lists routes registered in the running instance. |
| `GET` | `/api` | Returns API capability IDs and their version numbers as JSON. |
| `GET` | `/api/mods` | Lists loaded mods with their IDs, names, and versions. |
| `GET` | `/api/mods/{id}/icon` | Returns the specified mod’s icon when it provides one. |
| `GET` | `/api/assets.zip` | Downloads a ZIP of assets assembled by KubeJS. |
| `GET` | `/api/registries` | Lists available registry IDs. |
| `GET` | `/api/registries/{namespace}/{path}/keys` | Lists entry IDs in the specified registry. |
| `GET` | `/api/registries/{namespace}/{path}/match/{regex}` | Lists entry IDs containing a match for the supplied regular expression. Use a slash-delimited expression and URL-encode it as one path segment. For example, use `%2Fstick%2F` to search for stick. A bare expression returns HTTP 400. |
| `GET` | `/api/tags/{namespace}/{path}` | Lists tag IDs in the specified registry. |
| `GET` | `/api/tags/{namespace}/{path}/values/{tag-namespace}/{tag-path}` | Lists the resolved entries in the specified tag. |
| `GET` | `/api/tags/{namespace}/{path}/keys/{value-namespace}/{value-path}` | Lists the tags that contain the specified registry entry. |
| `WS` | `/api/updates` | Receives update events broadcast by KubeJS. |

### With authentication

Send `Authorization: Bearer <token>` on these requests, including the WebSocket connection handshake. Replace `{type}` with `startup`, `server`, or `client`. Client routes are registered by the Minecraft client.

| Method | Path | What it does |
| --- | --- | --- |
| `GET` | `/api/browse` | Lists the available browse roots. |
| `GET` | `/api/browse/{directory}` | Lists files under the selected root. |
| `GET` | `/api/browse/{directory}/<file>` | Reads a file by its path relative to the selected root. |
| `GET` | `/api/console/{type}/errors` | Returns the collected errors for the selected script type. |
| `GET` | `/api/console/{type}/warnings` | Returns the collected warnings for the selected script type. |
| `WS` | `/api/console/{type}/stream` | Receives console messages for the selected script type. |
| `POST` | `/api/console/{type}/info` | Writes the plain-text request body to the selected console at info level. |
| `POST` | `/api/console/{type}/warn` | Writes the plain-text request body to the selected console at warning level. |
| `POST` | `/api/console/{type}/error` | Writes the plain-text request body to the selected console at error level. |
| `POST` | `/api/reload/startup` | Reloads startup scripts. Restart Minecraft to apply changes that require registration during startup. |
| `POST` | `/api/reload/server` | Requests Minecraft’s fixed `/reload` command. Requires a running Minecraft server, such as an open single-player world. |
| `POST` | `/api/reload/client` | Reloads client scripts. Available in the Minecraft client. |

The browse roots are `assets`, `data`, `startup_scripts`, `client_scripts`, `server_scripts`, and `logs`. Use `GET /api/browse` to discover the roots on your instance.

The console POST routes record messages. To run an arbitrary Minecraft command, use the in-game command interface or the Minecraft server console.

## Reload server resources

Use the same PowerShell session after the setup above. Wait for resource and recipe reload completion in `logs/latest.log` before checking script errors.

```powershell
Invoke-WebRequest "$base/api/reload/server" -Method Post -Headers $headers
```

Once the log confirms completion, check the errors:

```powershell
# Send the request shown below to the local web server.
Invoke-RestMethod "$base/api/console/server/errors" -Headers $headers
```

The endpoint invokes the fixed Minecraft `/reload` command.

## What it does

Reads the running instance over localhost. The root page lists the endpoints registered by the installed build.

## Response from the test server
{: #live-test-result}

The setup block returns two results in order, the item keys and the server errors. The test instance returned 1,506 keys including `minecraft:diamond` and an empty error list. The item count depends on installed mods. Both the registry and planks tag requests returned HTTP 200. The authenticated reload returned HTTP 204. The game log confirmed completion, and the authenticated error endpoint returned an empty array.

See also [list registered items](list-items.md), [read a tag](check-tag.md), [read server errors](read-errors.md), and [reload server resources](reload-server.md).
