import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F60/F60_ZK_719Test.scala.
test("F60-ZK-719", async ({ page }) => {
	await runZTL(
		`<zk>
			<div>
				<div>1. You can see a combobutton in each toolbar, their size should similar to toolbarbutton.</div>
				<div>2. Click left button of combobutton one, the label 'message: ' should change to 'combobutton clicked.'.</div>
				<div>3. Click right button of combobutton one twice, the label should change to 'combobutton popup opened.' then 'combobutton popup closed.'.</div>
				<div>4. Test step 2 and step 3 with combobutton two.</div>
				<div>5. Also test F55-ZK-318.zul and make sure nothing strange.</div>
			</div>
			<button label="change to breeze">
				<attribute name="onClick">
					org.zkoss.zkplus.theme.Themes.setTheme(Executions.getCurrent(), "breeze"); // breeze
					Executions.sendRedirect(null);
				</attribute>
			</button>
			<button label="change to sapphire">
				<attribute name="onClick">
					org.zkoss.zkplus.theme.Themes.setTheme(Executions.getCurrent(), "sapphire");
					Executions.sendRedirect(null);
				</attribute>
			</button>
			<button label="change to silvertail">
				<attribute name="onClick">
					org.zkoss.zkplus.theme.Themes.setTheme(Executions.getCurrent(), "silvertail");
					Executions.sendRedirect(null);
				</attribute>
			</button>
			<window title="Toolbar window" border="normal" width="400px">
				<label id="lb" value="message: " />
				<toolbar>
					<toolbarbutton label="Left" image="/img/network.gif" />
					<space />
					<toolbarbutton id="tbbtnOne" label="Right" image="/img/network.gif"
						dir="reverse" />
					<combobutton id="cbbtnOne" label="combobutton one" image="/img/network.gif" mold="toolbar"
						onClick='lb.setValue("message: combobutton clicked.");'
						onOpen='lb.setValue("message: combobutton popup "+ (self.open? "opened." : "closed."));'>
						<popup id="ppOne">
							<vbox>
								<hbox>
									Search
									<textbox />
								</hbox>
								<listbox width="200px">
									<listhead>
										<listheader label="Name" />
										<listheader label="Description" />
									</listhead>
									<listitem>
										<listcell label="John" />
										<listcell label="CEO" />
									</listitem>
									<listitem>
										<listcell label="Joe" />
										<listcell label="Engineer" />
									</listitem>
									<listitem>
										<listcell label="Mary" />
										<listcell label="Supervisor" />
									</listitem>
								</listbox>
							</vbox>
						</popup>
					</combobutton>
				</toolbar>
				<toolbar orient="vertical">
					<button label="Left" image="/img/network.gif" width="125px" />
					<toolbarbutton id="tbbtnTwo" label="Right" image="/img/network.gif"
						dir="reverse" />
					<combobutton id="cbbtnTwo" label="combobutton two"
						onClick='lb.setValue("message: combobutton two clicked.");'
						onOpen='lb.setValue("message: combobutton two popup "+ (self.open? "opened." : "closed."));'
						dir="reverse" image="/img/network.gif" mold="toolbar">
						<popup id="ppTwo">
							<vbox>
								<hbox>
									Search
									<textbox />
								</hbox>
								<listbox width="200px">
									<listhead>
										<listheader label="Name" />
										<listheader label="Description" />
									</listhead>
									<listitem>
										<listcell label="John" />
										<listcell label="CEO" />
									</listitem>
									<listitem>
										<listcell label="Joe" />
										<listcell label="Engineer" />
									</listitem>
									<listitem>
										<listcell label="Mary" />
										<listcell label="Supervisor" />
									</listitem>
								</listbox>
							</vbox>
						</popup>
					</combobutton>
				</toolbar>
			</window>
		</zk>`,
	);
	const tbbtnOne = page.locator("zk=$tbbtnOne");
	const cbbtnOne = page.locator("zk=$cbbtnOne");
	const tbbtnTwo = page.locator("zk=$tbbtnTwo");
	const cbbtnTwo = page.locator("zk=$cbbtnTwo");
	const clickThenVerify = async (wgt: Locator, content: string) => {
		await wgt.click();
		await expect(
			page.locator(`zk=.z-label:contains(${content})`).first(),
			`The value of message label should become ${content}`,
		).toBeAttached();
	};
	await expect
		.poll(
			async () =>
				(await measure(tbbtnOne, "outerHeight")) - (await measure(cbbtnOne, "outerHeight")) <= 2 &&
				(await measure(tbbtnTwo, "outerHeight")) - (await measure(cbbtnTwo, "outerHeight")) <= 2,
			{ message: "The size of combobutton (tbbtn mold) should similar to toolbarbutton" },
		)
		.toBe(true);
	const btnOne = cbbtnOne.locator("zkn=btn"); // combobutton one's right button
	const btnTwo = cbbtnTwo.locator("zkn=btn"); // combobutton two's right button
	await clickThenVerify(cbbtnOne.locator("zkn=real"), "combobutton clicked"); // its left button
	await clickThenVerify(btnOne, "combobutton popup opened");
	await clickThenVerify(btnOne, "combobutton popup closed");
	await clickThenVerify(cbbtnTwo.locator("zkn=real"), "combobutton two clicked"); // its left button
	await clickThenVerify(btnTwo, "combobutton two popup opened");
	await clickThenVerify(page.locator("body"), "combobutton two popup closed");
});
