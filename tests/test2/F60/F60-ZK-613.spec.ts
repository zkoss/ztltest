import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_613Test.scala.
test("F60-ZK-613", async ({ page }) => {
	await runZTL(
		`<zk>
			<html><![CDATA[
				Clicks the following buttons one-by-one. They shall all generate "OK" at
				the end.
			]]></html>
			<separator bar="true"/>

			<button id="btnOne" label="test 1">
				<attribute name="onClick"><![CDATA[{
					Div d = new Div();
					Label l = new Label("test");
					l.setId("t1");
					d.appendChild(l);
					if (d.getFellowIfAny("t1") == null)
						alert("t1 not found");
					else if (l.getSpaceOwner() == null || d.getSpaceOwner() == null)
						alert("space owner is wrong: "+l.getSpaceOwner()+":"+d.getSpaceOwner());
					else if (self.getFellowIfAny("t1") != null)
						alert("t1 shall not in page");
					else
						inf.appendChild(new Label("OK"));
				}]]></attribute>
			</button>

			<button id="btnTwo" label="test 2">
				<attribute name="onClick"><![CDATA[{
					Div d = new Div();
					inf.appendChild(d);
					Label l = new Label("test");
					l.setId("t2");
					d.appendChild(l);

					if (d.getFellowIfAny("t2") == null)
						alert("t2 not found");
					else if (self.getFellowIfAny("t2") == null)
						alert("t2 not found");
					else {
						d.detach();

						if (d.getFellowIfAny("t2") == null)
							alert("t2 not found");
						else if (self.getFellowIfAny("t2") != null)
							alert("t2 shall not in page");
						else
							inf.appendChild(new Label("OK"));
					}
				}]]></attribute>
			</button>

			<vlayout id="inf"/>
		</zk>`,
	);
	await page.locator("zk=$btnOne").click();
	await expect(page.locator("zk=.z-label:contains(OK)"), "Should generate an OK").toHaveCount(1);
	await page.locator("zk=$btnTwo").click();
	await expect(page.locator("zk=.z-label:contains(OK)"), "Should generate another OK").toHaveCount(2);
});
