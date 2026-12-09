import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_2337652Test.scala.
test("B30-2337652", async ({ page }) => {
	await runZTL(
		`<window>
			It is correct if you see nothing but this line.
			<zscript>
				Window root = new Window();
				Grid grid = new Grid();
				grid.setId( "grid1" );
				root.appendChild( grid );
				root.removeChild( grid );
				grid = new Grid();
				grid.setId( "grid1" );
				root.appendChild( grid );
			</zscript>
		</window>`,
	);
	// Verify that the grid doesn't exists
	await expect(page.locator("zk=$grid1"), "The grid should doesn't exists").toHaveCount(0);

	// Verify no error
	await expect(page.locator("zk=.z-msgbox-error")).toHaveCount(0);
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
