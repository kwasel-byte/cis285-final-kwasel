# CIS 285 Final Project - Feature Plan

Student: Kassim Wasel
Application: Spliit
Feature: Close Group

## 1. Feature Overview

The Close Group feature allows users to close a group
after all outstanding balances have been settled.
Users can view the expense history of closed groups
and reopen them when necessary.

## 2. User Story

As a Spliit user, I want to close a settled group
so that additional expenses cannot be added accidentally.

## 3. Functional Requirements

### FR-01: Close a settled group

Given an open group with zero outstanding balances,
When the user clicks Close Group and confirms,
Then the group status changes to Closed.

### FR-02: Prevent closing unsettled groups

Given a group with outstanding balances,
When the user attempts to close the group,
Then the server rejects the request and displays an error.

### FR-03: Restrict expense modifications

Given a closed group,
When a user attempts to add, edit, or delete an expense,
Then the server rejects the request.
Automatic recurring expense generation is also restricted.

### FR-04: Preserve group history and status

Given a closed group,
When the user opens or refreshes the group,
Then the closed status and existing expense history
remain available.

### FR-05: Reopen a group

Given a closed group,
When the user clicks Reopen Group,
Then the group becomes open and expense controls return.

## 4. Non-Functional Requirements

- Preserve existing group and expense data.
- Maintain compatibility with existing application features.
- Provide clear status indicators and error messages.
- Validate requests on the server.
- Include automated unit tests.

## 5. Existing Architecture

Spliit uses Next.js and React for the frontend,
tRPC for communication between the frontend and backend,
Prisma ORM for database operations, and PostgreSQL
for persistent storage.

Architecture diagram:
[Architecture](../../design/final/architecture.png)

## 6. Existing Database Model

The original database contains eight models and three
enums. Groups contain participants and expenses.
Expenses are associated with participants, categories,
documents, and recurring expense information.

[Original Data Model](../../design/final/data-model.png)

## 7. Add Expense Request Flow

1. The user opens the expense creation page in
   src/app/groups/[groupId]/expenses/create/page.tsx.

2. The create-expense-form.tsx and expense-form.tsx
   components handle expense input and submission.

3. The request reaches
   src/trpc/routers/groups/expenses/create.procedure.ts.

4. The expenseFormSchema in src/lib/schemas.ts
   validates the submitted data.

5. The new ensureGroupIsOpen function in
   src/lib/group-status.ts checks the group status.

6. The createExpense function in src/lib/api.ts
   validates participants and prepares database records.

7. Prisma saves the expense and related records
   in PostgreSQL.

8. The procedure returns the expense ID.

## 8. Database Changes

The Group model in prisma/schema.prisma includes
a new Boolean field named isClosed with a default
value of false.

A new Prisma migration adds this field without
removing existing group data.

[Updated Data Model](../../design/final/data-model-updated.png)

## 9. Sequence Diagram

The sequence diagram describes the Close Group
request, balance validation, database update,
and success or error response.

[Sequence Diagram](../../design/final/sequence.png)

## 10. Affected Source Files

### Frontend

- src/app/groups/[groupId]/group-status.tsx
- src/app/groups/[groupId]/group-header.tsx
- src/app/groups/[groupId]/expenses/page.client.tsx
- src/app/groups/[groupId]/expenses/expense-form.tsx

### Backend

- src/trpc/routers/groups/close.procedure.ts
- src/trpc/routers/groups/reopen.procedure.ts
- src/trpc/routers/groups/index.ts
- src/trpc/routers/groups/expenses/create.procedure.ts
- src/trpc/routers/groups/expenses/update.procedure.ts
- src/trpc/routers/groups/expenses/delete.procedure.ts
- src/lib/group-status.ts
- src/lib/api.ts

### Database

- prisma/schema.prisma
- prisma/migrations/20261209191029_add_group_closed_status/migration.sql

### Testing and Demo

- src/lib/group-status.test.ts
- src/trpc/routers/groups/close-group.test.ts
- jest.config.ts
- src/scripts/seedDemo.ts
- package.json

## 11. Implementation Plan

1. Review the existing architecture and database.
2. Define feature requirements.
3. Add the database migration.
4. Implement close and reopen procedures.
5. Add server-side expense restrictions.
6. Implement frontend status controls.
7. Create automated tests.
8. Create the demo seed script.
9. Run continuous integration checks.
10. Complete documentation and merge the pull request.

## 12. Test Results

| Test | Result |
| --- | --- |
| Close a settled group | Passed |
| Reject closing an unsettled group | Passed |
| Reopen a closed group | Passed |
| Reject closing a nonexistent group | Passed |
| Reject reopening a nonexistent group | Passed |
| Allow an open group through validation | Passed |
| Reject a closed group through validation | Passed |
| Reject a nonexistent group through validation | Passed |
| Display closed status | Passed manually |
| Preserve expense history | Passed manually |
| Preserve status after refresh | Passed manually |
| Hide closed-group expense controls | Passed manually |
| Restore expense controls after reopening | Passed manually |
| Recurring expense restrictions | Additional testing needed |
| Concurrent requests | Not fully tested |

Automated testing summary:

- 526 tests passed.
- 46 test suites passed.
- 8 new distinct unit tests.
- 16 new test executions across two time zones.
- TypeScript check passed.
- Formatting check passed.
- Lint: 0 errors and 21 warnings.

[Detailed Test Results](test-results.md)

## 13. Risks and Limitations

Concurrent requests and recurring expense behavior
require additional verification.

Full end-to-end testing has not been completed.

## 14. Development Process

The initial requirements were documented before
implementation. The complete feature plan and
sequence diagram were finalized afterward.

The original feature branch was feature/close-group.
Its commits were preserved in feature/kwasel-final
to match the required branch name.


## 15. Out of Scope

- User authentication and permissions.
- Permanent deletion of closed groups.
- Automatic settlement of outstanding balances.
- Changes to existing expense calculation rules.

## 16. API and User Interface Design

The close and reopen tRPC procedures accept a
nonempty group ID validated using Zod.

The close procedure checks outstanding balances
before updating the group status.

The create, update, and delete expense procedures
check whether the group is open before allowing
expense modifications.

The group header displays the current status and
the Close Group or Reopen Group button.

Closed groups display a warning message and
read-only expense details.

New interface text is stored in messages/en-US.json.

## 17. Requirements Traceability

| Requirement | Verification | Result |
| --- | --- | --- |
| FR-01 | Close settled group | Passed |
| FR-02 | Reject unsettled group closure | Passed |
| FR-03 | Reject closed group modifications | Validation passed; full integration testing pending |
| FR-04 | Preserve history and status after refresh | Passed manually |
| FR-05 | Reopen group and restore controls | Passed |

