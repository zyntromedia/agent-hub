Security Policy

1. Supported Versions

Security updates are provided for the default branch.

Version| Security Support
"main"| Supported
"develop"| Best effort
Older releases| Not guaranteed

Only explicitly maintained release branches receive security patches.

2. Reporting a Vulnerability

Please do not disclose security vulnerabilities through public GitHub Issues, Discussions, Pull Requests, or other public channels.

Use GitHub Private Vulnerability Reporting if it is enabled for this repository.

If private reporting is unavailable, contact the repository maintainers through an approved private communication channel listed in the GitHub organization profile.

Include the following information:

- Vulnerability summary and affected component.
- Severity and potential impact.
- Affected versions, branches, or commit hashes.
- Reproduction steps or a minimal proof of concept.
- Suggested mitigation, if available.
- Relevant logs with credentials and personal information removed.

Do not include live credentials, access tokens, private keys, or personal data in vulnerability reports.

3. Response Targets

The maintainers should aim to:

Activity| Target
Initial acknowledgment| Within 5 business days
Initial triage| Within 10 business days
Remediation planning| Based on severity and impact
Security advisory| When disclosure is appropriate

These are response targets, not guaranteed resolution deadlines.

4. Secret and Credential Exposure

If a credential is suspected to have been exposed:

1. Revoke or rotate the credential at its issuing provider.
2. Review provider audit logs and application access logs.
3. Identify affected services, users, and environments.
4. Remove exposed credentials from tracked files.
5. Move secrets into GitHub Actions Secrets, environment-specific secret stores, or an approved secrets manager.
6. Review Git history, forks, caches, artifacts, and deployment logs.
7. Coordinate any Git history rewrite with repository maintainers.
8. Document the incident and verify remediation.

Removing a secret from the latest commit does not remove it from Git history.

Never commit real credentials into the repository.

5. Secure Development Requirements

Contributors should follow these requirements:

- Apply least-privilege permissions to GitHub Actions workflows.
- Pin third-party Actions to verified immutable commit SHAs for production workflows.
- Validate API input using explicit schemas.
- Enforce authentication and authorization at service boundaries.
- Avoid logging secrets, tokens, passwords, and sensitive user data.
- Apply timeouts and resource limits to agent and plugin execution.
- Validate plugin permissions before execution.
- Keep dependencies updated and review security advisories.
- Run static analysis, dependency review, and secret scanning.
- Require code review for security-sensitive changes.

6. Agent Runtime Security

Agent Hub components must apply the following controls:

- Explicit tool and plugin allowlists.
- Input and output validation.
- Execution timeout and cancellation policies.
- Scoped credentials and service permissions.
- Audit logging for sensitive operations.
- Safe error handling without leaking internal secrets.
- Isolation between tenants and execution contexts where applicable.
- Controlled retries and resource limits.

Untrusted agent output must not be treated as executable instructions without validation and authorization.

7. Security Incident Handling

Security incidents should follow this lifecycle:

1. Detect and record the incident.
2. Assess scope, severity, and affected components.
3. Contain the incident and revoke compromised credentials.
4. Preserve relevant audit evidence.
5. Remediate the root cause.
6. Validate the remediation.
7. Document lessons learned and preventive actions.

8. Security Automation

The repository should maintain automated security checks where supported:

- GitHub Secret Scanning.
- Dependency Review.
- CodeQL analysis.
- Dependency vulnerability monitoring.
- Static analysis and CI validation.
- Container image scanning, where applicable.
- Software Bill of Materials (SBOM) generation.

Security workflows must use minimum required permissions and must not expose secrets in logs.

9. Scope and Limitations

This policy applies to the Agent Hub repository and its maintained components.

Third-party services, external APIs, and infrastructure providers remain subject to their own security policies.

Do not conduct destructive testing, denial-of-service testing, unauthorized access attempts, or tests against systems outside your authorization.

10. Policy Maintenance

Repository maintainers should review this policy periodically and whenever significant changes are made to the application architecture, deployment model, or security requirements.

Last reviewed: 2026-12-07
