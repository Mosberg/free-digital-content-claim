# Security Policy

## Reporting a Vulnerability

If you have found a security vulnerability in **Free Digital Content Claimer**, please report it privately so we can address it before it affects users.

> **Bought something by accident?** Turn off automatic claiming or uninstall the extension immediately, then request a refund directly from the store. Once that is handled, send us a report with the date, time, and total of the order.

### What to include

Please provide as much detail as possible so we can reproduce and fix the issue quickly:

- **Environment:** The extension version and your browser (including version)
- **Summary:** What the issue is, what causes it, and what an attacker could do with it
- **Reproduction:** Step-by-step instructions to trigger the behavior
- **Suggested fix:** Optional — a patch, pull request, or explanation of how to resolve it

> **Privacy note:** Never include passwords, session cookies, API keys, or payment details in your report.

## In Scope

Please report issues involving:

- **Unexpected charges:** Any flow that results in an order that costs money
- **Unauthorized control:** Another website, extension, or person controlling what the extension does
- **Data exfiltration:** Your store sign-in, settings, or claimed games leaving your browser without your action
- **Permission abuse:** The extension accessing a site or using a permission it shouldn't
- **Supply chain risks:** Issues in the build process, workflows, or dependencies that could alter what users install

## Out of Scope

Failed claims or broken functionality caused by a store changing its page layout are not security vulnerabilities. Please use **Report a problem** in the extension popup for those.

## New directory/provider integrations

Providers and resources listed in `DIRECTORY.md` must not weaken the existing security model:

- Discovery integrations may link to external providers but may not expose credential or account data.
- Asset results must display source/license metadata and must not imply commercial or redistribution clearance.
- Paid, trial, free-weekend, and subscription content must never be classified or automated as free-to-keep.
- New hosts must use optional access groups, except where repository release policy explicitly approves a required host.
- Provider-specific claim automation requires a fail-closed free-only gate and offline, canary, and live verification.
