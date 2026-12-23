import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B60/B60_ZK_1202Test.scala.
test("B60-ZK-1202", async ({ page }) => {
	await runZTL(
		`<zk>
			<html>
				<![CDATA[
					<ol>
						<li>You shall see two comboboxes.</li>
						<li>The first combobox contains the week type: "Regular Week" and "Working Week".</li>
						<li>The second combobox contains the days indicated by the selection of the first combobox.</li>
						<li>If "Regular Week" is selected in the first combobox, the second combobox should contain "Sunday" through "Saturday".</li>
						<li>If "Working Week" is selected in the first combobox, the second combobox should contain "Monday" through "Friday".</li>
						<li>No exceptions should occur when changing the selection in any order.</li>
					</p>
				]]>
			</html>
			<borderlayout width="100%" height="100%" apply="org.zkoss.bind.BindComposer" viewModel="@id('dw')
				@init('org.zkoss.zktest.test2.B60_ZK_1202_DaysAndWeeks')">
				<center>
					<grid model="@load(dw.dayWeekModels)" width="550px" emptyMessage="No Index Fields to show">
						<columns>
							<column label="Week Type"/>
							<column label="Days"/>
						</columns>
						<rows>
							<template name="model" var="dayWeekModel">
								<row>
									<combobox autocomplete="true" readonly="true" autodrop="true" selectedItem="@bind(dayWeekModel.selectedWeekType)" model="@bind(dayWeekModel.weekTypes)">
										<template name="model" var="weekType">
											<comboitem label="@load(weekType)"/>
										</template>
									</combobox>
									<combobox autocomplete="true" readonly="true" model="@bind(dayWeekModel.days)" selectedItem="@load(dayWeekModel.selectedDay)">
										<template name="model" var="day">
											<comboitem label="@load(day)"/>
										</template>
									</combobox>
								</row>
							</template>
						</rows>
					</grid>
				</center>
			</borderlayout>
		</zk>`,
	);
	const noException = "No exceptions should occur when changing the selection in any order.";
	await expect(page.locator("zk=.z-combobox"), "You shall see two comboboxes.").toHaveCount(2);

	const btn1 = page.locator("zk=.z-combobox:eq(0)").locator("zkn=btn"); // the first combobox's drop-down button
	const regular = page.locator("zk=.z-comboitem:contains(Regular)");
	const working = page.locator("zk=.z-comboitem:contains(Working)");
	const regularDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
	const workingDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
	const dayInput = page.locator("zk=.z-combobox:eq(1)").locator("zkn=real"); // the second combobox's input

	await btn1.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost

	await expect(regular, "The first combobox contains the week type: 'Regular Week' and 'Working Week'.").toHaveCount(
		1,
	);
	await expect(working, "The first combobox contains the week type: 'Regular Week' and 'Working Week'.").toHaveCount(
		1,
	);

	await regular.click();
	await expect(dayInput).toHaveValue("Sunday"); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), noException).toHaveCount(0);

	const verifyDayOk = async (msg: string, days: string[]) => {
		for (const day of days) {
			await page.locator("zk=.z-combobox:eq(1)").locator("zkn=btn").click(); // its drop-down button
			await waitResponse(); // the slide-down leaves no mark when it ends; an item click during it closes it late
			const dayItem = page.locator("zk=.z-comboitem:contains(" + day + ")");
			await expect(dayItem, msg).not.toHaveCSS("display", "none");
			await dayItem.click();
			await expect(page.locator("zk=.z-window-modal"), noException).toHaveCount(0);
		}
	};

	await verifyDayOk(
		"If 'Regular Week' is selected in the first combobox, the second combobox should contain 'Sunday' through 'Saturday'.",
		regularDays,
	);

	await btn1.click();
	await waitResponse(); // the slide-down leaves no mark when it ends, and a click on an item during it can be lost

	await working.click();
	await expect(page.locator("zk=.z-comboitem:contains(Sunday)")).toHaveCount(0); // the click's change has arrived
	await expect(page.locator("zk=.z-window-modal"), noException).toHaveCount(0);

	await verifyDayOk(
		"If 'Working Week' is selected in the first combobox, the second combobox should contain 'Monday' through 'Friday'.",
		workingDays,
	);
});
