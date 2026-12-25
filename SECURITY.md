
# Security Policy

**Organization:** DESHMUKH TECHNOLOGIES LLP
**Policy Version:** 1.0
**Maintained By:** Security & Engineering Team

## 1. Security Commitment

DESHMUKH TECHNOLOGIES LLP is committed to maintaining
the security, privacy, confidentiality and integrity
of its software applications, services and infrastructure.

We encourage developers, employees, trainees, security
researchers and community members to responsibly report
security vulnerabilities.

## 2. Supported Versions

The following versions are eligible for security updates:

| Version | Supported |
| --- | --- |
| Latest stable release | :white_check_mark: |
| Active development version | :white_check_mark: |
| Previous stable release | Case-by-case |
| Deprecated versions | :x: |
| End-of-life versions | :x: |

## 3. Reporting a Vulnerability

Please report security vulnerabilities privately through
GitHub Private Vulnerability Reporting.

### Reporting Steps

1. Open the affected GitHub repository.
2. Navigate to the Security tab.
3. Select Advisories.
4. Click Report a vulnerability.
5. Submit the required vulnerability details.

Do not report security vulnerabilities through public
GitHub issues, pull requests, discussion forums or
social media.

## 4. Required Information

Please include the following information:

- Project or repository name.
- Affected software version.
- Vulnerability description.
- Steps to reproduce the issue.
- Expected and actual behavior.
- Potential security impact.
- Relevant screenshots or sanitized logs.
- Suggested remediation, if available.

Do not include passwords, access tokens, private keys
or confidential customer information.

## 5. Response Timeline

We aim to follow the response targets below:

| Activity | Target Timeline |
| --- | --- |
| Initial acknowledgement | Within 48 hours |
| Preliminary investigation | Within 5 business days |
| Critical severity remediation | Within 7 days |
| High severity remediation | Within 15 days |
| Medium severity remediation | Within 30 days |
| Low severity remediation | Within 90 days |
| Progress updates | Every 7 days while unresolved |

Actual remediation timelines may vary depending on
severity, complexity and operational impact.

## 6. Vulnerability Severity

| Severity | Description |
| --- | --- |
| Critical | Severe system or data compromise |
| High | Significant security risk |
| Medium | Moderate security risk |
| Low | Limited security impact |
| Informational | Security improvement |

## 7. Vulnerabilities in Scope

- Broken authentication.
- Broken access control.
- SQL injection.
- Cross-site scripting (XSS).
- Cross-site request forgery (CSRF).
- Sensitive data exposure.
- Privilege escalation.
- API security vulnerabilities.
- Insecure file uploads.
- Exposed credentials and secrets.
- Vulnerable software dependencies.
- Security misconfigurations.
- Remote code execution.
- Insecure session management.
- Cryptographic failures.

## 8. Vulnerability Management Process

1. Receive the vulnerability report.
2. Acknowledge the report.
3. Investigate and validate the vulnerability.
4. Determine severity and business impact.
5. Assign the responsible development team.
6. Develop and test the security fix.
7. Review and approve the fix.
8. Release the security update.
9. Notify the vulnerability reporter.
10. Publish a security advisory when appropriate.
11. Document preventive measures.

### Accepted Reports

Valid vulnerabilities will be investigated,
prioritized and addressed according to their severity.

The reporter will receive relevant progress updates
and remediation information.

### Declined Reports

If a report is invalid, duplicated or outside the
supported scope, an explanation will be provided
where appropriate.

## 9. Responsible Disclosure

Security researchers must:

- Conduct only authorized security testing.
- Avoid accessing unauthorized information.
- Avoid modifying or deleting data.
- Avoid disrupting production services.
- Avoid denial-of-service attacks.
- Avoid phishing and social engineering.
- Protect confidential and personal information.
- Allow reasonable time for remediation.
- Coordinate public disclosure with the security team.

## 10. Secure Development Guidelines

All developers, employees and trainees must:

- Follow OWASP secure coding guidelines.
- Never commit passwords, tokens or private keys.
- Use environment variables for sensitive configuration.
- Implement secure authentication and authorization.
- Implement role-based access control.
- Validate and sanitize user inputs.
- Use parameterized database queries.
- Maintain secure session management.
- Regularly update software dependencies.
- Enable multi-factor authentication.
- Perform mandatory code reviews.
- Follow secure Git branching practices.
- Resolve security alerts before production releases.
- Report suspected security incidents immediately.

## 11. Security Tools and Automation

The organization may utilize the following tools:

| Tool | Purpose |
| --- | --- |
| GitHub CodeQL | Static security analysis |
| SonarQube | Code quality and security |
| Dependabot | Dependency vulnerability detection |
| GitHub Secret Scanning | Credential exposure detection |
| GitHub Push Protection | Secret exposure prevention |
| OWASP ZAP | Application security testing |
| Trivy | Container security scanning |
| GitHub Actions | Automated CI/CD security checks |

## 12. Repository Security Requirements

Where supported, all organization repositories should
implement:

- Branch protection rules.
- Mandatory pull request reviews.
- Required CI/CD status checks.
- Automated code scanning.
- Dependency vulnerability alerts.
- Secret scanning and push protection.
- Restricted direct pushes to protected branches.
- Restricted force pushes.
- Least-privilege repository permissions.
- Multi-factor authentication.
- Private vulnerability reporting.

## 13. Recognition and Rewards

We appreciate responsible security disclosures
and contributions from security researchers.

Public recognition may be provided with the
reporter's consent.

Financial rewards are not guaranteed unless
explicitly announced through an official
bug bounty program.

## 14. Policy Maintenance

This policy will be reviewed periodically and
updated to address emerging security threats,
organizational requirements and applicable
regulations.

---

**DESHMUKH TECHNOLOGIES LLP**

**Security & Engineering Team**

*Secure by Design. Reliable by Development.*
