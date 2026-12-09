import type { Locator } from "@playwright/test";
import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/F51/F51_ZK_139Test.scala.
test("F51-ZK-139", async ({ page }) => {
	await runZTL(
		`<vlayout>
			<html><![CDATA[
				<ol>
					<li>Press the "create after..." button and a set of components will be created and appended at the end.</li>
					<li>Press again and a new set will be append.</li>
					<li>Press the "create before..." button and a set of components will be created and inserted before the button.</li>
					<li>Press again and a new set will be inserted.</li>
				</ol>
			]]></html>

			<template name="t1">
				\${count}: This is date: <datebox/>
				This is native:
				<n:ol xmlns:n="native">
					<n:li>first item</n:li>
					<n:li>second item</n:li>
				</n:ol>

				This is listbox
				<zscript>
					ListModel infos = new ListModelArray(
						new String[][] {
							{"Apple", "10kg"},
							{"Orange", "20kg"},
							{"Mango", "12kg"}
						});
				</zscript>
				<listbox model="\${infos}">
					<listhead>
						<listheader label="Name"/>
					</listhead>
				</listbox>
			</template>
			<zscript>
				public class VResolver implements org.zkoss.xel.VariableResolver {
					int count = 0;
					public Object resolveVariable(String name) {
						if ("count".equals(name))
							return ++count;
						return null;
					}
				}
				VResolver resolver = new VResolver();
			</zscript>

			<button id="btnOne" label="create after from template"
				onClick='self.parent.getTemplate("t1").create(self.parent, null, resolver, null)'/>
			<button id="btnTwo" label="create before from template"
				onClick='self.parent.getTemplate("t1").create(self.parent, self, resolver, null)'/>
		</vlayout>`,
	);
	const btnOne = page.locator("zk=$btnOne");
	const btnTwo = page.locator("zk=$btnTwo");
	const verifyInsert = async (msg: string, wgt: Locator, before: boolean, target: Locator) => {
		await wgt.click();
		const inserted = page.locator(`zk=.z-label:contains(${msg})`);
		if (before) {
			await expect
				.poll(async () => (await measure(inserted, "offsetTop")) < (await measure(target, "offsetTop")), {
					message: "Template should inserted before",
				})
				.toBe(true);
		} else {
			await expect
				.poll(async () => (await measure(inserted, "offsetTop")) > (await measure(target, "offsetTop")), {
					message: "Template should inserted after",
				})
				.toBe(true);
		}
	};
	await verifyInsert("1: This is date:", btnOne, false, btnTwo);
	await verifyInsert("2: This is date:", btnOne, false, btnTwo);
	await verifyInsert("3: This is date:", btnTwo, true, btnTwo);
	await verifyInsert("4: This is date:", btnTwo, true, btnTwo);
});
