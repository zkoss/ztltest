import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B70/B70_ZK_2988Test.scala.
test("B70-ZK-2988", async ({ page }) => {
	await runZTL(
		`<zk>
			<grid onCreate='Clients.evalJavaScript("done()")'>
				<columns>
					<column label="Col 1" hflex="min" />
					<column label="Col 2" hflex="1" />
					<column label="Col 3" hflex="1" />
					<column label="Col 4" hflex="1" />
				</columns>
				<rows>
					<row>
						<label value="1" />
						<label value="2" />
						<label value="3" />
						<label value="4" />
					</row>
				</rows>
				<foot>
					<footer label="1" span="2"/>
					<footer label="3" />
					<footer label="4" />
				</foot>
			</grid>
			<script>
				function done() {
					document.body.setAttribute("done", "true");
				}
			</script>
		</zk>`,
	);
	await expect(page.locator("body")).toHaveAttribute("done", "true");
});
