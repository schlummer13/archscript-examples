# A model that fails the review

This small marketplace breaks the 14-point review checklist on purpose: twelve findings in
five elements. A frontend reads a database, a service uses another domain's database, two
services call each other, owners and monitoring are missing and the bank calls back over
plain HTTP.

Article: [The 14-Point Architecture Review Checklist You Can Automate](https://archscript.dev/blog/architecture-review-checklist/?ref=github-examples)

### Before the review

Open it in the Playground and fix the findings one by one. The score shows how much each fix is worth.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="before-review.archs-dark.svg">
  <img src="before-review.archs.svg" alt="Marketplace model with several architecture problems">
</picture>

[`before-review.archs`](before-review.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.lZHBTsMwDIbveQorZ3iBHZCYAIE0pEIrLghNbmq20DSJUheYUN-dtFvXbkwIbnb8O1_-Pz64N1IM9xhKYm9QkRBkqCLL8BqcZbIFyJSMoQCJC4xGAtbg-xK-BACTWoN8akh2Da5qePbBFY1i7eyLaIUoXIXawkLXrG2cd1sDpKbwrhWB3E8vk7seYabyAZNseO2s3J70LBU0a4XmDKZUgHYCKZAxx3pKuZofQJZFfshxNa8CpQ-LKeuYMHq70RZttHHSWoIb1_DozO_6LdB92JitHG7ICKu_-WvHr6JPpmDRLNFrkHO0ZQ_KYyFEIIPd1vBp5xdjtjN4vE6z3yRdMjOIQUxEu_f_W_UDtx9E0aA_1nQmDucxDZOjKuE2yxLxDQ)

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
