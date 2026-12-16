+++
title = "Contributor Spotlight: ~datder-sonnet"
date = "2026-12-15"
description = "A conversation with ~datder-sonnet about permanent identity, digital sovereignty, Azimov, and connecting personal computers."
summary = "~datder-sonnet discusses digital sovereignty and Azimov, an alpha peer-to-peer networking project built on Azimuth, including meshes, galaxy peering, and plans for clients and permissions."
search_terms = [
    "contributor spotlight",
    "~datder-sonnet",
    "Azimov",
    "Azimuth",
    "decentralized Tailscale",
    "private peer networks",
    "digital sovereignty",
    "permanent identity",
    "personal server",
    "meshes",
    "Nockchain",
    "Digital Bill of Rights",
    "Balaji",
    "local inference"
]

[extra]
ship = "~sarlev-sarsen"
image = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+QA+datder-sonnet/Blog_QA+datder-sonnet_Social.jpg"
imageCard = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+QA+datder-sonnet/Blog_QA+datder-sonnet_Social16_9.jpg"
imageIndex = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+QA+datder-sonnet/Blog_QA+datder-sonnet_Banner.jpg"
imageEmail = "https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+QA+datder-sonnet/Blog_QA+datder-sonnet_Hero.jpg"
tags = ["spotlight", "identity", "networking", "azimov"]
+++

