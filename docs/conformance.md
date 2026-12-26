# Conformance and CI

## Parser and validator conformance

- `json-compatibility-suite` validates the parser against
  [nst/JSONTestSuite](https://github.com/nst/JSONTestSuite) and is published
  to Maven Central (`io.github.simbo1905.json:json-compatibility-suite`).
- The JTD stack passes the official RFC 8927 conformance suite **316/316**.
- An AI skill describing idiomatic subcomponent usage ships with the
  repository: [`.agents/skills/java.util.json/SKILL.md`](https://github.com/simbo1905/java.util.json.Java21/blob/main/.agents/skills/java.util.json/SKILL.md)
  (on GitHub it is linked as the purple "AI Skill" badge).

## CI

Every push runs the full matrix on GitHub Actions
([CI status](https://github.com/simbo1905/java.util.json.Java21/actions)):
the build pins the expected total test count so a silently skipped module
fails the run, publishes the distroless `jtd2jar` image, and the
`json-java21-api-tracker` module reports upstream API drift daily.

## Releases

- Tag-driven: pushing an annotated tag `release/<version>` triggers the
  release workflow, which signs, deploys to Maven Central, creates the
  GitHub Release and opens the merge-back PR to main.
- Versions are calendar releases (`YYYY.MM.DD[-<shorthash>]`) and immutable.
