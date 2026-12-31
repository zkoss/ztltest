@README.md

## When a ticket in known-failures.json is fixed

The fix needs a second PR, in this repo, that removes the ticket's entries from `known-failures.json`. Until that PR is
merged, the tests stay skipped.

- Remove every entry with that ticket; a ticket can have more than one.
- Before merging, run the test job on Jenkins with all related PRs, including the one here: without it, the tests are
  skipped and the fix isn't tested.
- Merge it right after the fix, not before.
