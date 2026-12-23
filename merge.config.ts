// Used only by `npx playwright merge-reports --config merge.config.ts`. Blob reports from different machines record
// different absolute test directories (a Windows path and a Mac path, or two Jenkins workspaces), and Playwright merges
// them only when a merge config says where the tests live.
export default { testDir: "tests" };
