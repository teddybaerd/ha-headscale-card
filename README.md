# Headscale Tunnel Card

Illustrated Home Assistant dashboard card for the [Headscale Monitor integration](https://github.com/teddybaerd/headscale-ha).
It draws your **active** Headscale connections as a plan, with IP address and last seen time.

**Requires** the [Headscale Monitor integration](https://github.com/teddybaerd/headscale-ha). The integration also ships a simpler tile card (`custom:headscale-monitor-card`); both can be used side by side.

| Dark | Light, router offline |
| --- | --- |
| <img src="screenshots/dark.png" width="400" alt="Dark theme"> | <img src="screenshots/light.png" width="400" alt="Light theme with an offline router"> |

History and device list unfolded: [screenshot](screenshots/open.png). All names and data are made up.

## Installation

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=teddybaerd&repository=ha-headscale-card&category=plugin)

Click the button, choose your Home Assistant instance and confirm. Or add it manually:

1. Home Assistant 2026.11 or later: **Settings → Marketplace → Add from link** (older: HACS → Custom repositories, type Dashboard) and enter `https://github.com/teddybaerd/ha-headscale-card`.
2. Install it and reload the browser.
3. Add the card **Headscale Tunnel Card** to a dashboard. The Headscale sensors are found automatically.

```yaml
type: custom:headscale-tunnel-card
```

## Options

All options are available in the visual editor.

| Option | Default | Meaning |
| --- | --- | --- |
| `title` | `Headscale` | Card title |
| `show_ip` | `true` | Show the IP address |
| `show_last_seen` | `true` | Show the last seen time |
| `illustration` | `true` | Illustrated header |
| `animations` | `true` | Animations (off with reduced motion) |
| `history` | `folded` | Last 24 hours: `folded`, `open`, `none` |
| `list` | `folded` | All devices: `folded`, `open`, `none` |
| `only_devices` / `hidden_devices` | all / none | Select or hide nodes |
| `router_devices` | automatic | Treat exactly these nodes as routers |
| `device_order` | by name | Show these nodes first |
| `config_entry` | all | One Headscale server only |
| `expiry_warning_days` | `14` | Warn before a node key expires |

## Good to know

- "Online" means connected to the Headscale control server. The lines are a schematic; they do not prove a peer-to-peer tunnel.
- "Last seen" comes from Headscale and can be old while a node is online.
- Availability and drops count routers only, from the Home Assistant recorder. Outages under 5 minutes are not counted.

## Credits and license

[MIT](LICENSE). The header illustration and the layout are adapted from [ha-vpn-card](https://github.com/juju35/ha-vpn-card) by juju35 (MIT).
