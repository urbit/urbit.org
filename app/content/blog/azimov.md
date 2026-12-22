+++
title = "Azimov"
date = "2026-12-22"
description = "Private peer-to-peer networking with Azimuth identities and WireGuard, by ~datder-sonnet."
summary = "Azimov pairs permanent Azimuth identities with WireGuard for private peer-to-peer networks. ~datder-sonnet introduces the alpha, its multi-mesh support, current limitations, and plans for clients, permissions, and galaxy relays."
search_terms = [
    "Azimov",
    "Azimuth",
    "WireGuard",
    "~datder-sonnet",
    "private networking",
    "peer-to-peer VPN",
    "meshes",
    "Tailscale",
    "galaxy relays",
    "self-hosting"
]

[extra]
ship = "~datder-sonnet"
image = "/images/urbit-dither-placeholder.png"
imageCard = "/images/urbit-dither-placeholder.png"
imageIndex = "/images/urbit-dither-placeholder.png"
imageEmail = "/images/urbit-dither-placeholder.png"
tags = ["identity", "networking", "azimov", "self-hosting"]
+++

![Placeholder artwork for Azimov](/images/urbit-dither-placeholder.png)

## What is Azimov?

**Azimov** ([azimov.network](https://azimov.network)) is a peer-to-peer private networking tool built on Urbit's Azimuth identity layer. It gives every machine in your circle an encrypted WireGuard tunnel addressed by a permanent `~name` instead of an IP address or domain: no port forwarding, no central account server, and no running a full Urbit ship. Think of it as a decentralized alternative to Tailscale for connecting your own devices and sharing access with friends.

## Why Azimov?

Urbit asks people to adopt an entire new stack at once. Azimov takes a different approach: unbundle Azimuth (permanent, sovereign identity) and pair it with WireGuard to solve a problem people already have today.

That lands right in the sweet spot between personal and enterprise VPNs. Tailscale charges per user once you grow past a small group, requires friends to switch tailnets to reach a shared box, and routes coordination metadata through a proprietary server. With Azimov, a one-time `~name` lets you connect your devices and join multiple friends' meshes for SSH, file sharing, game servers, or local GPUs, and allows Azimuth to bootstrap the production and growth of Urbit.

---

## The layman's guide

1. Install Azimov on your laptop and servers (using the agent prompt below, or via Homebrew/Docker).
2. Log in with your Azimuth `~name`—your public keys already live on Azimuth, so no new account or password.
3. Add a friend's `~name`. Once they accept, your machines connect over an encrypted WireGuard tunnel (directly, or relayed through a galaxy behind strict NAT) so you can just `azi ssh ~friend` or copy files with no port forwarding.

---

## Current vs. Future

**Right now:**
- CLI + daemon on macOS and Linux (Homebrew or Docker)
- Direct encrypted WireGuard tunnels with automatic DERP relay fallback
- Multi-mesh support: one `~name` can belong to multiple meshes at once
- `azi ssh`, `azi ping`, and local hostname resolution (`ping zod` / `ping zod.azimov.network`) for accepted peers
- Single relay/peering galaxy (`~nut`) handling lookup and fallback while additional galaxies are being onboarded. Azimov is designed to be decentralized, but is currently running centralized until more galaxies spin up
- Alpha software. While we've been running it internally for some time, it's still unstable as we continue to iterate. Use at your own risk

**Where it's going:**
- More sponsor galaxies coming online so peering, relays, and metadata are distributed across operators
- Native macOS GUI, mobile client, Windows support, and moons
- Granular per-peer grants (ping, shell, specific port, exit node, etc.)
- Built-in chat (`azichat`) and sidecar apps—multiplayer game servers, shared local inference/GPUs
- Optional paid VPN exit nodes so galaxy/star/node operators can cover infrastructure cost

---

## Prompt for your Agent

```text
Help me set up and test an Azimov node (https://azimov.network) so I can connect to friends over an Azimuth-based WireGuard mesh.

1. Fetch https://azimov.network to confirm the current install and CLI instructions.
2. On macOS or Linux, install it via Homebrew:
   brew tap tnd/azimov https://tap.tnd.gg
   brew install azimov
   sudo azimuthd install-system-daemon
   (Ask me before running sudo.)
3. Walk me through `azi login` — stop and let me handle the wallet/key step myself.
4. Once `azi status` shows the node is up, explain how to run `azi mesh add ~friend`, accept a peer with `azi mesh accept ~friend`, and test with `azi ping ~friend` and `azi ssh ~friend`.
5. Keep notes on anything weird, broken, or confusing in the setup flow so I can report it to the maintainers.
```

---

## Call to action

Find yourself with some extra time over the Christmas break? Spin up an Azimov node on a spare box, a VPS, or your laptop and let me know how it goes. Ping me on Urbit (`~datder-sonnet`) or on X `@TrueNorthD`.

Better yet: build something fun on top of it and show it off. Stand up a holiday game server behind your `~name`, expose a local model to your friends, host a tiny service you don't want on the public internet, or—if you're holding a galaxy—let's talk about getting your relay online.

## Resources

- Urbit group: [`~sidhes-nilmes/true-north-digital-community`](web+urbitgraph://group/~sidhes-nilmes/true-north-digital-community)
- Docs and install guide: [azimov.network](https://azimov.network)
- Background / interview: [Contributor Spotlight: ~datder-sonnet](https://urbit.org/blog/contributor-spotlight-datder-sonnet)
