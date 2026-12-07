# Where does consistency live in an event-driven order flow?

An order is stored and an event is published. If one of the two fails, the systems disagree.
The transactional outbox writes the event into the same database transaction and a relay
publishes it afterwards.

Article: [Architecture Case: Where Does Consistency Live in an Event-Driven Order Flow?](https://archscript.dev/blog/architecture-case-outbox-pattern/?ref=github-examples)

### Order flow with a transactional outbox

The order and its event are written in one transaction, a relay publishes the event, consumers handle duplicates. Every critical element has an owner, everything in production is monitored: zero findings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="order-flow.archs-dark.svg">
  <img src="order-flow.archs.svg" alt="Order flow with outbox table and relay">
</picture>

[`order-flow.archs`](order-flow.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.tZTBb9owFMbv-Suecmq1tbtz2KGwderWlgFSD9OEXuwXcEnsyHag3cT_PtshcTKBxKG9IPv54_mXz59dafVMzMKj5qRNklBBJUkLuVbSkuSQjtfENqq2KaABdpjA3wTAEltDOiNkNnVTtZOkIX2iDBaEpS-VSgqrtJArSG815ijRly2uDPyqtOI1s0LJ38k-SbgqUcgGxP_B79DSGNJbwQjSsArzZhqIVAAP6pboDrdhmw6p-biO6iRXS8a0sIJh8RH6jAD7HhJHixka6rpPbuDiAPMBnEWZenHtsoIue5xLng1Qp8rYlab5zx_vDrxTehN6N2gzKvA1kGk_GlBNKKM_oi7fiWkfY0Zb97vMagPpFz-Em9oEKF-KGfuO-QZ7GZsWaHOly_OCdpwkRu5rXeSiCDxHQ_eEmtaqdmfdD96uq_atu1UD03qtzzbunMxNtWJkDHEItjWeVV3xjIi9BVm08EFZkTuP_ZoZuNjG7h5FQTpwlmE4gHxQnK6fzYBwPLt_C9PoxZKWWCyxEi5lV353cP5tBe_xLKtDxX-UvxG-VXzurj63D80Ipo_zBXxqplF6WO6E_qaPQEkCq1EaDGxR3ly6_9SakLdPx8V4Mr48ovcXY9S8ku4WMOJRExPZ6Zg7jrqkE5oYmBFw4nVFkL02dxJEr_HhwE53jYKBl076bbGYzpN_)

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
