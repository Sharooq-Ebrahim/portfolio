# Toolkit visuals

Skill names and categories remain in src/data/portfolio.ts. The typed mapping in src/data/skillVisuals.ts assigns each skill a local brand mark or a Lucide concept symbol, a highlight color, and a reference link.

Brand SVGs are from [Simple Icons 14.0.0](https://github.com/simple-icons/simple-icons/tree/14.0.0), stored in public/skills. The collection's CC0 license is included as public/skills/LICENSE.txt; brand marks remain subject to their owners' trademarks. No icon package or remote runtime dependency was added.

Go, Gin, Redis, Apache Kafka, React, TypeScript, Axios, React Hook Form, Tailwind CSS, PostgreSQL, MongoDB, JWT, Docker, Nginx, Git, and Linux use their brand marks. gRPC, REST APIs, concurrency, microservices, Clean Architecture, and OAuth2 use clearly recognizable technical symbols rather than invented logos.

Names and marks are always visible. Hover and keyboard focus add color and a two-pixel lift. Coarse-pointer devices show the colored marks without requiring hover. Reduced-motion preferences disable the lift and transitions.
