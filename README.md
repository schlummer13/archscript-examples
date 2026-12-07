# ArchScript examples

Architecture as code you can copy: real-shaped models from the architecture case studies,
drawn by GitHub on every push, reviewed with architecture rules and compared in pull requests.

**Use this repository as a template** (green button above) to get the workflow and the
examples in your own repository in a few seconds.

## This README draws its own diagram

The block below is the source. [archscript-action](https://github.com/schlummer13/archscript-action)
draws the diagram underneath and keeps it up to date.

```archscript
project Shop

element actor "Customer" as customer

boundary Backend {
  element service "Order Service" as orders {
    tech "Rust"
    owner "Team Checkout"
  }
  element database "Orders DB" as db {
    tech "PostgreSQL"
  }
  element queue "Order Events" as events {
    tech "Kafka"
  }
}

relation customer -> orders : buys
relation orders -> db : SQL
relation orders -> events : publishes
```

<!-- archscript:start -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/diagrams/readme-1-dark.svg">
  <img alt="Architecture diagram" src="docs/diagrams/readme-1.svg">
</picture>
<!-- archscript:end -->

## Examples

| Folder | What it shows | Article |
| --- | --- | --- |
| [ticket-shop](ticket-shop) | Waiting room, seat reservations, payments as a job: a shop for the 10:00 rush | [Ticket shop case](https://archscript.dev/blog/architecture-case-ticket-shop/?ref=github-examples) |
| [multi-tenant-saas](multi-tenant-saas) | Shared database vs. dedicated databases per tenant | [Multi-tenant case](https://archscript.dev/blog/architecture-case-multi-tenant-saas/?ref=github-examples) |
| [strangler-monolith](strangler-monolith) | A monolith cut into services, one reviewed step at a time | [Strangler case](https://archscript.dev/blog/architecture-case-strangler-monolith/?ref=github-examples) |
| [outbox-pattern](outbox-pattern) | Transactional outbox in an event-driven order flow | [Outbox case](https://archscript.dev/blog/architecture-case-outbox-pattern/?ref=github-examples) |
| [review-checklist](review-checklist) | A model that fails the review on purpose | [Review checklist](https://archscript.dev/blog/architecture-review-checklist/?ref=github-examples) |
| [code-drift](code-drift) | Imports in the code that the model doesn't know about | [Model drift](https://itnext.io/your-architecture-model-will-drift-heres-how-to-catch-it-cd8c118c9ff7) |
| [c4-review](c4-review) | Structurizr `workspace.dsl` reviewed with the same rules | [C4 review](https://archscript.dev/c4/?ref=github-examples) |

## Architecture changes in pull requests

Open a pull request that changes an `.archs` file and the action comments what was added,
changed and removed, with a diagram and the review score before and after.
See the [demo pull request](../../pulls).

## How it works

[`.github/workflows/archscript.yml`](.github/workflows/archscript.yml) runs the action:

- on pushes to `main` it draws every ` ```archscript ` block and `.archs` file and commits the SVGs
- on pull requests it checks the diagrams and comments the architecture diff
- every `workspace.dsl` gets a C4 review, every model with `code` paths a code drift check

## Edit the models

- In the browser: each example has an *Open in the Playground* link, no account needed
- In VS Code: [ArchScript for VS Code](https://marketplace.visualstudio.com/items?itemName=archscript.archscript)
- On Mac, iPad and iPhone: [ArchScript on the App Store](https://archscript.dev/?ref=github-examples)

Language reference: <https://archscript.dev/docs/>

## License

The example models and code in this repository are free to copy and adapt (MIT, see
[LICENSE](LICENSE)). ArchScript itself is not open source.
