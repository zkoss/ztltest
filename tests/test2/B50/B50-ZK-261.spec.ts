import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_ZK_261Test.scala.
test("B50-ZK-261", async ({ page }) => {
	await runZTL(
		`<zk>
			<zscript><![CDATA[
				import java.io.*;
				int cnt = 0;
			]]></zscript>
			<div>1. Click "Clone" Button.</div>
			<div>2. Click the 2nd "Check Panelchildren" Button. You shall see the answer be true. Otherwise it is a bug.</div>
			<vlayout id="vb">
				<button label="Clone">
					<attribute name="onClick"><![CDATA[
						ByteArrayOutputStream boa = new ByteArrayOutputStream();
						new ObjectOutputStream(boa).writeObject(panel);
						byte[] bs = boa.toByteArray();
						Object l = new ObjectInputStream(new ByteArrayInputStream(bs)).readObject();
						l.setId("dst" + ++cnt);
						vb.appendChild(new Label(bs.length + " bytes copied"));
						vb.appendChild(l);
					]]></attribute>
				</button>
				<panel id="panel" title="Panel">
					<panelchildren>
						<button label="Check Panelchildren">
							<attribute name="onClick"><![CDATA[
								Component pl = self.getParent().getParent().getPanelchildren();
								alert(pl + ", Same parent: " + (pl == self.parent));
							]]></attribute>
						</button>
					</panelchildren>
				</panel>
			</vlayout>
		</zk>`,
	);
	const buttons = page.locator("zk=.z-button");
	await buttons.nth(0).click(); // "Clone"
	await buttons.nth(2).click(); // the 2nd "Check Panelchildren"
	const message = page.locator("zk=.z-messagebox").locator("zk=.z-label").first(); // the alert's message
	await expect(prop(message, "innerHTML"), "The answer should be true").toContain("true");
});
