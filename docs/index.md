# java.util.json

A zero-dependency backport of the `java.util.json` API from the OpenJDK
jdk-sandbox `json` branch, for use on Java 21 and above — plus satellite
modules that add schema validation, ahead-of-time compiled validators and
document queries.

<!-- github-only:start -->
[![CI](https://github.com/simbo1905/java.util.json.Java21/actions/workflows/ci.yml/badge.svg)](https://github.com/simbo1905/java.util.json.Java21/actions/workflows/ci.yml)
[![Maven Central](https://img.shields.io/maven-central/v/io.github.simbo1905.json/java.util.json)](https://central.sonatype.com/artifact/io.github.simbo1905.json/java.util.json)
![Java 21+](https://img.shields.io/badge/Java-21%2B-orange)
[Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0.txt)
<!-- github-only:end -->

> On GitHub these lines render as badges; the CI build that publishes this
> site strips GitHub-only chrome, so here they are plain links to the same
> places: the [CI status](https://github.com/simbo1905/java.util.json.Java21/actions),
> the [Maven Central page](https://central.sonatype.com/artifact/io.github.simbo1905.json/java.util.json)
> and the Apache-2.0 license above.

## What you get

| Feature | Module | Central coordinates (`io.github.simbo1905.json:`) | Runtime |
|---|---|---|---|
| Immutable JSON values, parser, formatter | [`json-java21`](core-json.md) | `java.util.json` | JDK 21+ |
| JSON Type Definition validator (RFC 8927) | [`json-java21-jtd`](jtd-validation.md) | `java.util.json.jtd` | JDK 21+ |
| Ahead-of-time bytecode validators (~9x faster) | [`json-java21-jtd-codegen`](aot-validators.md) | `java.util.json.jtd.codegen` | JDK 25+ |
| Build-time schema → standalone validator JAR | [`jtd2jar`](aot-validators.md) | `jtd2jar` (output runs on JDK 21+) | JDK 24+ to compile |
| Goessner-style document queries | [`json-java21-jsonpath`](jsonpath.md) | `java.util.json.jsonpath` | JDK 21+ |
| RFC 6901 pointer addressing | [`json-java21-jsonpointer`](jsonpointer.md) | `java.util.json.jsonpointer` | JDK 21+ |

Every tagged release publishes all reactor modules to Maven Central under the
group id `io.github.simbo1905.json`; versions are calendar releases (for example
`2026.12.26-2a6014e`) and are immutable — a re-release adds a `-<shorthash>`
suffix rather than overwriting.

## Start here

1. Parse with [`Json.parse`](core-json.md).
2. Need validation? Load config with the [JTD interpreter](jtd-validation.md); put hot paths on [compiled validators](aot-validators.md).
3. Search documents with [JsonPath](jsonpath.md) or address them with [JSON Pointer](jsonpointer.md).

## Install — Maven

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

Swap `java.util.json` for any artifact above; all modules share the same
version. On the
[Central versions page](https://central.sonatype.com/artifact/io.github.simbo1905.json/java.util.json/versions)
you can pick the snippet for Gradle (Groovy or Kotlin DSL) or sbt.

The API and behaviour may change as the upstream incubator evolves; this
project is not an official OpenJDK release.

References:
- Upstream sandbox: https://github.com/openjdk/jdk-sandbox/tree/json
- Design paper: *Towards a JSON API for the JDK* (linked from the repository README).
