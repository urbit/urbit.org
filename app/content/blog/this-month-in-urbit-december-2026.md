+++
title = "This Month in Urbit: December 2026"
date = "2026-12-25"
description = "Ship-inspector, new apps, computers in computers, and the Miladys getting after it."
summary = "December 2026's Urbit roundup covers ship-inspector, the glioblastoma terminal, jurbnl, u2do, ur2do, Urputer, the Realm revival, and seven apps from ~nosfyl, with runtime and app installation commands."
search_terms = [
    "this month in urbit",
    "december 2026 urbit",
    "ship-inspector",
    "%glioblastoma",
    "%jurbnl",
    "%u2do",
    "%ur2do",
    "urputer",
    "holium realm",
    "%ursketch",
    "milady apps",
    "~nosfyl",
    "self hosting",
    "personal software"
]

[extra]
ship = "~sarlev-sarsen"
image = "/images/urbit-dither-placeholder.png"
imageCard = "/images/urbit-dither-placeholder.png"
imageIndex = "/images/urbit-dither-placeholder.png"
tags = ["this-month-in-urbit", "ecosystem", "applications", "self-hosting", "agents", "native-clients"]
+++

![Placeholder artwork for This Month in Urbit: December 2026](/images/urbit-dither-placeholder.png)

Welcome to This Month in Urbit, where we share happenings from around the network and interesting experiments from the community. And of course, if you are reading this on release day, Merry Christmas! Once you've gotten your fill of the celebration and family time, slip away to your computer and experiment with some of the latest Urbit happenings.

Ready to get started? You'll need a running urbit and a curious attitude!

As always, you can get the default `vere` runtime:

```sh
curl -fsSL https://urbit.org/get-runtime.sh | sh
```

and then boot into the December "This Month In Urbit" pill:

```sh
urbit -w <moon-name> -G <moon-key> -u https://s3.us-east-1.amazonaws.com/urbit.orgcontent/tmiu-pills/tmiu-december.pill --http-port 8899
```

If you need help with self-hosting, share this page with your favorite AI and it will walk you through the different ways to run your ship.

## Further understanding your ship

![Placeholder artwork for Further understanding your ship](/images/urbit-dither-placeholder.png)

So you have managed to self-host your ship, but want to understand a bit more about what is going on with it? You could look at `+dbug` in the dojo. Or the `%dbug` dashboard. But maybe those are a bit daunting. Thankfully, Tlon's `~bosser-hatber` (fka `~rilfun-lidlen`) just [released 'ship-inspector'](https://x.com/nerveharp/status/2130489012892643606?a=yID3ZK9K4sgdCjAPaKc&s=20), a native desktop app with a Finder-like graphical interface for exploring the state of your running urbit.

Ship-inspector gives a familiar interface for exploring the "Apps" (aka Gall *agents*) running on your ship, your Ames connections, Clay desks, and Eyre state. Each element also comes with helpful documentation, plus there is a built-in Assistant for using AI to ask "What does all this even mean?!?"

If you've ever been curious to explore around your ship but needed a legible interface through which to do it, this is one for you. Currently, you will need to [compile from source](https://github.com/tloncorp/ship-inspector), but `~bosser-hatber` promises a dedicated binary is coming soon.

Still want to use `+dbug` from the terminal? `~sovbus-sovbus` is at your service with `%glioblastoma`, a new webterm front end. Copy your terminal output without having to remember which modifier key to click and drag with. Huzza! Install it over the network with:

```hoon
|install ~sovbus-sovbus %glioblastoma
```

## Naming things remains hard

![Placeholder artwork for Naming things remains hard](/images/urbit-dither-placeholder.png)

Harder even than spinning up urbit apps for yourself, now. So to go along with the oddly named terminal app we have a bunch of `urb`-ish apps: `%jurbnl`, `%u2do`, and `%ur2do`. All art is derivative, right?

