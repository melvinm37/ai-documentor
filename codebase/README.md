# AI Documentor Service

Machine 9 - Documentation generation service for comprehensive documentation artifacts.

## Purpose

Generate high-quality documentation across multiple planes:
- **Suite**: Complete product suite documentation
- **App**: Individual application documentation
- **Modules**: Module, library, and component documentation
- **Features**: Feature guides and capability documentation
- **Pages**: Documentation pages (guides, tutorials, references)

## Architecture

```
Documentation Request
    ↓
Intake Handler
    ↓
Request Enhancer (route to documentation skill)
    ↓
Agent Task Executor (Machine 9 documentation agents)
    ↓
Documentation Agents (llama3.1:8b)
    ↓
Generate Documentation Artifacts
    ↓
Output Flow Handler
    ↓
Documentation CDN / Gitea
```

## Directory Structure

```
ai-documentor/
├── codebase/
│   ├── planes/
│   │   ├── domain.yaml
│   │   ├── suite.yaml
│   │   ├── app.yaml
│   │   ├── modules.yaml
│   │   ├── features.yaml
│   │   └── pages.yaml
│   ├── ai-services/
│   │   └── documentation_agent/
│   │       ├── Dockerfile
│   │       ├── index.js
│   │       └── package.json
│   ├── bun-services/
│   │   ├── index.ts
│   │   ├── module-discovery.ts
│   │   ├── module-loader.ts
│   │   └── package.json
│   ├── services/
│   │   ├── router.js
│   │   ├── Dockerfile.router
│   │   └── package.json
│   ├── cdn-assets/
│   │   ├── artifacts/
│   │   ├── guides/
│   │   ├── references/
│   │   └── tutorials/
│   ├── docker-compose.yml
│   ├── cdn-nginx.conf
│   └── DEPLOYMENT-CONFIG.yaml
├── .env
├── GITEA-SETUP.md
└── ai-documentor.code-workspace
```

## Planes

### Suite Plane
Documentation for complete product suites and collections.
- Suite overview and architecture
- Integration guides
- Deployment documentation

### App Plane
Documentation for individual applications and services.
- Application overview
- Architecture and design
- Setup and installation
- Usage guides
- API documentation

### Modules Plane
Documentation for modules, libraries, and components.
- Module overview and purpose
- API reference
- Usage examples
- Integration guides

### Features Plane
Documentation for features and capabilities.
- Feature overview
- How-to guides
- Examples and use cases
- Troubleshooting

### Pages Plane
Documentation pages for end users.
- Getting started guides
- Tutorials and walkthroughs
- How-to guides
- Reference documentation
- Troubleshooting guides
- FAQ

## Artifact Lifecycle

1. **Development**: Documentation generated and stored in service CDN
2. **Nightly EOD**: Platform-level promotion process triggered
3. **Production**: Documentation promoted to production CDN
4. **Routing Logic**: Check production CDN first → fallback to documentor service

## Services

- **documentation_agent**: Generates documentation artifacts (llama3.1:8b)
- **router**: Routes documentation requests to agents
- **gitea**: Version control for documentation definitions
- **documentor-cdn**: Nginx CDN for serving documentation

## Integration

### With Platform
- Receives documentation requests via intake flow
- Routes to documentation skill/role
- Executes on Machine 9 documentation agents
- Returns generated documentation via output flow

### With Agent Cluster
- Machine 9: 2 documentation agents (llama3.1:8b)
- Skill: documentation
- Capabilities: documentation, artifact-docs, api-docs, guides

### With Bun Services
- Module discovery for documentation modules
- Dashboard widgets for documentation status
- Graph nodes for documentation artifacts

## Deployment

Machine 9 (8 cores, 32GB RAM):
- Ollama: 4 CPUs, 16GB memory
- Agents: 4 CPUs, 12GB memory (2 replicas)
- System: 1 CPU, 4GB memory

## Environment Variables

```
SERVICE_NAME=ai-documentor
MACHINE=machine-9
NODE_ENV=development
PORT=3000
CDN_PORT=8080
LOG_LEVEL=info
```

## Getting Started

1. Configure Machine 9 in agent cluster
2. Deploy docker-compose services
3. Submit documentation requests via intake flow
4. Monitor documentation generation
5. Access generated documentation via CDN

## Documentation Request Types

| Request Type | Plane | Description |
|---|---|---|
| `doc-suite` | suite | Generate suite documentation |
| `doc-app` | app | Generate application documentation |
| `doc-module` | modules | Generate module documentation |
| `doc-feature` | features | Generate feature documentation |
| `doc-page` | pages | Generate documentation page |
| `doc-guide` | pages | Generate how-to guide |
| `doc-tutorial` | pages | Generate tutorial |
| `doc-reference` | pages | Generate reference documentation |
| `doc-api` | app/modules | Generate API documentation |

## Next Steps

1. Create documentation_agent service
2. Implement router for documentation requests
3. Setup docker-compose with agents
4. Configure Gitea for documentation versioning
5. Integrate with intake flow
6. Deploy to Machine 9
