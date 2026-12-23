import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B30/B30_1852313Test.scala.
test("B30-1852313", async ({ page }) => {
	await runZTL(
		`<zk
			xmlns="http://www.zkoss.org/2005/zul"
			xmlns:h="http://www.w3.org/1999/xhtml"
			xmlns:n="http://www.zkoss.org/2005/zk/native">
			<n:h3>Open any Tree node (just once), the browser should NOT have any javascript error!</n:h3>
			<n:h3>If the layout look incorrect, it is a normal result.</n:h3>

			<window>

				<zscript><![CDATA[

					int counter = 3;
					String az = "The quick brown fox jumped over the lazy dog";
					Random r = new Random();

					EventListener aa = new EventListener()
					{
						public void onEvent(Event event)
						{
							autoAdd( event.target );
						}
					};

					void autoAdd(Treeitem parent)
					{
						if ( parent.treechildren == null )
							parent.appendChild( new Treechildren() );

						if ( !parent.empty )
							return;

						for (int i=0; i < 10; i++)
						{
							Treeitem ti = new Treeitem();
							Treerow  tr = new Treerow();
							String   c  = Integer.toString( ++counter );

							for ( int x=0 ; x < 4 ; x++ )
							{
								switch ( r.nextInt() % 3 )
								{
									case 0: createLabelCell (c).setParent(tr); break;
									case 1: createDoubleCell(counter).setParent(tr);
									case 2: createLabelCell (az).setParent(tr); break;
								}
							}

							tr.setParent(ti);
							ti.setOpen(false);
							ti.appendChild( new Treechildren() );
							ti.addEventListener( "onOpen", aa );
							ti.setParent( parent.treechildren );
						}
					}

					Treecell createDoubleCell( Double x )
					{
						Treecell tc = new Treecell();
						tc.appendChild( new Doublebox( x ) );
						return tc;
					}
					Treecell createLabelCell( String x )
					{
						Treecell tc = new Treecell();
						tc.appendChild( new Label( x ) );
						return tc;
					}
				]]></zscript>


				<tree
					id="tree"
					rows="30"
					width="100%"
					pageSize="-1">
					<treecols>
						<treecol label="A" />
						<treecol label="B" />
						<treecol label="C" />
						<treecol label="D" />
					</treecols>
					<treechildren>
						<treeitem open="false" onOpen="if (event.open) autoAdd(self)">
							<treerow>
								<treecell label="Item 1.a" />
								<treecell label="Item 1.b" />
								<treecell label="Item 1.c" />
								<treecell label="Item 1.d" />
							</treerow>
							<treechildren />
						</treeitem>
						<treeitem open="false" onOpen="if (event.open) autoAdd(self)">
							<treerow>
								<treecell label="Item 2.a" />
								<treecell label="Item 2.b" />
								<treecell label="Item 2.c" />
								<treecell label="Item 2.d" />
							</treerow>
							<treechildren />
						</treeitem>
						<treeitem open="false" onOpen="if (event.open) autoAdd(self)">
							<treerow>
								<treecell label="Item 3.a" />
								<treecell label="Item 3.b" />
								<treecell label="Item 3.c" />
								<treecell label="Item 3.d" />
							</treerow>
							<treechildren />
						</treeitem>
					</treechildren>
				</tree>

			</window>
		</zk>`,
	);

	const row = page.locator("zk=@treerow:eq(0)");
	const n1 = row.locator("zkn=icon"); // the first row's open icon
	// the first row's open icon too: jq's find includes the row itself
	const n2 = row.locator("zk=@treerow").locator("zkn=icon");

	// Test item 1
	await n1.click();
	await expect(page.locator("zk=@treerow")).toHaveCount(13); // "Item 1.a"'s children have arrived
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Test subitem 1.4
	await n2.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Test item 2
	await n1.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);

	// Test item 3
	await n1.click();
	await waitResponse(); // the check below must see the reply
	await expect(page.locator("zk=.z-error")).toHaveCount(0);
});
