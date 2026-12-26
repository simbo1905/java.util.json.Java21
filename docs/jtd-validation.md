# JTD Validator (RFC 8927)

`java.util.json.jtd` implements the JSON Type Definition specification with
eight mutually exclusive schema forms: empty, ref, type, enum, elements,
properties, values, discriminator. It is a stack-based interpreter optimised
for **infrequent validation** — config loading, startup checks, one-off audits.

## Coordinates

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json.jtd</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

## Quick start

```java
import json.java21.jtd.Jtd;
import jdk.incubator.java.util.json.*;

JsonValue schema = Json.parse("""
  {
    "properties": {
      "id":   { "type": "string" },
      "name": { "type": "string" },
      "age":  { "type": "int32" }
    },
    "optionalProperties": { "email": { "type": "string" } }
  } """);
JsonValue data = Json.parse("{\"id\":\"123\",\"name\":\"Alice\",\"age\":30}");

Jtd validator = new Jtd();
Jtd.Result result = validator.validate(schema, data);
if (result.isValid()) {
    System.out.println("Valid!");
} else {
    result.errors().forEach(System.out::println);
}
```

## Key contract

- A schema of the **empty form `{}` accepts any instance and never produces
  error indicators** (RFC 8927 §2.2 / §3.3.1).
- Schema forms are mutually exclusive; do not apply a JSON-Schema mental model.
- Error messages carry both instance and schema paths.

For validation on a hot path, prefer the ahead-of-time compiled validators:
see [Ahead-of-Time Validators](aot-validators.md).