From `~mogtus-sanlux`, we get [`%jurbnl`, a journal app](https://x.com/mogtus_sanlux/status/2132464277114261783) in the style of [jrnl.sh](https://jrnl.sh). The idea is simple: write *your* journal entries into *your* computer. And you can do it all from the dojo. Try it out in `%glioblastoma`; they make a nice pairing.

To go along with his journal, `~mogtus-sanlux` needed a todo list. [`%u2do` is exactly that](https://x.com/mogtus_sanlux/status/2132448017815085235). A todo list based on the [todo.txt](http://todotxt.com) concept. A concept so simple that their website still doesn't use `https://`.

The source code for both [`%jurbnl`](https://github.com/mogtus-sanlux/jurbnl) and [`%u2do`](https://github.com/mogtus-sanlux/u2do) is available on GitHub. You can also install them both from his distribution moon:

```hoon
|install ~rabdef-ticned-mogtus-sanlux %jurbnl
|install ~rabdef-ticned-mogtus-sanlux %u2do
```

Not to be left behind—like `http://` sites in a modern browser—resident mentalist/magician/master of persuasion `~minder-folden` (and everyone's favorite Hoon School dropout) took a shot at making an urbit app for himself. Enter [`%ur2do`](https://x.com/thezavant/status/2131826769757917662). It's a todo app. Also. What's impressive is not that it's a todo app. Or that the name has more letters than `%u2do`. But rather that `~minder-folden` made it.

We also have it on good authority that he made himself a workout tracker, with custom features for the specific fitness program he is following. What we don't have, though, are install commands or source repositories. Such is the world of personal, bespoke software. Bug `~minder-folden` on the network and see if he'll let you run his artisanal software...

## Computers in Computers

![Placeholder artwork for Computers in Computers](/images/urbit-dither-placeholder.png)

There are a growing number of 'founder-led' operating systems coming out of the agentic era. And even some wild [non-operating system computing approaches](https://x.com/0x0SojalSec/status/2132895156429054261). As agentic software creation continues to proliferate, we are seeing urbiters grab the bull by the horns and create the computing environments they've always wanted.

["Urputer" (*name in progress...*)](https://x.com/davetist/status/2132533343270948925) is underway from `~firmer-rovmyl`. From what we can tell, it's an urbit running in the browser. We've heard other rumors about Arvo runtime environments like this, but can neither confirm nor deny any details about their existence...

Also in the wings with an ambitious project is `~tansyr-tilbus`, the creator of `%ursketch`. He has [revived Holium's "Realm" codebase](https://x.com/Sovereign_Stack/status/2132595849502859405) to run with modern urbits and is working towards having a Linux build that comes with your urbit baked in at the ground floor. Talk to him about it (and convince him to call it "SketchyOS"). Interested in following along with the development or providing feedback? Join the group: `/1/group/~sarhut/v8ih13i`

## The Miladys are getting after it

![Placeholder artwork for The Miladys are getting after it](/images/urbit-dither-placeholder.png)

Adjacent to—or perhaps embedded in—the founder-led distro is the network of the community that uses it. The Miladys have long understood the presence and impact of network participation. Whether you call it 'Network Spirituality', a cult, or wrap it in a c-corp, the point is the same: a community building things for themselves and their friends. Whether it's shaping culture, amassing capital, or producing software... The act of creation itself coming together with some sort of shared vision can drive amazing impact.

In this case, Urbit's Milady cohort continues to get after it. `~raddem-tidwyt` has [put out apps on `~nosfyl`](https://x.com/nosfyl/status/2135744077849354735?M5=te3aFXRNCTi728dDZVc)—seven at this point. Want to see what he's been up to before filling your ship with more apps? [Head over to his site](https://nosfyl.tylerirl.com) and open Folio for a look around. Or just get installing:

```hoon
|install ~nosfyl %vantage
|install ~nosfyl %shortwave
|install ~nosfyl %sextant
|install ~nosfyl %drift
|install ~nosfyl %chibi
|install ~nosfyl %iron
|install ~nosfyl %entropy
```

And the above-mentioned work from `~firmer-rovmyl` on "Urputer"? He goes by [@davetist](https://x.com/davetist) on X.com, where he rocks a 'Radbro' PFP and a `$CULT` ticker in his bio.

So get out there, build things with your friends and grow a community that wants to have networked computers that they can trust to be theirs, forever.
