---
name: api-server zod import
description: Which zod import path works in the api-server esbuild bundle
---

**The rule:** In `artifacts/api-server/src/**`, always import zod as `import { z } from "zod"`, never `import { z } from "zod/v4"`.

**Why:** The workspace pins `zod: ^3.25.76`. While zod v3.25+ does expose a `zod/v4` subpath, esbuild (used to bundle the api-server) fails to resolve it with: `Could not resolve "zod/v4"`. The default `"zod"` import works fine and exposes the same API.

**How to apply:** Any new route or middleware in api-server that needs zod must use `import { z } from "zod"`. The lib packages (api-zod, db) use `zod/v4` via tsc — that's fine because they are not bundled by esbuild.
