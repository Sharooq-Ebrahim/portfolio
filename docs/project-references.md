# Project research and verification

Reviewed November 17, 2026. Source: [public GitHub repository API](https://api.github.com/users/Sharooq-Ebrahim/repos?per_page=100).

The API returned 12 repositories, all non-forks. No next-page Link header was present, so pagination was not required. Six candidate READMEs and source trees were inspected, followed by selected implementation files. The smaller authentication example, email verifier, traffic simulation, gRPC example, and duplicate queue projects were not added just to fill space.

## Curated work

| Project                                                                                                                           | Why it is featured                                                                                                                | Evidence inspected                                                                                                                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Smurl](https://github.com/Sharooq-Ebrahim/smurl)                                                                                 | Full-stack depth: Redis-first redirects, cache invalidation, Kafka analytics, typed React management UI.                          | README; backend/internal/url/handler.go and service.go; backend/internal/analytics/worker.go; backend/internal/platform/kafka/producer.go; frontend/package.json; backend/Dockerfile. |
| [AuthCore](https://github.com/Sharooq-Ebrahim/authcore)                                                                           | Focused identity service with domain boundaries, client keys, OAuth, JWTs, and concurrency-aware rate limiting.                   | README; cmd/server/main.go; internal/delivery/http/middleware/rate_limit.go; internal/usecase/auth_service.go; Dockerfile; source tree.                                               |
| [AI Gateway](https://github.com/Sharooq-Ebrahim/ai-gateway)                                                                       | Provider abstraction backed by health-aware routing, transient-error retries, configured fallback, and usage persistence.         | README; backend/internal/provider/provider.go, router.go, orchestrator.go; backend/internal/chat/service.go; migrations and source tree.                                              |
| [Huddle API](https://github.com/Sharooq-Ebrahim/huddle-api) and [mobile client](https://github.com/Sharooq-Ebrahim/huddle-mobile) | A coherent backend/mobile project with message validation, membership checks, cursor pagination, and an Expo/React Native client. | API README; internal/message/service.go and handler.go; internal/server/server.go; both source trees; mobile package.json.                                                            |
| [PollStream](https://github.com/Sharooq-Ebrahim/pollstream)                                                                       | Secondary exploration link for live polling and WebSockets.                                                                       | README and source tree.                                                                                                                                                               |

## Accuracy notes

- Smurl has a detailed README, and AuthCore documents architecture, schema, and endpoints. AI Gateway and Huddle have very short READMEs, so their featured explanations rely on inspected code instead of README marketing language.
- Smurl's Kafka writer explicitly sets Async to true. Its Go consumer persists click analytics separately. The portfolio does not repeat the README's unverified throughput or zero-latency language.
- Smurl's README has some stale roadmap items: a backend Dockerfile exists in the current tree. Docker is included based on the file, while Nginx remains in the professional toolkit rather than an unverified deployment claim.
- AuthCore's source applies API-key middleware to selected authentication endpoints; it does not wrap the OAuth routes. The portfolio does not claim every endpoint requires a client key.
- Huddle's inspected server exposes HTTP message endpoints. The portfolio describes message persistence and pagination without claiming a verified WebSocket transport.
- Smurl's configured homepage, [the frontend demo](https://smurl-chi.vercel.app), returned HTTP 200. This confirms reachability only; authenticated backend operations were not tested.
- No application screenshots were available in the inspected project trees. Smurl's hero.png is a generic starter illustration. During refinement, genuine screenshots were captured from the local Smurl build with an isolated fixture API and the Huddle Expo web target with its existing sample conversations. Captions disclose sample data. The screenshots and architecture diagrams describe distinct parts of the projects.
- No repository was deployed, benchmarked, or security-audited as part of this task. No fabricated metrics, customer counts, usage statistics, or deployment guarantees are included.

## Professional history

No original resume file was supplied. Employment, dates, responsibilities, education, certification, and the supplied five-year experience split are preserved from the user's brief. A downloadable resume was prepared from those facts, with the supplied LinkedIn profile and verified project links. GitHub is used for public project facts, not to infer employment history.
