# ROBE FIT: project boundaries
- This repository is exclusively for ROBE FIT. Its canonical existing GitHub Pages path is `/robefit/`.
- Do not use 365 code, visuals, icons, app identifiers, or storage. Never modify the separate `robepi3/365-un-anno-per-te` repository while working on a ROBE FIT-only request.
- Preserve existing user data, including the `robefit_v1` localStorage key and `robefit-database` IndexedDB database, unless the owner explicitly approves a data migration with backup.
- Service worker requests must be limited to this app's own directory; cache operations must use its own `robefit-` namespace. Never clear all origin caches or storage or look up cached responses across all caches.
- Keep deployment and commits within this repository; keep ROBE FIT branding and icons independent.
