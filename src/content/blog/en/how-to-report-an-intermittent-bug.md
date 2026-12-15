---
title: 'How to report a bug so a developer can reproduce it'
description: 'Copy a template for reporting intermittent bugs, see a filled-in example, and learn why your maintenance provider needs the time it happened.'
lang: en
translationKey: report-intermittent-bug
service: podpora
pubDate: 2026-12-14
draft: true
---

Tell the developer where the bug happened, what you did, what you expected, and what happened instead. If it only happens sometimes, include when it happened, with the time zone, and what it blocks. Your maintenance provider can use the time and environment to look for a matching error event. You don't need to send internal logs.

## What should you put in the report?

Name the screen or feature and number your steps. Add the environment (production or test), device, or browser if you know them. Copy the error message without sensitive information. If you include a screenshot, crop it to the relevant area and redact customer data. Don't send passwords, access tokens, or full log files. If you can't safely redact an attachment, leave it out.

Copy this template. If you don't know something, write “unknown”.

```text
Where it happened (screen, production/test, device or browser):
Steps:
1.
2.
What I expected:
What happened (include the error message with sensitive details removed):
First and last known occurrence (date, time, time zone):
How often it happened and what was different when it worked:
Impact on operations:
Attachment (optional, no sensitive information):
```

## What if the bug doesn't happen every time?

Record when the bug happened, not when you wrote the report. An approximate time window with the time zone is enough if you don't know the exact time. Say if you couldn't reproduce it. If you know how many attempts you made, include the count and note anything you noticed that was different when it worked.

If the bug has stopped work, use your agreed support channel to send what you know right away: where the problem is, when you first noticed it, and what has stopped. You can add steps or a screenshot later. Don't repeat a payment or any other irreversible action just to capture evidence.

## What does a completed report look like?

*Illustrative example:*

- **Where:** Warehouse, production, Chrome on a laptop.
- **Steps:** 1. In Warehouse, open Export. 2. Select Today. 3. Click Download CSV.
- **What I expected:** A CSV file downloads.
- **What happened:** I see “Export failed” and no file downloads.
- **When and how often:** First seen on 10 December 2026 at 09:14 CET. Between 09:14 and 09:21 CET, it failed on two out of five attempts. I didn't notice any difference when it worked.
- **Impact:** The warehouse team is preparing the data by hand for now.

## What does the maintenance provider do next?

If we already maintain your system, report the bug in Kumiba, where you can also track its status. The time and environment narrow our search: in the example above, we'd look for a production export error in the available records for that time window. If we find a matching event, we link it to the report. Even if we don't find one, we use your steps to try to reproduce the bug before changing the code. A person reviews the fix before deployment.

Under our [software maintenance and support service](/services/software-maintenance/), a 30-minute response around the clock means we pick up the report and start investigating, not that we fix it in 30 minutes. A fix within a few hours for a critical production bug depends on the agreed SLA and applies to systems we've delivered or maintain.

If we don't maintain your system yet, tell us what's wrong. When [taking over software from the previous vendor](/services/software-takeover/), we audit the system before agreeing response or repair times. If you're still deciding how to organise maintenance, see [when external maintenance is enough](/blog/php-developer-or-external-maintenance/).
