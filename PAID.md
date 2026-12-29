# Paid or partner-gated integrations

The Free Digital Content Claimer must remain free to use. Do not add a paid API, paid service, or integration
that depends on partner-only access to the free-product implementation. This file records sources that cannot
currently meet that requirement; it is not a request to add them.

## Fanatical catalogue discovery

- **Status:** Excluded from the free backlog unless an openly available, terms-compatible source is verified.
- Fanatical's [AI guidance](https://www.fanatical.com/for-ai) says its public MCP is for AI clients answering
  shopper questions and prohibits using it to copy the catalogue or monitor prices. That does not fit recurring
  free-key and paid-vs-free discovery.
- Fanatical's [product-feed documentation](https://www.fanatical.com/feeds/docs/) requires an API key and partner
  access. The published documentation does not state whether that access costs money; do not assume it is free.
- Do not scrape the storefront or poll the shopper MCP as a workaround. Reconsider only if Fanatical provides a
  no-cost data source whose terms explicitly permit this use.
