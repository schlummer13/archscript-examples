# C4 review of a Structurizr workspace

No new notation needed: the action reviews every `workspace.dsl` with the same architecture
rules, and each finding becomes an annotation on its DSL line.

This workspace has two findings: the Web Shop reads the Order Database directly, and the
database has no owner. See them as annotations in the
[latest workflow run](../../actions/workflows/archscript.yml).

Add metadata as Structurizr properties (`"owner" "Team Orders"`) and fail the check with
`c4-fail-on: warning` once the findings are fixed.

Try it in the browser, nothing is uploaded: [archscript.dev/c4](https://archscript.dev/c4/?ref=github-examples)
