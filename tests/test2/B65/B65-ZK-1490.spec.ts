import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B65/B65_ZK_1490Test.scala.
test("B65-ZK-1490", async ({ page }) => {
	await runZTL(
		`<zk xmlns:w="client">
			<html>
				Testing instructions: None

				Expected results:
				<ul>
					<li>No JavaScript exceptions should occur.</li>
				</ul>
			</html>
			<borderlayout height="500px" width="500px">
				<north>
					<attribute w:name="onBind">
						<![CDATA[
							this.setSize('20%');
							zk.log('NORTH', this.getSize());
						]]>
					</attribute>
					Hello North
				</north>
				<west>
					<attribute w:name="onBind">
						<![CDATA[
							this.setSize('20%');
							zk.log('WEST', this.getSize());
						]]>
					</attribute>
					Hello West
				</west>
				<center>Hello Center</center>
				<east>
					<attribute w:name="onBind">
						<![CDATA[
							this.setSize('20%');
							zk.log('EAST', this.getSize());
						]]>
					</attribute>
					Hello East
				</east>
				<south>
					<attribute w:name="onBind">
						<![CDATA[
							this.setSize('20%');
							zk.log('SOUTH', this.getSize());
						]]>
					</attribute>
					Hello South
				</south>
			</borderlayout>
		</zk>`,
	);
	await expect(page.locator("zk=.z-window-modal"), "No JavaScript exceptions should occur.").toHaveCount(0);
});
