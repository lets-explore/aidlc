# TableMenu

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TableMenu extends OIntPtr implements java.lang.AutoCloseable`

This class provides the ability to display a popup menu at a given (X, Y) screen location

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TableMenu wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `addRow`

```java
public int addRow(java.lang.String label, int id, int disable) throws OException
```

No description documented.

**Parameters**
- label -
- id -
- disable -

**Throws**
- OException

**AvsFunction:** TableMenu_AddRow

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `addRow`

```java
public int addRow(java.lang.String label, int id, int disable, TableMenu sub_table) throws OException
```

Adds a new row to the table MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- label - Menu Label
- id - Unique id of this menu item
- disable - 1 to disable the menu item, 0 to keep it enabled
- sub_table - TableMenuPtr that represents a sub menu, null if no sub menu. This parameter is optional.

**Returns:** Returns the menu index.

**Throws**
- OException

**AvsFunction:** TableMenu_AddRow

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `addRowWithCheckMode`

```java
public int addRowWithCheckMode(java.lang.String label, int id, int disable, int use_check_mode, int checked) throws OException
```

No description documented.

**Parameters**
- label -
- id -
- disable -
- use_check_mode -
- checked -

**Throws**
- OException

**AvsFunction:** TableMenu_AddRowWithCheckMode

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `addRowWithCheckMode`

```java
public int addRowWithCheckMode(java.lang.String label, int id, int disable, int use_check_mode, int checked, TableMenu sub_table) throws OException
```

Adds a row to the menu. Allows a check to be displayed next to the label. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- label - Menu label
- id - Unique id of this menu item.
- disable - 1 to disable the menu item, 0 to keep it enabled
- use_check_mode - 1 to allow a check mark to be display next to the menu label.
- checked - 1 if a check should be displayed, 0 to not display a check.
- sub_table - Sub menu. Null if no sub menu. This parameter is optional.

**Returns:** New menu item index.

**Throws**
- OException

**AvsFunction:** TableMenu_AddRowWithCheckMode

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `displayMenu`

```java
public int displayMenu(int x, int y) throws OException
```

Displays the popup menu at the specified (X, Y) screen location. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- x - X screen location to display the menu
- y - Y screen location to display the menu

**Returns:** 1 if a value was selected. 0 if no item was selected, or if a disabled menu item was clicked.

**Throws**
- OException

**AvsFunction:** TableMenu_DisplayMenu

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `getSelectedId`

```java
public int getSelectedId() throws OException
```

Retrieves the id of the selected menu item. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** This will return the id of the menu item that was selected. This will be 0 if TableMenu_DisplayMenu method returned 0, otherwise it will be the unique id provided to the TableMenu_AddRow or TableMenu_AddRowWithCheckMode methods.

**Throws**
- OException

**AvsFunction:** TableMenu_GetSelectedId

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `create`

```java
public static TableMenu create() throws OException
```

Creates a new TableMenuPtr object MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a new TableMenuPtr object on success.

**Throws**
- OException

**AvsFunction:** TableMenu_Create

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

### `destroy`

```java
public static void destroy( TableMenu tm)
```

Destroys a TableMenuPtr object MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- tm - The TableMenuPtr object to destroy.

**AvsFunction:** TableMenu_Destroy

**Example:** package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }

## Source examples

```java
package com.customer.TableMenuProject; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TableMenuScript implements IScript { public void execute(IContainerContext context) throws OException { int selectedId = 0; int displayMenuResult = 0; TableMenu tm = TableMenu.create(); TableMenu subMenu1 = GetSubMenuTable1(); TableMenu subMenu2 = GetSubMenuTable2(); tm.addRow("Main Menu - Item1", 1, 0); tm.addRow("Main Menu - Item2", 2, 0, subMenu1); tm.addRow("Main Menu - Item3", 3, 0, subMenu2); tm.addRowWithCheckMode("Main Menu - Item4", 4, 0, 1, 0); displayMenuResult = tm.displayMenu(100, 100); if (displayMenuResult == 1){ selectedId = tm.getSelectedId(); OConsole.oprint("++++ Menu id " + selectedId + " was selected\n"); } else { OConsole.oprint("---- no menu item selected\n"); } tm.dispose(); subMenu1.dispose(); subMenu2.dispose(); } private TableMenu GetSubMenuTable1(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu1 Item1", 5, 0); tm.addRow("SubMenu1 Item2", 6, 0, null); tm.addRow("SubMenu1 Item3", 7, 0, null); tm.addRow("SubMenu1 Item4", 8, 0, null); return tm; } private TableMenu GetSubMenuTable2(){ TableMenu tm = TableMenu.create(); tm.addRow("SubMenu2 Item1", 9, 0); tm.addRow("SubMenu2 Item2", 10, 0, null); tm.addRow("SubMenu2 Item3", 11, 0, null); tm.addRow("SubMenu2 Item4", 12, 0, null); return tm; } }
```

## Provenance

Embedded pages: `TableMenu.html`, `TableMenu_1.html`
