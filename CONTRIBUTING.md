Contributing to Agent Hub

Thank you for contributing to Agent Hub.

This document defines the contribution workflow, coding standards, testing requirements, security expectations, and review process for this repository.

1. Project Principles

All contributions MUST follow these principles:

- Preserve existing working architecture and public interfaces unless a change is explicitly approved.
- Prefer small, focused, reviewable changes.
- Validate assumptions against the existing source code.
- Do not introduce unnecessary dependencies.
- Do not commit secrets, credentials, tokens, or private configuration.
- Include tests and documentation for behavior changes.
- Never report tests as passing unless they have actually been executed.

2. Development Environment

Check the repository's "package.json", lockfiles, Docker configuration, and existing CI workflows before installing dependencies.

Expected tools may include:

- Node.js: follow the repository's declared engine range.
- pnpm: follow the declared package manager when its lockfile is available.
- Python: follow the version declared by the backend configuration.
- Docker and Docker Compose: for containerized development.
- Git: for source control.

Do not generate or commit a second package lockfile without an approved migration plan.

Setup

git clone https://github.com/zyntromedia/agent-hub.git
cd agent-hub

git switch -c feat/your-change

Install dependencies using the package manager and lockfile verified in the repository.

For example, use "pnpm install --frozen-lockfile" only when a valid "pnpm-lock.yaml" is present.

3. Branch Naming

Use descriptive branch prefixes:

Prefix| Purpose
"feat/"| New functionality
"fix/"| Bug fixes
"docs/"| Documentation
"test/"| Test improvements
"refactor/"| Internal restructuring
"security/"| Security improvements
"ci/"| CI/CD changes
"chore/"| Maintenance

Examples:

feat/agent-task-evaluation
fix/plugin-registry-validation
docs/api-usage-guide
security/secret-handling
ci/workflow-hardening

4. Coding Standards

TypeScript and JavaScript

- Follow the existing project conventions.
- Prefer explicit types and avoid introducing "any".
- Validate external inputs at system boundaries.
- Handle asynchronous operations and errors explicitly.
- Avoid exposing internal errors or secrets to API responses.
- Keep modules focused and maintainable.

Python

- Follow existing Python formatting and typing conventions.
- Add type hints to public interfaces.
- Validate configuration and external input.
- Use structured exceptions and logging.
- Keep business logic separate from API transport logic.

Configuration

- Validate YAML, JSON, environment variables, and schema changes.
- Keep configuration examples free of real credentials.
- Document new environment variables.
- Preserve backward compatibility where practical.

5. Architecture and Integration

Before changing an existing component:

1. Inspect its callers and dependencies.
2. Identify public interfaces and data contracts.
3. Check related tests and workflows.
4. Document compatibility implications.
5. Avoid replacing working components without evidence.

For agent, skill, plugin, and orchestration changes:

- Define input and output contracts.
- Validate permissions and execution boundaries.
- Set appropriate timeouts and resource limits.
- Record relevant execution events.
- Handle retries and failures predictably.
- Treat external agent output as untrusted input.

6. Testing Requirements

Choose tests that match the changed component.

Change| Expected validation
TypeScript| Type checking and relevant unit tests
Frontend| Lint, type checking, build, relevant UI tests
Python| pytest and static checks where configured
API| Request validation, authorization, error handling
Agent runtime| State transitions, timeout, retry, recovery
Plugin registry| Registration, permissions, schema validation
Docker| Image build and configuration validation
GitHub Actions| YAML syntax and workflow configuration
Documentation| Links, commands, and examples reviewed

Run only scripts that actually exist in "package.json" or the relevant project configuration.

Example commands, when supported by the repository:

pnpm lint
pnpm typecheck
pnpm test:unit
pnpm build

For Python projects:

python -m pytest

Do not mark a validation as passed if it was not executed.

7. Security Requirements

Contributors MUST:

- Never commit ".env" files containing credentials.
- Use environment variables or approved secret managers.
- Apply least-privilege permissions.
- Validate and sanitize untrusted input.
- Avoid logging tokens, passwords, or sensitive payloads.
- Add authentication and authorization checks where required.
- Pin GitHub Actions to reviewed immutable commit SHAs where practical.
- Review dependency changes for known vulnerabilities.
- Avoid unsafe execution of untrusted code or agent output.

If a secret is exposed, report it privately and rotate or revoke the credential immediately. Removing a file from the latest commit does not remove it from Git history.

See "SECURITY.md" for the vulnerability reporting and security response policy.

8. Documentation Requirements

Update documentation when changing:

- Public APIs or request/response contracts.
- Environment variables.
- Installation or deployment procedures.
- Agent, skill, or plugin interfaces.
- Configuration schemas.
- Security controls.
- Operational behavior.

Prefer concise examples that can be reproduced. Clearly label proposed interfaces that have not been verified against an external provider specification.

9. Commit Messages

Use conventional commit-style messages:

feat(agent): add task evaluation
fix(api): validate request payload
docs(runtime): explain retry policy
test(plugin): cover registry permissions
security(config): prevent secret exposure
ci(github): harden workflow permissions

Keep each commit focused on one logical change.

10. Pull Request Process

Before opening a Pull Request:

- [ ] Confirm the target branch.
- [ ] Review the complete diff.
- [ ] Remove unrelated changes.
- [ ] Add or update tests.
- [ ] Update documentation.
- [ ] Check for secrets and sensitive data.
- [ ] Run relevant validations.
- [ ] Record any checks that could not be executed.

A Pull Request description should include:

1. Summary
2. Motivation
3. Implementation details
4. Files or components changed
5. Test commands and actual results
6. Security and compatibility impact
7. Known limitations

Pull Requests may require maintainer review and CI checks before merging.

11. Review and Merge

Reviewers should evaluate:

- Correctness and maintainability.
- Architecture compatibility.
- Security and authorization.
- Test coverage and reproducibility.
- Documentation completeness.
- Dependency and operational impact.

Do not merge changes with unresolved critical security issues or unverified claims of successful testing.

12. Contribution Scope

Contributions may include:

- Bug fixes and performance improvements.
- Agent orchestration and runtime features.
- API and integration improvements.
- Skills and plugin enhancements.
- Testing and evaluation infrastructure.
- Documentation and developer tooling.
- CI/CD and security improvements.

Large architectural changes should be discussed with maintainers before implementation.

13. License and Contributor Agreement

By submitting a contribution, you agree that it will be distributed under the repository's applicable license.

If a Contributor License Agreement or additional contribution policy is introduced, follow the repository's published requirements.

14. Maintainer Policy

Maintainers may request revisions, additional tests, security review, or documentation changes.

This guide should be updated when the repository's actual development workflow changes.

---

Document: "CONTRIBUTING.md"
Project: Agent Hub
Status: Proposed contribution policy
Last reviewed: 2026-12-07
