import type { Page } from "@playwright/test";

// Shared by all the helpers, which is safe because a worker runs one test at a time.
let currentPage: Page | undefined;
export let currentIsMac: boolean | undefined;
export function setCurrentPage(page: Page | undefined): void {
	currentPage = page;
}
export function setCurrentIsMac(isMac: boolean): void {
	currentIsMac = isMac;
}

export function thePage(): Page {
	if (!currentPage) throw new Error("a ztl helper was called outside a test");
	return currentPage;
}
