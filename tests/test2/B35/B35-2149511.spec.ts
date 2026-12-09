import { expect, test } from "@ztl";

// Ported from zstl/test/org/zkoss/zktest/test2/B35/B35_2149511Test.scala.
test("B35-2149511", async ({ page }) => {
	await runZTL(
		`<?xml version="1.0" encoding="UTF-8"?>

		<!--
		B35-2149511.zul

		{{IS_NOTE
			Purpose:

			Description:

			History:
				Tue Oct  7 09:02:04     2008, Created by jumperchen
		}}IS_NOTE

		Copyright (C) 2008 Potix Corporation. All Rights Reserved.

		{{IS_RIGHT
		}}IS_RIGHT
		-->
		<zk
			xmlns="http://www.zkoss.org/2005/zul"
			xmlns:h="http://www.w3.org/1999/xhtml">

			<window>

				<h:ol>
					<h:li>Open 'Item 1.a'</h:li>
					<h:li>Open 'Item 2.a' and 'Item 3.a'</h:li>
					<h:li>Scroll down to '23.A' and open it - notice that the tree has scrolled to top(That is wrong)</h:li>
				</h:ol>

				<zscript><![CDATA[

					int counter = 3;

					EventListener aa = new EventListener()
					{
						public void onEvent(Event event)
						{
							autoAdd( event.target );
						}
					};

					void autoAdd(Treeitem parent)
					{
						if ( parent.empty )
						{
							parent.removeEventListener( "onOpen", aa );

							for (int i=0; i < 10; i++)
							{
								Treeitem ti = new Treeitem();
								Treerow  tr = new Treerow();
								String   c  = Integer.toString( ++counter );

								tr.setId("i"+c+"A");
								tr.appendChild( new Treecell( c + ".A" ) );
								tr.appendChild( new Treecell( c + ".B" ) );
								tr.appendChild( new Treecell( c + ".C" ) );
								tr.appendChild( new Treecell( c + ".D" ) );

								ti.appendChild( tr );
								parent.treechildren.appendChild( ti );

								ti.setOpen(false);
								ti.setTooltiptext( "Node " + c );
								ti.addEventListener( "onOpen", aa );
								ti.appendChild( new Treechildren() );
							}
						}
					}
				]]></zscript>


				<tree
					id="tree"
					pageSize="-1"
					rows="20" >
					<treecols>
						<treecol label="A" />
						<treecol label="B" />
						<treecol label="C" />
						<treecol label="D" />
					</treecols>
					<treechildren>
						<treeitem
							open="false"
							onOpen="if (event.open) autoAdd(self)">
							<treerow id="i1a">
								<treecell label="Item 1.a" />
								<treecell label="Item 1.b" />
								<treecell label="Item 1.c" />
								<treecell label="Item 1.d" />
							</treerow>
							<treechildren>
								<treeitem
									open="false"
									onOpen="if (event.open) autoAdd(self)">
									<treerow id="i2a">
										<treecell label="Item 2.a" />
										<treecell label="Item 2.b" />
										<treecell label="Item 2.c" />
										<treecell label="Item 2.d" />
									</treerow>
									<treechildren />
								</treeitem>
								<treeitem
									open="false"
									onOpen="if (event.open) autoAdd(self)">
									<treerow id="i3a" >
										<treecell label="Item 3.a" />
										<treecell label="Item 3.b" />
										<treecell label="Item 3.c" />
										<treecell label="Item 3.d" />
									</treerow>
									<treechildren />
								</treeitem>
							</treechildren>
						</treeitem>
					</treechildren>
				</tree>

			</window>
		</zk>`,
	);
	// 1 - click item 1.a
	await page.locator("zk=$i1a").locator("zkn=open").click();
	await waitResponse(); // its reply redraws the tree, which would lose a click made meanwhile
	// 2 - click item 2.a
	await page.locator("zk=$i2a").locator("zkn=open").click();
	await expect(page.locator("zk=.z-treerow:contains(13.A)")).toBeVisible(); // "Item 2.a"'s children have arrived
	// 3 - click item 3.a
	await page.locator("zk=$i3a").locator("zkn=open").click();
	const row23 = page.locator("zk=.z-treerow:contains(23.A)");
	await expect(row23).toBeVisible(); // "Item 3.a"'s children have arrived

	const tree = page.locator("zk=$tree");
	const body = tree.locator("zkn=body"); // its scrolling area
	await verScroll(tree, 1);
	// 4 - scroll to 23.A and open it
	const open23 = row23.locator("zkn=open");
	// The Tree must see this scroll before the click: opening an item puts the body back where the Tree last saw it.
	await open23.scrollIntoViewIfNeeded();
	await open23.click();
	await expect(page.locator("zk=.z-treerow:contains(24.A)")).toBeVisible(); // "23.A"'s children have arrived
	await expect(measure(body, "scrollTop")).toBeGreaterThan(40);
});
