# Test Results

Student: Kassim Wasel
Course: CIS 285
Feature: Close Group
Date: December 9, 2026

## 1. Automated Unit Tests

| ID | Test Description | Expected Result | Status |
|---|---|---|---|
| UT-01 | Close a settled group | Group closes successfully | Pass |
| UT-02 | Close a group with unpaid balances | Request rejected | Pass |
| UT-03 | Reopen a closed group | Group becomes open | Pass |
| UT-04 | Close a nonexistent group | Not found error | Pass |
| UT-05 | Reopen a nonexistent group | Not found error | Pass |
| UT-06 | Validate an open group | Operation allowed | Pass |
| UT-07 | Validate a closed group | Operation rejected | Pass |
| UT-08 | Validate a nonexistent group | Not found error | Pass |

## 2. Manual Testing

| ID | Test Description | Actual Result | Status |
|---|---|---|---|
| MT-01 | Close group with unpaid balances | Error displayed | Pass |
| MT-02 | Settle all balances | All balances reached zero | Pass |
| MT-03 | Close settled group | Closed status displayed | Pass |
| MT-04 | Add expense to closed group | No new expense appeared | Pass |
| MT-05 | View existing expenses | Expense history preserved | Pass |
| MT-06 | Refresh closed group | Closed status preserved | Pass |
| MT-07 | View closed expense form | Save and Delete buttons hidden | Pass |
| MT-08 | Reopen group | Open status displayed | Pass |
| MT-09 | Restore expense controls | Expense controls available | Pass |
| MT-10 | Recurring expenses while closed | Not independently tested | Pending |

## 3. Overall Test Results

| Check | Result |
|---|---|
| Original automated tests | 510 passed |
| New distinct unit tests | 8 |
| New test executions across two time zones | 16 passed |
| Total automated tests | 526 passed |
| Test suites | 46 passed |
| Failed automated tests | 0 |
| TypeScript | Passed |
| Lint | 0 errors, 21 warnings |
| Prettier formatting | Passed |
| GitHub Actions CI | Passed |

## 4. Limitations

Concurrent requests and full end-to-end testing
have not been completed. Recurring expense behavior
requires additional verification. Saving and deleting
expenses after reopening have not been independently
tested.

## 5. Conclusion

All automated tests passed. Manual testing confirmed
the main Close Group and Reopen Group workflows.
The feature preserves existing expense history and
provides server-side validation.
