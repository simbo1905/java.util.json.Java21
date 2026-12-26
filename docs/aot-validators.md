# Ahead-of-Time Validators

Two ways to get compiled (bytecode) JTD validators instead of the interpreter:

| Path | Module | Compile on | Run on | Speed |
|---|---|---|---|---|
| Runtime codegen | `java.util.json.jtd.codegen` | — | JDK 25+ | ~9x interpreter |
| Build-time tool | `jtd2jar` | JDK 24+ | JDK 21+ | ~9x interpreter |

## Hot path with JDK 25 available

```xml
<dependency>
    <groupId>io.github.simbo1905.json</groupId>
    <artifactId>java.util.json.jtd.codegen</artifactId>
    <version>2026.12.26-2a6014e</version>
</dependency>
```

Generated validator classes benefit from JIT compilation over repeated
invocations; ideal for event processing and API gateways.

## Hot path with a JDK 21 runtime

Pre-compile the schema into a standalone validator JAR at build time:

```bash
jtd2jar schema.json --output schema-validator.jar --package com.acme --main
# the generated jar runs on any JDK 21+ runtime:
java -jar schema-validator.jar document.json
```

CLI options: `--output <path>`, `--package <name>`, `--class <name>`,
`--main`, `--runtime <version>` (default 21), `--include-sources`.

## Distroless container

```bash
docker pull ghcr.io/simbo1905/java.util.json.java21/jtd2jar:latest
```

A minimal distroless image for compiling schemas in CI/CD without a full JDK.
