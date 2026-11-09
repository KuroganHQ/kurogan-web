---
title: 'Your developer or vendor left: what now'
description: 'What to do when your software developer or vendor quits: how to secure access, what to request at handover, and how to choose who takes the system over.'
lang: en
translationKey: developer-left
service: prevzatie
pubDate: 2026-11-09
draft: false
---

The developer who built your system has handed in their notice. Or your vendor has announced they are dropping the project, stopped answering, or doubled the price. The system still runs, but nobody else knows how it works, where it runs, or what to do when it goes down.

This article is for a business owner or operations lead in exactly that situation. We show what to secure in the first week, what to request at handover, what to avoid, and how to choose who takes the system over. At the end there is a checklist you can go through right away.

## The first week: secure access

While you are still in touch with the original person, access matters most. Without it, the system can be neither fixed nor moved. Write down where these are:

- **The source code.** The repository (GitHub, GitLab, Bitbucket or other) and who owns it.
- **Servers and hosting.** Where the system runs, whose account it is on, and who pays for it.
- **The domain and DNS.** Whose name the domain is registered in and when it expires.
- **Databases and backups.** Where the data is, whether it is backed up, and whether a backup can actually be restored.
- **Third-party services.** Payment gateway, email sending, SMS, maps, accounting, app store listings. Each has its own account and keys.
- **Passwords and keys.** Where they are stored and who knows them.

Ideally everything sits in your company's accounts and the original person only has access granted to them. If something is in their name, ask for a transfer now, while they are cooperating.

## Find out what you own

Look at the contract. Two questions matter: do you own the source code or only have a licence to use it, and is the vendor obliged to hand over the code, documentation and access when the work ends. If there is no contract or it is unclear, request the handover in writing, and if you are unsure, talk to a lawyer.

## What to request at handover

- The complete source code including its change history, not just the current files.
- How the system is deployed and started.
- A list of servers, services and accounts, with access.
- A current database backup.
- Any documentation, even incomplete, and a list of known bugs.
- An hour or two of conversation with whoever knows the system. Even a short call saves days of searching.

It is fine if some of this is missing. It can be traced in the code. But the more you get now, the cheaper the takeover will be.

## What to avoid

- **Do not change anything in a panic.** A system that runs should keep running until someone understands it.
- **Do not let the domain or hosting lapse.** A server switched off or a lost domain is a bigger problem than a departed developer.
- **Do not change passwords blindly.** If you need to revoke someone's access, find out first which integrations use it, or you may stop, say, your payments.
- **Do not buy a rewrite before anyone has reviewed the system.** A new vendor who proposes rewriting everything without seeing the code does not know what they would be rewriting.

## How to choose who takes it over

Ask a new vendor:

- **Do you start with an audit?** Anyone who promises a price and timeline without seeing the code is guessing.
- **Will the code and access be in our accounts?** Otherwise you will be in the same situation a few years from now.
- **Does the technology the system runs on bother you?** A good vendor can find their way around someone else's code on many stacks. Today AI helps with that too.
- **When do you propose a rewrite?** The right answer is "only once we know a fix will not do", not "right away".
- **How will we see what you are working on?** You should see the status of every request without having to ask.
- **How fast do you respond to a bug?** And is that in the contract?

## Checklist

- I know where the source code is and I have access to it.
- I know where the system runs, and the hosting and domain are paid and in the company's name.
- I have a current database backup that someone has tried to restore.
- I have a list of third-party services and access to them.
- I know what I own under the contract.
- I have at least a short description from the original person of how the system works.

If the first two points do not hold, start with them today.

## How to start

1. Go through the checklist and secure access while the original person is still available.
2. Write down what the system does and what needs to change first.
3. Tell us about your system. In a free 30-minute call we tell you whether we can take it over and what we will need. More on how a takeover works: [Software takeover from another vendor](/services/software-takeover/).
