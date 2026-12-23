import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3026665Test.scala.
test("B50-3026665", async ({ page }) => {
	await runZTL(
		`<?page title="Bandbox gets focus from children focus" contentType="text/html;charset=UTF-8"?>
		<zk>
			<bandbox>
				<bandpopup>
					<intbox />
				</bandpopup>
			</bandbox>
			<intbox/>
		</zk>`,
	);
	const bandbox = page.locator("zk=@bandbox");
	await bandbox.locator("zkn=btn").click(); // its drop-down button
	await bandbox.locator("zkn=pp").locator("zk=@intbox").focus(); // the Intbox in its popup
	await expect(bandbox).not.toHaveCSS("box-shadow", "");
});