![~datder-sonnet Contributor Spotlight Art](https://s3.us-east-1.amazonaws.com/urbit.orgcontent/Blog/Blog+QA+datder-sonnet/Blog_QA+datder-sonnet_Hero.jpg)

> **\~sarlev:** What first drew you into the idea that we needed to throw away and rewrite the entire networked computing stack?

**\~datder-sonnet:** It was around the time I found Urbit back in 2019 or 2020. At the time, there was a push to restrict speech on social media platforms. Whether it was Something Awful, 4chan, or Twitter, I grew up online participating in digital communities, so this was unsettling to say the least.

Between that and previously working for Big Tech, seeing the level of influence and control and regulatory capture that was going on, it was clear that there was a need for an alternative. When I found Urbit, I remember I couldn't stop thinking about it. I'd be at work or going for a walk and just thinking about the tech stack and the problems the project is trying to solve.

I didn't actually know about `~sorreg-namtyv` much before then; rather, I was coming at it from the tech, digital sovereignty, and freedom of expression angle. I found the repo on GitHub and saw some open issues. In my spare time, I opened pull requests for some of those tickets. One thing led to another, and that's how I ended up working with the Foundation and eventually Tlon.

> **\~sarlev:** For a lot of us, Urbit was this infohazard: once you learned about it, nothing else felt complete or like the right place to build our digital lives.

**\~datder-sonnet:** One hundred percent. It totally nerd-sniped me.

> **\~sarlev:** As you dug into the system, was there a favorite part that grabbed you, either technically or in how it changes the way you interact with your computer?

**\~datder-sonnet:** What really resonated with me at first was Azimuth: the permanent identities. Coming from a web application programming background, the idea that digital identity could be made sovereign and an OS-level primitive was compelling. It's connected to freedom of expression. Your identity is permanent and forever. It can't be taken away from you.

As I got more into the technical details, I started reading about the functional stack of the OS, Hoon and Nock. As a programmer experiencing the ball of mud that has materialized and all the problems that it entails, Urbit as the great reset of computing made sense.

> **\~sarlev:** What was your experience in legacy computing? Were there systemic pain points that Urbit made go away, even with its own different challenges?

**\~datder-sonnet:** My professional background is full-stack web application development at both big and small companies. I've reimplemented the same patterns over and over again when it comes to capabilities such as authentication, the user model, onboarding flows, and persistence.

A major appeal of Urbit is the tight integration of the identity and OS, as developers can use a handful of powerful platform primitives they would normally have to rebuild from scratch each time in Earth software.

Around the same time, I remember there were some apps in Apple's App Store that were getting yoinked from users' phones. The concept of a decentralized, peer-to-peer distribution system also really appealed to me. I thought that was a really compelling use case for developers to be able to share their work.

> **\~sarlev:** I remember downloading one of those apps. It was removed from the App Store, and if you updated your OS, it would stop working. That frustrated me: this is my computer, not yours. Why are you doing this to me?

**\~datder-sonnet:** One more note to that: I think you and I are both old enough to remember the early days of video games. There was no DLC. You would just pay for the whole thing, and it's yours.

I understand the financial motivations for the transition to the cloud-based model—the MBA-ification, so to speak. But we're from this era of simpler times, if you will, where this is your hardware, this is your software, this is your device. Urbit definitely embodies that ethos.

> **\~sarlev:** People seem to be feeling that again in this age of AI and subscriptions. What does it mean to you to have a forever computer that you can trust to be yours?

**\~datder-sonnet:** To your point about AI, there are two proposals from House lawmakers—the [TRACE Act](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf) and the [SAFE AI Act discussion draft](https://sarajacobs.house.gov/imo/media/doc/safe_ai_act.pdf)—that would put new restrictions on access to some AI models and on releasing model weights. It seems to me that whoever can control these models will have tremendous influence in the future, because if you think about algorithmic feeds like TikTok or Twitter, they're using similar techniques to essentially brainwash the population at scale.

Tying this back to what I was saying about the pandemic era, certain viewpoints were suppressed, certain agendas were pushed forward at the detriment of the health and freedom of a lot of people. So I think it's going to be critical for people to understand how their computer works and to own their compute, to be able to have the freedom to use open weights.

Think about neural implants in the future. Do you want the free one that you get from Google that will blast ads in your face, or do you want your own sovereign Urbit implants?

This is something I've been thinking about a lot, man. A few years ago, I was inspired to write a little cheeky [Digital Bill of Rights](https://github.com/tomholford/dbor), and I put it on my GitHub. I was reply-guying Balaji, and he retweeted it, so it actually got some pretty good traction.

Where things are going, especially nowadays with this push to shut down models, maybe this is something people will be more interested in pursuing.


> **\~sarlev:** People are giving away not just their data but their compute: putting their digital lives into a box controlled by a company and interacting with it through that company's AI. What do you want to do with your own personal server in an ideal future?

**\~datder-sonnet:** I want to have sovereignty over my digital life: messages, calendar, finances, and so on. When outsourced to other providers, this data can be used to influence or monetize you. Going back to open weights, the same goes for inference: local models running on one's own hardware.

And speaking of distribution, California's Digital Age Assurance Act starts applying on January 1, 2027. Covered operating systems will have to ask for age or date of birth during account setup and provide age-bracket signals to apps. For devices set up earlier, providers must make that age-reporting interface available before July 1, 2027.

I wonder if users are aware of this coming future, and what the implications are. Hopefully Urbit will have its moment as more people experience this creeping invasion of privacy. So far it seems like users mostly don't care, but this progression could be a marketing moment for the ecosystem.


> **\~sarlev:** For many people, privacy isn't a selling point. They need something immediately valuable: “What have you done for me lately?” You've been working on an answer to that. What have you been building, and why?

**\~datder-sonnet:** I've been working on [Azimov](https://azimov.network), a project for forming private peer-to-peer networks using Urbit's Azimuth. In simple terms, think of it as a decentralized alternative to [Tailscale](https://tailscale.com).

This project allows you to connect various computers—servers, phones, laptops, a cloud VPS, whatever it may be—into your own virtual private network. Then you can grant access to one or more nodes in this network to others.

I'm not using the entire Urbit stack. I'm only using one piece of Urbit--Azimuth. Other projects have done similar things. For example, Nockchain pulled a piece out of the Urbit stack--Nock--and started using that. This is kind of an unbundling, if you will, because it is a bundle of multiple different technologies together.

A concrete use case: suppose you have a media server at home, with a collection of family photos and home videos. With Azimov, you can get access from another device and share it with a friend or family member without having to fiddle with finicky network configuration, authentication, firewalls, and security. It “just works.”

The concept of a `libazimuth` is the brainchild of my co-founder, `~finmep-lanteb`, who observed that the public keys published to Azimuth could be used independently of Arvo and Ames. I took his prototype and ran with it, fleshing it out into an alpha product.

> **\~sarlev:** Urbit points toward an ideal of computing, but it hasn't always done a good job bringing people along. Tlon Messenger is now a solid example of something that solves a problem and is yours, but we need more of those.
>
> More people are running personal servers for their AI agents. They discover Tailscale to connect their phone, laptop, and VPS. Then they want to give a friend access to a photo library or a service, without administering that friend's devices or making them switch networks. Urbit has thought about that end state, but requires people to more or less move everything at once. How can we bring some of it forward to help people get there?

**\~datder-sonnet:** Well said. Exactly. We need to meet people where they're at. They're not ready to make the full jump to this ideal, platonic future we have. How can we use some of this technology to meet them halfway?

> **\~sarlev:** What's the current state of Azimov, and what are the next steps?

**\~datder-sonnet:** A few weeks ago, I shipped the initial alpha version. Since then, I've fixed a few bugs and have been continuing to iterate.

For context, galaxies are responsible for peering. When your planet initiates a connection to a peer, it will query the sponsor galaxy to find its IP address before forming a direct peer-to-peer connection. At this point, there's only a single galaxy handling these requests. So while I've designed the project to work in a decentralized manner, it is still technically centralized until additional galaxies come online.

I've spoken with a few galaxy holders, and there are plans to spin up at least a few other nodes so we can validate, fix bugs, and continue to iterate on this concept before further socializing the project.

In the meantime, I've been working on a Mac GUI client to make it easy for new users to onboard. Also on the roadmap are moons, Windows support, and a more granular permissions model.

> **\~sarlev:** As more galaxies come online, what does that mean for decentralization? How does it compare with Tailscale or similar WireGuard-based solutions?

**\~datder-sonnet:** Tailscale is a centralized, proprietary solution. Their clients are open source, but their backend server is not. We don't really know what's happening in the backend or how they manage your account.

It uses an end-to-end encrypted WireGuard tunnel under the hood, so the provider cannot access your actual data. However, they can infer things from metadata, like which nodes are communicating with others. Of course, I'm not accusing them of anything, just saying that it is possible.

With Azimov, every galaxy serves as a peering node. In some cases when the network conditions are challenging, it also acts as an encrypted relay. For example, telecom carriers use what's called carrier-grade NAT, or CGNAT, where multiple subscriber devices share a single public IP address. This makes it difficult to connect to a phone from your laptop or server, since the carrier handles the routing from that one public IP to its own private IP on its own network.

The way both Azimov and Tailscale work in these scenarios is that they relay encrypted traffic through the peering node to the other peer instead of forming a direct peer-to-peer connection.

As more galaxies join the network, the peering and relay load will be distributed, and no single galaxy operator will be able to collect metadata on the entirety of the network. The privacy and resiliency will eventually surpass Tailscale.

> **\~sarlev:** If you take sovereignty too far, you end up alone on a desert island. You still want to participate in society. The important thing is being able to move between services without becoming totally dependent on one. Azimov seems like a way to participate in a network without opting into one centralized panopticon.

**\~datder-sonnet:** One thing I'll add: let's say you're running a small business or a wider family network. As you've pointed out before, Tailscale does have a free plan for personal use, but adding other users past a certain point can be tricky for non-technical people, and also starts to approach cost-prohibitive enterprise pricing.

There is a sweet spot for friends and family: a one-time purchase of a permanent identity has superior long-term economics compared to the monthly subscription model. This also unlocks additional use cases as it lowers the cost and barrier to entry.

> **\~sarlev:** What will people be able to do next? What might they want that isn't in place yet, or is outside Azimov's scope and better left to an Urbit ship or another project?

**\~datder-sonnet:** So far I'm taking inspiration from Tailscale to drive the Azimov roadmap. The goal is that eventually whatever you can do with Tailscale, you'll be able to do that with Azimov.

Beyond that, there are potential paths to explore based on user feedback, traction, and opportunities to commercialize. Similar to how Tailscale has partnered with Mullvad, one concept would be a paid VPN offering. Node operators could opt in to allowing traffic to exit through their device in exchange for a commission.

There are some other concepts I have not thought about too deeply, but hopefully in the future galaxy and star operators could eventually monetize their own assets this way. This mechanism could provide real intrinsic value to Azimuth beyond speculation, and potentially help bootstrap further Urbit development.

> **\~sarlev:** VPN exit nodes, CDNs, S3 buckets—there are a lot of things you could wire up here.

**\~datder-sonnet:** Yes. Inference, local inference, for abliterated models, especially if these bills go through. I think that would be a huge use case.

> **\~sarlev:** I have a nice GPU I'd happily let my friends use, but I haven't had a good way to give them access. I wanted to give `~lagrev-nocfep` access to an app on my machine, but I had to add him to my tailnet, and he had to switch out of his own. I just want to be me and access the things I'm allowed to access, wherever they are.

**\~datder-sonnet:** It's maddening. With Azimov, I have a feature called meshes. It's similar to tailnets, but it doesn't require you to switch accounts. Your `@p` can belong to multiple meshes at the same time.

Say one host has a GPU connected, and they give you permission to connect. Then another one has a group chat or a Quake server going, and you can connect to that mesh over there. Hopefully we'll get close to solving your pain point.

> **\~sarlev:** That sounds like a fun environment for AI-built multiplayer games, where you can use the same identity everywhere. You spin up a game, share it with your friends, and everyone uses their existing identities.

**\~datder-sonnet:** I'm glad you said that, because that is something I'm clanking on at the moment. I have multiple clankers going, and one of them is working towards getting a game server to work as a sidecar with Azimov. Hopefully it will be fun to play on the network. So stay tuned for that.

> **\~sarlev:** If you weren't working on Urbit, what would you be doing instead?

**\~datder-sonnet:** The older I get, the more I realize how little time I have for all the things I want to build. The way my mind works, I'm constantly thinking of concepts and ideas, and so I have a whole backlog of them.

Besides some programming projects I have cooking, I have some fashion concepts I'd like to explore, and also some ideas for film. But one thing at a time!
