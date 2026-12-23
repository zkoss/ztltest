import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B50/B50_3309122Test.scala.
test("B50-3309122", async ({ page }) => {
	await runZTL(
		`<zk>
			If you can see 10 and Western in the content, the bug has been fixed.
			<zscript><![CDATA[
				public class Employee {
					protected int id;
					protected String lastName;

					public Employee(int id, String lastName) {
						this.id = id;
						this.lastName = lastName;
					}
					public int getId() {
						return id;
					}
					public void setId(int id) {
						this.id = id;
					}
					public String getLastName() {
						return lastName;
					}

					public void setLastName(String lastName) {
						this.lastName = lastName;
					}

				}
				public class EmployeeService2 {
					public ArrayList getEmployees() {
						return EMPLOYEE_POOL;
					}

					protected static ArrayList EMPLOYEE_POOL = new ArrayList(3000);
					public EmployeeService2(){
						for(int i=0;i!=500;i++){
							EMPLOYEE_POOL.add(new Employee(10, "Western"));
						}
					}
				}

				public class MyRowRenderer implements RowRenderer{
					public void render(Row row, java.lang.Object data, int index) {
						Employee emp = (Employee)data;
						new Label(Integer.toString(emp.getId())).setParent(row);
						new Label(emp.getLastName()).setParent(row);
					}
				}

				public class MyGrid2 extends Grid{
					protected static EmployeeService2 provider;
					public ArrayList getEmployees(){
						return provider.getEmployees();
					}
					public SimpleListModel getMyModel(){
						return new SimpleListModel(getEmployees());
					}
					public MyRowRenderer getMyRenderer(){
						return new MyRowRenderer();
					}
					public void onCreate(){
						setModel(getMyModel());
						setRowRenderer(getMyRenderer());
					}
					public MyGrid2() {
						provider = new EmployeeService2();
					}
				}
			]]></zscript>

			<grid id="grid" use="MyGrid2" height="300px">
				<columns>
					<column label="Author"/>
					<column label="Title"/>
				</columns>
			</grid>
		</zk>`,
	);
	const body = page.locator("zk=$grid").locator("zkn=body"); // its scrolling area
	const rows = body.locator("zk=.z-rows");
	for (let i = 0; i < 10; i++) {
		const row = rows.locator("zk=.z-row").nth(i);
		await expect(prop(row.locator("zk=.z-label").nth(0), "innerHTML")).toContain("10");
		await expect(prop(row.locator("zk=.z-label").nth(1), "innerHTML")).toContain("Western");
	}
});
