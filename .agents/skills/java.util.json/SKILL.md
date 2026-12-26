---
name: java.util.json
description: >
  Guidance for parsing, validating and querying JSON on Java 21+ using
  the java.util.json incubator backport and its satellite modules.
  Key words: JSON, Data Oriented Programming DOP, immutable JsonValue,
  RFC 8927, JSON Type Definition JTD, JSON Pointer RFC 6901, JsonPath,
  ahead-of-time validator, codegen, jtd2jar, zero-dependencies, records
---

# java.util.json: Immutable JSON Values, JTD Validation and Queries

The objective of this skill is to achieve safe, idiomatic JSON handling on
Java 21 and above: immutable `JsonValue` algebraic types from the incubator
API, RFC 8927 JSON Type Definition validation, ahead-of-time compiled
validators, and JsonPath / RFC 6901 JSON Pointer queries.

## Module Map (pick by job)

| Job | Artifact | Coordinates (`io.github.simbo1905.json:`) | JDK |
|---|---|---|---|
| Parse / format / convert JSON | `java.util.json` | `java.util.json` | 21+ |
| Validate a schema occasionally | `java.util.json.jtd` | `java.util.json.jtd` | 21+ |
| Validate on a hot path, JDK 25 available | `java.util.json.jtd.codegen` | `java.util.json.jtd.codegen` | 25+ |
| Hot-path validation on JDK 21 runtime | `jtd2jar` | `jtd2jar` (build-time tool; container `ghcr.io/simbo1905/java.util.json.java21/jtd2jar`) | 24+ to compile; output runs on 21+ |
| Goessner-style queries | `java.util.json.jsonpath` | `java.util.json.jsonpath` | 21+ |
| RFC 6901 pointer address | `java.util.json.jsonpointer` | `java.util.json.jsonpointer` | 21+ |

All modules share a calendar version (e.g. `2026.12.26-2a6014e`).

## 1. Core: parse and read (java.util.json)

```java
import jdk.incubator.java.util.json.*;

JsonValue value = Json.parse("{\"name\":\"Alice\",\"age\":30}");
JsonObject obj = value.asJsonObject();
String name = obj.asMap().get("name").asString();
String out = Json.format(value);
```

Everything returned is immutable; there is no mutation API. Do not cast to
implementation classes or wrap values in builders — construct fresh immutable
values instead, and destructure with `switch` on the sealed `JsonValue` types
when shapes vary.

## 2. Validate occasionally (java.util.json.jtd, RFC 8927)

```java
import json.java21.jtd.Jtd;
import jdk.incubator.java.util.json.*;

JsonValue schema = Json.parse("""
  { "properties": { "id": {"type":"string"}, "age": {"type":"int32"} } } """);
JsonValue data = Json.parse("{\"id\":\"123\",\"age\":30}");

Jtd validator = new Jtd();
Jtd.Result result = validator.validate(schema, data);
if (!result.isValid()) { result.errors().forEach(System.out::println); }
```

Key contract: a schema of the **empty form (`{}`) accepts any instance and
never produces error indicators** (RFC 8927 §2.2/§3.3.1). The eight forms
(empty, ref, type, enum, elements, properties, values, discriminator) are
mutually exclusive — do not reuse a JSON-Schema mental model here.

## 3. Validate on a hot path (jtd-codegen / jtd2jar)

If you can run on JDK 25+, depend on `java.util.json.jtd.codegen` — generated
validators are ~9x faster than the interpreter over repeated invocations.
If the *runtime* must stay on JDK 21+, pre-compile the schema to a standalone
validator JAR at build time with `jtd2jar` (requires JDK 24+ only to compile):

```bash
jtd2jar schema.json --output schema-validator.jar --package com.acme --main
# generated jar validates documents on any JDK 21+ runtime:
java -jar schema-validator.jar document.json
```

A distroless container image is published to GHCR for compile-in-pipeline use:
`docker pull ghcr.io/simbo1905/java.util.json.java21/jtd2jar:<version>`.

## 4. Query documents (java.util.json.jsonpath)

```java
import json.java21.jsonpath.JsonPath;
import jdk.incubator.java.util.json.*;

JsonValue doc = Json.parse("""
  {"store":{"book":[{"title":"A","price":8.95},{"title":"B","price":12.99}]}} """);

var titles = JsonPath.parse("$.store.book[*].title").query(doc);
var cheap  = JsonPath.parse("$.store.book[?(@.price < 10)].title").query(doc);
var last   = JsonPath.parse("$.store.book[-1]").query(doc);
```

Filters compare with `@`, support `&&`/`||`, slices (`[0:4:2]`), unions
(`$..['a','b']`) and recursive descent (`$..price`). On JDK 24+ an ahead-of-time
compiled engine produces bytecode with identical semantics.

## 5. Address by pointer (java.util.json.jsonpointer, RFC 6901)

```java
import json.java21.jsonpointer.JsonPointer;
import jdk.incubator.java.util.json.*;

var pointer = JsonPointer.parse("/store/book/0/title");
JsonValue title = pointer.resolve(doc);
boolean absent = !new JsonPointer("/store/nonexistent").exists(doc);
```

Tokens are unescaped per RFC 6901 (`~0` → `~`, `~1` → `/`); resolution is a pure
read over immutable values.

## 6. Conformance and CI guardrails

- `json-compatibility-suite` verifies parser conformance against nst/JSONTestSuite;
  the JTD stack passes the official RFC 8927 suite 316/316.
- `json-java21-api-tracker` reports drift from the upstream OpenJDK sandbox API —
  when the local API differs from upstream, prefer matching upstream behaviour.
- Versions are immutable calendar releases; a re-release adds a `-<shorthash>`
  suffix. Never overwrite a published version.

## 7. Round-tripping data (DOP)

Model payloads with records and sealed interfaces, parse into `JsonValue`,
validate with a JTD schema, then convert to records; on output convert back to
`JsonValue` and `Json.format` it. Keep converters as pure functions over the
sealed hierarchy — exhaustive `switch` keeps new JSON forms fail-fast at compile
time.
