---
"graphile-build-pg": patch
"postgraphile": patch
---

Fix a `@ref` to a `@unionMember` union always being `null` when it has only one
`via` path.
