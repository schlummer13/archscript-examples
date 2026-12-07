# Multi-tenant SaaS: shared database, schema or database per tenant?

How you isolate tenants is one of the few early decisions that is expensive to change later.
The first model is the classic shared database with a `tenant_id` everywhere. The second is
the hybrid that holds up: shared by default, dedicated databases for the tenants that need them.

Article: [Architecture Case: Multi-Tenant SaaS](https://archscript.dev/blog/architecture-case-multi-tenant-saas/?ref=github-examples)

### Option 1: one shared database, a tenant_id everywhere

Cheapest and simplest to run, easy cross-tenant analytics. The review reports two findings, and every tenant is one missing `WHERE tenant_id` away from a data leak.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="1-shared-database.archs-dark.svg">
  <img src="1-shared-database.archs.svg" alt="SaaS with one shared database">
</picture>

[`1-shared-database.archs`](1-shared-database.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.rZK_TsMwEMb3PMXJE0jwAh2QKCAGGEpTiQGh6mJfWqP4j-wLDKjvjpPiNIGCGBj93ffZv7uzD-6FJEOJWBYFNWTIMtTBWSarQFy1kZ2hAJfeC8AI6D28FwBMcgtiSShZpKN7s8kkHqmCFaHpJOOsZhe03YC4DVijxU5m3ER48sGpVrJ29rnYFYVyBrWFuW6azt89kFkihVctCUQulnuhp6lGgcx05zhpolc-sXI0o_0Il_Fk0KwlNmcwBgXYjWAX-9HF47RDdYzrx5FfeIfw_wI3yLULZgKskLHCmIjLLQZScD2Hk7R7tLzWCqRrWmNPe_rYG9aqmuAvXORNoPLhftpCfuzPLRwBD5RuSUL_684vhnXPYHlTrr6Vh_F-redc8hyamEFiPniG8BHTBw)

### The hybrid: shared plus dedicated

Each domain owns its data and picks its isolation level: billing with a schema per tenant, projects pooled with row-level security, a dedicated database for enterprise tenants. The `shared_database` findings disappear.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="2-hybrid.archs-dark.svg">
  <img src="2-hybrid.archs.svg" alt="SaaS with shared and dedicated tenant databases">
</picture>

[`2-hybrid.archs`](2-hybrid.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.tZTBbtswDIbveQrCpxVoXyCHAe0SdMV28GoDOwxDwUhMqk2WBElxYBR999H2ZDuB12XrdjEg8qf48YdF5-03EhEKxGKxIE0VmQhbb00kIyF7tw_RVuTh2rkMMAA6B08LgEjiEbJ7QhEzPtqDYVH2mTZQElZtqLJGReuV2UF263GLBttwxF2AL85buRdRWfN18Tz03WGkAzaQXed3cNsfuq4pMXZem9o2k865xri1vjqvvfAqKoH6EuZBlOSvis0Dp2s-cIOSDHJmpTz7ZX3PFbtgmHB9oEZoi9__OdpC2gqVgRuldVvZtky4gXytBEGWkkUf6Bg3k4KB0kaOZV3kJ2UqTZC_xHwZFOB5AiYx4gbDhGx1A2-CeKQKwXHb3sCLKeiD3Byx5jbEnafi08fX8Z5Sjpbm_SMI854O2ampblrygqtD8X-ydbi_9dVZq0legreHK001aR5C7Pm-5uII-kyH_5x9xmIyteJt0mGveal45xWDP81OsyLJo0eS_TgMQWPJ9FeRSXjuKKdP8G9G8cS3cKDbgVdvh6W0hPdlmRdjPiVYkxbEEjwFq-s0xqw4vdQl3K-LclYy_HenmlQ7XtNaswR2YhQN1ZObfiM7crrX_QA)

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
