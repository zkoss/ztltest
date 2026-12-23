import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3284144Test.scala.
test("B50-3284144", async ({ page }) => {
	await runZTL(
		`<zk>
			<h:pre xmlns:h="xhtml" >
	
		Click each datebox's button , and check if the timebox shows like the format.
		
		The timebox means the textbox below the Calendar , 
		check the value in timebox.
		
					
	</h:pre>

			<zscript>
				import java.util.Date;

				Date d = new Date(110,3,27,18,20,30);
			</zscript>
			<grid>
				<rows>
					<row>
						<label value="yyyy-MM-dd ss => should show 30 " />
						<datebox format="yyyy-MM-dd ss" value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd hh:mm:ss => should show 06:20:30 " />
						<datebox format="yyyy-MM-dd hh:mm:ss" value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd KK:mm:ss => should show 06:20:30 " />
						<datebox format="yyyy-MM-dd KK:mm:ss" value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd hh:mm:ss aa  => should show 06:20:30 PM" />
						<datebox format="yyyy-MM-dd hh:mm:ss aa" value="\${d}" width="300px" />
					</row>
					<row>
						<label value="yyyy-MM-dd aa hh:mm:ss  => should show PM 06:20:30 " />
						<datebox format="yyyy-MM-dd aa hh:mm:ss" value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd KK:mm:ss => should show 06:20:30 " />
						<datebox format="yyyy-MM-dd KK:mm:ss " value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd HH:mm:ss => should show 18:20:30 " />
						<datebox format="yyyy-MM-dd HH:mm:ss" value="\${d}" width="300px" />
					</row>

					<row>
						<label value="yyyy-MM-dd kk:mm:ss => should show 18:20:30 " />
						<datebox format="yyyy-MM-dd kk:mm:ss" value="\${d}" width="300px" />
					</row>

				</rows>
			</grid>
		</zk>`,
	);
	const datebox = page.locator("zk=@datebox");
	const time = page.locator("zk=@timebox:visible").locator("zkn=real"); // the input of the Timebox in the open popup
	const values = ["30", "06:20:30", "06:20:30", "06:20:30 PM", "PM 06:20:30", "06:20:30", "18:20:30", "18:20:30"];
	for (let i = 0; i < values.length; i++) {
		const btn = datebox.nth(i).locator("zkn=btn"); // its drop-down button
		await btn.click();
		await expect(time).toHaveValue(values[i]);
		await btn.click();
	}
});
