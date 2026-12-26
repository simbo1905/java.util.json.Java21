# Core Json API

`java.util.json` provides immutable JSON value types from the
`jdk.incubator.java.util.json` package, running on JDK 21+:

- `JsonValue` — sealed base for all JSON values
- `JsonObject`, `JsonArray`, `JsonString`, `JsonNumber`, `JsonBoolean`, `JsonNull`

## Coordinates

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

## Parse and format

```java
import jdk.incubator.java.util.json.*;

JsonValue value = Json.parse("{\"name\":\"Alice\",\"age\":30}");
JsonObject obj = (JsonObject) value;
String name = ((JsonString) obj.asMap().get("name")).asString();
String out = Json.toDisplayString(value, "  ");
```

## Data-Oriented destructuring

`JsonValue` types are a sealed algebraic data type; use exhaustive switches
instead of `instanceof` chains:

```java
static String describe(JsonValue v) {
    return switch (v) {
        case JsonObject o -> "object with " + o.asMap().size() + " members";
        case JsonArray a  -> "array with " + a.asList().size() + " elements";
        case JsonString s -> "string " + s.asString();
        case JsonNumber n -> "number";
        case JsonBoolean b -> b.asBoolean() ? "true" : "false";
        case JsonNull n   -> "null";
    };
}
```

Everything is immutable: there is no mutation API. Build new values instead
of editing existing ones, and convert to records with pure functions over the
sealed hierarchy.
