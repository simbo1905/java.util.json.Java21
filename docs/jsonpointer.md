# JSON Pointer (RFC 6901)

`java.util.json.jsonpointer` resolves RFC 6901 pointers over immutable
`JsonValue` documents — a strict, standard subset of what JsonPath can do,
ideal for API contracts that carry pointers in their payloads.

## Coordinates

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json.jsonpointer</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

## Quick start

```java
import json.java21.jsonpointer.JsonPointer;
import jdk.incubator.java.util.json.*;

var doc = Json.parse("""
  {"store": {"book": [{"title": "A"}]}} """);

var pointer = JsonPointer.parse("/store/book/0/title");
JsonValue title = pointer.resolve(doc);
boolean present = pointer.exists(doc);
var tokens = pointer.tokens(); // ["store", "book", "0", "title"]
```

## Semantics

- Tokens are unescaped per RFC 6901: `~0` becomes `~`, `~1` becomes `/`.
- Resolution is a pure read; missing pointers either resolve through
  `exists() == false` or surface RFC-defined errors — no silent mutation,
  because values are immutable.
- The full RFC 6901 §5 example-document table is covered by the module's
  specification tests.
