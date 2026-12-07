# Breaking up a monolith without stopping the shop

An online shop on a PHP monolith, cut into services one step at a time with the strangler fig
pattern. Each step is its own model, so each step can be reviewed and checked before it ships.

Article: [Architecture Case: Breaking Up a Monolith Without Stopping the Shop](https://archscript.dev/blog/architecture-case-strangler-monolith/?ref=github-examples)

### Step 0: the monolith

One application, one database. Everything works until two teams want to deploy on the same day.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="0-monolith.archs-dark.svg">
  <img src="0-monolith.archs.svg" alt="PHP monolith with one database">
</picture>

[`0-monolith.archs`](0-monolith.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.lVGxTsQwDN3zFVbn9gc6MADDDZx0qN0QQy4xbSCNIyc9hBD_jtsrbQeExBLF9vN7Ly-R6RVNhqanqBR6HDBkGBMyFHdjyjQgpwJ0AvNTragXppAxWCiaTIxzOUPTWsKnAshoesEgX5ArlgVktHA6nAoZ0nuYtCZ9aFEPUy_rLsFTZLKjyY7Cs_paRXWM3hk9tZetIwXyLvez9LAUO-E_hCwmwy5eyYRUe-pKMJqznD2aNxrl5sKFnMFUQupdjC50m0lZz2LHl_C7XSukZ51wEb6_nV3a887f8aN5fPhPFIrRXwNY_wSqm33qNRza9tRswN1MkGtItbytEnJ5XNrA61ig4rQG8ae-AQ)

### Steps 1 and 2: a facade, the first service and the shortcut that bites

A routing facade sends `/products` to the new catalog service. Then the shipping service polls the monolith's orders table. It works on day one, and the review flags it: the new service is coupled to the monolith's internal schema.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="1-facade-and-shortcut.archs-dark.svg">
  <img src="1-facade-and-shortcut.archs.svg" alt="Monolith behind a routing facade, with a shipping service polling the monolith database">
</picture>

[`1-facade-and-shortcut.archs`](1-facade-and-shortcut.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.rZQ9b9wwDIZ3_wrC8xXdPXRo2iRDgrr1bUUR8CSerVaWVEm-xCjy3ytb8ldwAYLgNkt8ST58TdtY_ZuYh6rRJstIUkvKQ-fIQn7VOa9bsi4HdMCmU5YddKc42h6-8prgXwYwJdbo6RF7yH_ozgtVwzUy5DQWOI6PoxzAE2sgV7VQT_l4oR_V0LOU6I_atrAnbGOk1Up4bYdq-Y3FIyqMAY-1g5_MCi8Yyh0Yq3nHvNDqV4g_Z89ZxnWLQsEd1cj6DSkaI0PaoIZ8mB7utdJS-GaEbdNhg1velhvYMe0NoJxcoDSxF0Prd8AaYn-CRzsQ6qQFI_e2mZYBOHo8oKOE8eXzyM0PG-L7vvp-9y7mCPK6pVehvdT1xtOwNacwSticFKziRdyfVcKEd6M3bFPau_HWKGhZ8yAUp6fw4qIu8Ay3I04UbGi-GVJJcVGqxbSqEcYMaWddm6Nr29w65RXfrjt5FHIsdgHr1ouVeqflmlgeXmxZqZ2vLb1ctUtgBe8ySzJ-p_MvCD58mn4nBdzu92W1iNJ9UEwbV8DHVNadk82fegF0Itv7ZoAj6WjVOZUK8rQ4BfztgniRzGWCJvhTQLBjic6vcYoaLaUDbfkwTjBc0nnx2vNY8z8)

### Step 3: events instead of tables

The monolith publishes `OrderPlaced`, shipping consumes it and owns its data. The `shared_database` finding disappears.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="2-events-instead-of-tables.archs-dark.svg">
  <img src="2-events-instead-of-tables.archs.svg" alt="Shipping service consuming OrderPlaced events from the monolith">
</picture>

[`2-events-instead-of-tables.archs`](2-events-instead-of-tables.archs) · [Open in the Playground](https://archscript.dev/playground/?ref=github-examples#code=z.rZRNb9swDIbv_hWEzxl292GHfgNt0XTJbRgCRqJtrbbkSXJaY8h_nyzJsV0kW1HkYtjiS-rRK5qNVr-IWViVqkkSqqgmaaE1pCG9bI1VNWmTAhpgw1eSbFUrOeoOrnlB8CcBGBILtPSKHaTfVWuFLOAGGXLyBXL_6uUAllgJqSyEfEv9gnqV_Z7LCm2udA1rwjpEaiWFVbqvlt5qzFFiCFgsDPxgWljBsFpAoxVvmRVK_nTxfbJPEq5qFBIeqEDWzUixaSqX1qsh7U8Pj0qqStjSw9bxY4a7vFvOYH3aB0A5GUfZhL0YarsAVhJ7cR4tQMidEozMx840HoCjxS0aihhXF56bb2fEj93q-eFTzAHktKWXbvtKFTNPXdfs3FFc58TgKiyE_pkkDHi3asY2pH0ab4qCmpUbITm9uYsLOsfTr3qcIJjRPDUko-KsVKNpq1I0TZ921LVDdGqbmaac8O2mrXJR-WJnsG7aWHHv2FwDy-Zdly2VsYWm9612Dqz9OJRo556bbWsgvQp2XvcrYTr5oPFUgeke8xdf-dRgOQHyrx_QwWiqwsw4jEP48m0YbRncrdfL1SiK604xdH8GX2NFc0x2GDtZfyLd2bLno8rQZOdYysljE2fwu3XiUXIo4zTurjJwV3M8Gn3L4Elz0s4kRnxUHppvqmRKmram_2dM2yUg_AU)

---

Diagrams in this folder are drawn by [archscript-action](https://github.com/schlummer13/archscript-action) on every push. Edit the `.archs` file, not the SVG.
