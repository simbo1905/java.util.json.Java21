# JsonPath Queries

`java.util.json.jsonpath` evaluates Goessner-style JsonPath expressions over
immutable `JsonValue` documents. On JDK 24+ an ahead-of-time compiled engine
generates bytecode with identical semantics to the interpreter (parity is
tested).

## Coordinates

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json.jsonpath</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

## Quick start

```java
import json.java21.jsonpath.JsonPath;
import jdk.incubator.java.util.json.*;

JsonValue doc = Json.parse("""
  {"store": {"book": [{"title": "A", "price": 8.95}, {"title": "B", "price": 12.99}]}} """);

var titles = JsonPath.parse("$.store.book[*].title").query(doc);
var cheap  = JsonPath.parse("$.store.book[?(@.price < 10)].title").query(doc);
```

## Operators

Operator | Example | Selects
---|---|---
root | `$` | the whole document
property | `$.store.book` | nested object property
wildcard | `$.store.*` | all direct children
recursive descent | `$..price` | every matching member anywhere below
array index | `$.store.book[0]` / `[-1]` | element by index (negative from end)
slice | `$.store.book[0:4:2]` | start:end:step slice
union | `$['a','b']` | multiple names or indices
filter exists | `$.book[?(@.isbn)]` | elements where a member exists
filter compare | `$.book[?(@.price < 10)]` | comparison predicates
filter logic | `$.book[?(@.isbn && @.price < 20)]` | compound boolean logic
script (limited) | `$.book[(@.length-1)]` | last element

Results return typed `JsonValue` matches — destructure with the core API's
sealed types.
