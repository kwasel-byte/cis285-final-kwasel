# AI Usage Log

Student: Kassim Wasel
Course: CIS 285 - Software Engineering Tools
Project: Spliit - Close Group Feature
AI Tool: ChatGPT
Date: December 9, 2026

## 1. Project Planning

I used ChatGPT to help understand the project
requirements, organize the development process,
and define the Close Group feature.

## 2. Architecture and Design

ChatGPT helped me understand the existing application
architecture and database structure. It also helped
generate PlantUML architecture, database, and
sequence diagrams.

## 3. Implementation

ChatGPT provided code and step-by-step instructions
for implementing the following:

- Prisma database migration.
- Close and reopen group procedures.
- Server-side expense validation.
- Group status and user interface controls.
- Recurring expense restrictions.
- Demo database seed script.

## 4. Testing

ChatGPT helped generate automated unit tests and
manual testing instructions.

I executed the commands in GitHub Codespaces and
reviewed the results.

Testing results:

- 526 automated tests passed.
- 46 test suites passed.
- 8 new distinct unit tests.
- TypeScript validation passed.
- Formatting validation passed.
- Linting reported 0 errors and 21 warnings.

## 5. Debugging

ChatGPT helped troubleshoot Prisma client generation,
Jest configuration, frontend errors, and a browser
hydration issue associated with Grammarly.

I tested the suggested solutions in Codespaces.

## 6. Documentation

ChatGPT assisted with writing the feature requirements,
feature plan, test results, and project documentation.

The initial requirements were documented before coding.
The complete feature plan was finalized afterward.

## 7. Human Verification

I executed the commands, tested the application,
reviewed the displayed results, created Git commits,
and pushed the changes to GitHub.

AI-generated suggestions were checked through automated
tests and manual application testing.

## 8. Limitations

Concurrent requests and full end-to-end testing
have not been completed. Recurring expense behavior
requires additional independent verification.


## 9. AI Design Review

Date: December 9, 2026

### Review Request

Review the final project architecture, database
model, functional requirements, sequence diagram,
source code, and testing documentation against
the CIS 285 final project instructions.

### Review Findings and Corrections

1. Database diagrams were missing three enum
   definitions.

   Correction: Added SplitMode, RecurrenceRule,
   and ActivityType to both database diagrams.

2. The feature plan contained ten functional
   requirements instead of the required 3-5.

   Correction: Consolidated them into five
   functional requirements.

3. Acceptance criteria needed Given/When/Then
   formatting.

   Correction: Updated the acceptance criteria.

4. The add-expense request flow was missing.

   Correction: Documented the request flow using
   actual application source filenames.

5. The affected source files needed documentation.

   Correction: Added frontend, backend, database,
   testing, and demo script filenames.

6. The migration lock file contained unnecessary
   formatting changes.

   Correction: Restored the original migration
   lock file while preserving the new migration.

7. The original feature branch name did not match
   the assignment requirements.

   Correction: Preserved the existing commits in
   feature/kwasel-final.

### Key AI Requests and Results

- Architecture analysis: Created PlantUML diagrams.
- Feature implementation: Added close and reopen
  functionality with server-side validation.
- Testing assistance: Created eight new unit tests.
- Debugging assistance: Resolved Prisma, Jest,
  and browser hydration issues.
- Documentation review: Corrected the feature plan
  and database diagrams.

### Remaining Limitations

The complete design review was performed after
implementation. Concurrent requests, recurring
expense behavior, and full end-to-end testing
require additional verification.

