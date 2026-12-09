# Close Group Feature

## Project Information

- Course: CIS 285
- Student: Kassim Wasel
- Application: Spliit
- Feature: Close Group

## 1. Feature Overview

The Close Group feature allows users to close a group
after all outstanding balances have been settled.
Closed groups remain available for viewing, but users
cannot add, edit, or delete expenses until the group
is reopened.

## 2. User Story

As a Spliit user, I want to close a group after
everyone has settled their balances so that no
additional expenses can be added accidentally.

## 3. Functional Requirements

- FR-01: Users can close an open group.
- FR-02: All balances must be settled before closing.
- FR-03: Users cannot add expenses to closed groups.
- FR-04: Users cannot edit or delete expenses in
  closed groups.
- FR-05: Users can view closed groups and their
  expense history.
- FR-06: Users can reopen closed groups.
- FR-07: The database stores the group's status.
- FR-08: The application displays the group's status.
- FR-09: The server rejects expense modifications
  when a group is closed.
- FR-10: Recurring expenses cannot be generated
  while a group is closed.

## 4. Non-Functional Requirements

- NFR-01: The feature must be easy to use.
- NFR-02: Existing application features must continue
  to work correctly.
- NFR-03: Group status must persist after restarting
  the application.
- NFR-04: The feature must include automated tests.
- NFR-05: Existing group data must be preserved.

## 5. Acceptance Criteria

- AC-01: A settled group can be closed successfully.
- AC-02: A group with outstanding balances cannot
  be closed.
- AC-03: Adding, editing, or deleting expenses in a
  closed group is prevented.
- AC-04: Existing expense history remains visible.
- AC-05: Reopening a group restores expense
  management functionality.
- AC-06: Group status remains unchanged after
  refreshing the page.
- AC-07: Recurring expenses are not generated
  while the group is closed.

## 6. Proposed Technical Implementation

- Add a closed status to the Group database model.
- Create a Prisma database migration.
- Add backend procedures to close and reopen groups.
- Add server-side validation for expense operations.
- Add Close Group and Reopen Group buttons.
- Display the current group status.
- Create automated tests for the new functionality.

