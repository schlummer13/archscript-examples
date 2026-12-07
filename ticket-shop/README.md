# Ticket shop that survives the pre-sale

A concert goes on sale at 10:00 and a hundred thousand fans hit the shop at once. The first
version is the shop everyone builds first: one frontend, one API, one database. The second
shapes the traffic and then protects the seats.

Article: [Architecture Case: A Ticket Shop That Survives the Pre-Sale](https://archscript.dev/blog/architecture-case-ticket-shop/?ref=github-examples)

### Version 1: the shop most teams build

Fans, shop, API, database, payment provider. Fine on a normal day; at 10:00 every request lands on the same API and the same database.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="1-first-version.archs-dark.svg">
  <img src="1-first-version.archs.svg" alt="First version of the ticket shop">
</picture>

[`1-first-version.archs`](1-first-version.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.nZBBSwMxEIXv-yuGnNUfsAdBUVEQiW7Ag4jMJtM2dZssybQq4n93kuK2oCD0NryXed_kjSkuyTIYb1-Ju0Ucm4YGWlFgWGdKoK4wZAWYYSbD5M1SDEzBgdpuQlmtz7IM8NkAMNkFqDt655NlViLEt1ACH6kHQ7gqEuM8w9OYoltb9jE8N18TQugbbwlUiYYzfVPjcfT76dHRf-k2efYWhyP4m-OQscf8A7o4rxzX72F0zDxP1N3fHvAPKYBSwOGlnK40flRVp7jxjlKFjVlqTzRg2a1Fw_HptskWro3R3c6tqrglrYWHy87svKKJJbe3IMf-MoQzBX4D)

### Version 2: ready for the pre-sale

A CDN for everything static, a waiting room that admits fans at the rate the backend can handle, seat reservations in Redis that expire on their own, payments as a job, and webhooks through their own ingress. The review reports zero findings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="2-pre-sale-ready.archs-dark.svg">
  <img src="2-pre-sale-ready.archs.svg" alt="Ticket shop with waiting room and seat holds">
</picture>

[`2-pre-sale-ready.archs`](2-pre-sale-ready.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.vZXfb9MwEMff81ec8grjD-gDErCxFVWjXSINCaHqmlxbr4mv2M5Khfa_c3baJl7HtMHgLfne-fzx_bDXhm-ocJCrYkUuW_I6SaiimrSDxpKB9CNqmwJamMtHksy40SWaLZyVC4KfCcDevSg1pB9OL4Oz__FGAEfFUvSKm3JeoaE0qLzRPvi4QjdnU0NOWLeWmrVybJReHK9yuLDwdW24bAqnWH8T9a6HsEBHG9xCeo3K-QhXzHXg2bTC1IgQgU0aauhEObBuWxE4XpEOcZ7DeW5QsoN9yMLIhgVWr-EpuDRbMq9gqBeGbJvuTavZiPbdeAjnu1WvwKqFRtcYgmJJxSomxq3fwz6d-D7nXZKUXKPSkGFFNqr13LB2pEtI28YB3zkB28pHhHxJP9ybGxvByXn_nKujkP68VQVBOtS38s_SlVkrBRR1UPs85xyhtGd70bIWKOWQyIQOrshDondry2p6QsR1RaWy_xrtkLHPppQt-tlir9j_nKoSHc7Q7oEsnL7vwUzLWcQzZutkQLLJ6G-4ft_nh5npt_p3f0Ec5gk-8awt5LoVpjciRJTZJHvhSexgNmxWvZhwHf4jnp3LI3V8PtBTSiljTkZjNcW16gDHhm9VuUe0a59tQ1Xo__CiwMnb8FgM4CLPx1ln9KLYoov7yCmyine4fY68girW7kIY7OaQZCLQdZ6dh7hHozqA7CyHyy9y7eb56Dj2bnwG7VXMTS_oznRw8m0t4Sajh1yithoA6dB_nee9Mh-vKIS2qR9fYR9Ikhd9vvfPzmD_eZTzvUf_1LtN5BWVB8kmvwA)

## Try this

Open version 2 in the Playground and let the shop talk to the database directly
(`relation shop -> orders_db`). The review reacts immediately.

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
