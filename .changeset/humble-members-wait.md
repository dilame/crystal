---
"pg-introspection": patch
---

Permission helpers no longer treat members of a superuser role as superusers,
unless `includeNoInherit` is set.
