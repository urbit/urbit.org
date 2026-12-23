+++
title = "Azimov: hijacking earth networking for Azimuth"
date = "2026-12-22"
description = "Private peer-to-peer networking for Unix with Azimuth identities and WireGuard, from the urbiters at True North Digital"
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
image = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+Azimov/Blog_Azimov_Social.jpg"
imageCard = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+Azimov/Blog_Azimov_Social16_9.jpg"
imageIndex = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+Azimov/Blog_Azimov_Banner.jpg"
imageEmail = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+Azimov/Blog_Azimov_Mail.jpg"
tags = ["identity", "networking", "azimov", "self-hosting"]
+++

![Azimov article artwork](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+Azimov/Blog_Azimov_Hero.jpg)

## What is Azimov?

**Azimov** ([azimov.network](https://azimov.network)) is a peer-to-peer private networking tool built on Urbit's Azimuth identity layer. It gives every machine in your circle an encrypted WireGuard tunnel addressed by a permanent `~name` instead of an IP address or domain: no port forwarding, no central account server, and no running a full Urbit ship. Think of it as a decentralized alternative to Tailscale for connecting your own devices and sharing access with friends.

## Why Azimov?

Urbit asks people to adopt an entire new stack at once. Azimov takes a different approach: unbundle Azimuth (permanent, sovereign identity) and pair it with WireGuard to solve a problem people already have today.

That lands right in the sweet spot between personal and enterprise VPNs. Tailscale charges per user once you grow past a small group, requires friends to switch tailnets to reach a shared box, and routes coordination metadata through a proprietary server. With Azimov, a one-time `~name` lets you connect your devices and join multiple friends' meshes for SSH, file sharing, game servers, or local GPUs, and allows Azimuth to bootstrap the production and growth of Urbit.

---

## The layman's guide

1. **Install Azimov.** The [installation guide](https://azimov.network/docs/install/) supports Apple Silicon Macs and Linux on x86_64 or arm64. On Linux, install Homebrew first; the package targets glibc distributions such as Debian, Ubuntu, and Fedora. With Homebrew available, run:

   ```sh
   brew tap tnd/azimov https://tap.tnd.gg
   brew install azimov
   ```

   Prefer a container? Follow the separate [Docker guide](https://azimov.network/docs/docker/) for its image, environment file, and Compose configuration.

2. **Register the background service.** Run this once from your normal user account:

   ```sh
   sudo azimuthd install-system-daemon
   ```

   The administrator privilege lets the daemon open the network interface. This installs a startup job with launchd on macOS or systemd on Linux. If the installed daemon is stopped, start it with:

   ```sh
   azi start
   ```

3. **Log in with your Azimuth identity.** Run:

   ```sh
   azi login
   ```

   This uses Frame by default. For a browser wallet such as MetaMask or Rabby, use `azi login --browser` instead. The [Login guide](https://azimov.network/docs/login/) also covers master tickets and keys from a running ship. Read any networking-key reset prompt before proceeding. Login configures and starts your node; you don't need to run a full Urbit ship.

4. **Join a friend's mesh and connect.** Both of you install and log in. To reach a friend's machine, have them invite your identity from their machine:

   ```sh
   azi mesh add ~you
   ```

   Then, on your machine, accept their invitation and test the connection:

   ```sh
   azi mesh accept ~friend
   azi ping ~friend
   azi ssh ~friend
   ```

   Replace `~you` with your own Azimuth identity and `~friend` with theirs. An invitation stays pending until accepted; inbound access starts closed. To let them reach your machine too, repeat the invitation and acceptance in the other direction. The [Mesh guide](https://azimov.network/docs/mesh/) explains who runs each command and how to revoke access.

**If you get stuck after installing:**

- **Can't log in or start the node?** Start with [Login](https://azimov.network/docs/login/) for identity setup and [Usage](https://azimov.network/docs/usage/) for the difference between starting the daemon and connecting a configured node.
- **An invitation is pending or access is denied?** Check [Mesh](https://azimov.network/docs/mesh/) for the add/accept sequence and allowlist behavior.
- **A peer won't respond?** [Ping](https://azimov.network/docs/ping/) explains the connection checks and when ordinary hostnames work.
- **Need a shell or file transfer?** [SSH](https://azimov.network/docs/ssh/) covers ports, hostnames, and SSH configuration; [SCP](https://azimov.network/docs/scp/) shows how to copy files to an accepted peer.
- **Have broader questions?** See the [FAQ](https://azimov.network/docs/faq/) or ask in the [True North Digital community](web+urbitgraph://group/~sidhes-nilmes/true-north-digital-community).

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

1. Fetch https://azimov.network/docs/install/ to confirm the current install instructions, then read https://azimov.network/docs/login/ and https://azimov.network/docs/mesh/ for onboarding.
2. On macOS or Linux, install it via Homebrew:
   brew tap tnd/azimov https://tap.tnd.gg
   brew install azimov
   sudo azimuthd install-system-daemon
   (Ask me before running sudo.)
3. Walk me through `azi login` — stop and let me handle the wallet/key step myself.
4. To reach a friend's machine, have them invite my identity with `azi mesh add ~my-name`. Help me accept their invitation with `azi mesh accept ~friend`, then test with `azi ping ~friend` and `azi ssh ~friend`. Explain the reverse invitation if they also need access to my machine.
5. Keep notes on anything weird, broken, or confusing in the setup flow so I can report it to the maintainers.
```

---

## Call to action

Find yourself with some extra time over the Christmas break? Spin up an Azimov node on a spare box, a VPS, or your laptop and let me know how it goes. Ping me on Urbit (`~datder-sonnet`) or on X `@TrueNorthD`.

Better yet: build something fun on top of it and show it off. Stand up a holiday game server behind your `~name`, expose a local model to your friends, host a tiny service you don't want on the public internet, or—if you're holding a galaxy—let's talk about getting your relay online.

## Resources

- Urbit group: [`~sidhes-nilmes/true-north-digital-community`](web+urbitgraph://group/~sidhes-nilmes/true-north-digital-community)
- [Installation guide](https://azimov.network/docs/install/) and [full documentation](https://azimov.network/docs/)
- Background / interview: [Contributor Spotlight: ~datder-sonnet](https://urbit.org/blog/contributor-spotlight-datder-sonnet)
