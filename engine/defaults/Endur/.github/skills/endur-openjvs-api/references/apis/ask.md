# Ask

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Ask extends java.lang.Object`

This class provides functionality for accepting user input when running a plugin in an OLF GUI module. [b]Functions in this class cannot be called from standalone toolkit applications.[b]

## Constructors

### `Ask`

```java
public Ask()
```

No description documented.

## Methods

### `editTable`

```java
public static int editTable( Table ask_table, Table edit_table) throws OException
```

Displays a user-supplied table and allows the user to enter or change the table's contents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.

**Returns:** The method returns 1 when the user clicks Ok or 0 when the user clicks Cancel.

**Throws**
- OException

**AvsFunction:** OTK_ASK_EditTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `editTable`

```java
public static int editTable( Table ask_table, Table edit_table, java.lang.String window_title) throws OException
```

Displays a user-supplied table and allows the user to enter or change the table's contents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.
- window_title - The title for the Ask window.

**Returns:** The method returns 1 when the user clicks Ok or 0 when the user clicks Cancel.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_EditTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `editTableSetColReadOnly`

```java
public static int editTableSetColReadOnly( Table ask_table, Table edit_table, int col) throws OException
```

Makes the specified column read-only when Ask.editTable displays the editTable. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.
- col - The number of the column in the edit_table to set as read only.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_EditTable_SetColReadOnly

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, 1); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `editTableSetColReadOnly`

```java
public static int editTableSetColReadOnly( Table ask_table, Table edit_table, java.lang.String col_name) throws OException
```

Makes the specified column read-only when Ask.editTable displays the editTable. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.
- col_name - The name of the column in edit_table to set as read only.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_EditTable_SetColReadOnlyN

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `editTableSetRowModCol`

```java
public static int editTableSetRowModCol( Table ask_table, Table edit_table, int col) throws OException
```

This method is used to designate a column in the edit_table to store the row modifcation flag. If the user alters a row in the edit table, the value in the row modification column for that row will be set to 1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.
- col - The number of the column in the edit_table to hold the row modification flag. If a column is altered the modified column will be set to 1

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_EditTable_SetRowModCol

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, 3); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `editTableSetRowModCol`

```java
public static int editTableSetRowModCol( Table ask_table, Table edit_table, java.lang.String col_name) throws OException
```

This method is used to designate a column in the edit_table to store the row modifcation flag. If the user alters a row in the edit table, the value in the row modification column for that row will be set to 1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ask_table - An allocated table used as a holder for the GUI parameters. This table is allocated once and then used for all future calls to the Ask class.
- edit_table - An allocated table containing the information to display in the Ask window.
- col_name - The name of the column in the edit_table to hold the row modification flag. If a column is altered the modified column will be set to 1

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_EditTable_SetRowModColN

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label, java.lang.String default_value) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.
- default_value - The default value to display in the text editor.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label, java.lang.String default_value, ASK_TEXT_DATA_TYPES type) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.
- default_value - The default value to display in the text editor.
- type - The type of data that is going to be entered into the text edit.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label, java.lang.String default_value, ASK_TEXT_DATA_TYPES type, java.lang.String help_string) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.
- default_value - The default value to display in the text editor.
- type - The type of data that is going to be entered into the text edit.
- help_string - A string that appears when you mouse over the text editor to give the user more information.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter a start date in mm/dd/yy format"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label, java.lang.String default_value, ASK_TEXT_DATA_TYPES type, java.lang.String help_string, int required_flag) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.
- default_value - The default value to display in the text editor.
- type - The type of data that is going to be entered into the text edit.
- help_string - A string that appears when you mouse over the text editor to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter a start date in mm/dd/yy format", 1); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setTextEdit`

```java
public static int setTextEdit( Table table, java.lang.String label, java.lang.String default_value, ASK_TEXT_DATA_TYPES type, java.lang.String help_string, int required_flag, int double_precision) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setTextEdit prepares ask_table with parameters for a simple text editor field. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- label - The label for the text editor in the Ask window.
- default_value - The default value to display in the text editor.
- type - The type of data that is going to be entered into the text edit.
- help_string - A string that appears when you mouse over the text editor to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes
- double_precision - Decimal precision for text editors of type Double.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetTextEdit

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Price", "0", ASK_TEXT_DATA_TYPES.ASK_DOUBLE, "Enter price", 1, 2); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type"); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col, int select_type) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col, int select_type, int col_return) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl, "Pick A Service Type"); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }

### `setUSERPicklist`

```java
public static int setUSERPicklist( Table table, java.lang.String USER_Picklist, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string, int required_flag) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setUSERPicklist prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified user defined pick list. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- USER_Picklist - The name of a user defined pick list saved in Endur/Findur.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetUSER_Picklist

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl, "Pick A Service Type", 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col, int select_type) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col, int select_type, int col_return) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty, "Pick A Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setRefTable`

```java
public static int setRefTable( Table table, int RefTable, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string, int required_flag) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setRefTable prepares ask_table with parameters for a pick list field. The values in the pick list are taken from the specified system database reference table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- RefTable - The unique id of the reference table to display in the pick list. This should be a SHM_USR_TABLES_ENUM converted to an integer.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the referemce table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetRefTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty, "Pick A Party", 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col, int select_type) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col, int select_type, int col_return) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the database table to return as the return data.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the database table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the database table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty, "Pick A Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }

### `setEnterpriseTable`

```java
public static int setEnterpriseTable( Table table, java.lang.String enterprise_table, java.lang.String int_column, java.lang.String string_column, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string, int required_flag) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the askTable argument. Ask.setEnterpriseTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified system database table. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- enterprise_table - The name of the database table containing the information to display
- int_column - The name of an integer column that is a unique id
- string_column - The name of a string column which is the name associated with the unique id
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the database table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetEnterpriseTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty, "Pick A Party", 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves"); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col, int select_type) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col, int select_type, int col_return) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the avs_table to return as the return data.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the avs_table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the avs_table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx, "Pick a Curve"); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `setAvsTable`

```java
public static int setAvsTable( Table table, Table avs_table, java.lang.String label, int default_col, int select_type, int col_return, Table default_tbl, java.lang.String help_string, int required_flag) throws OException
```

To be used in conjunction with Ask.viewTable. Ask.viewTable displays a dialog box having data entry fields that are controlled by parameters given in the ask_table argument. Ask.setAvsTable prepares askTable with parameters for a pick list field. The values in the pick list are taken from the specified table in memory. Optional arguments control details about the pick list field. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- avs_table - The table of data to appear in the pick list of the Ask window.
- label - The label for the pick list in the Ask window.
- default_col - The column number of the column to display when showing the selected data in the text edit. This much match the column type of the default_tbl if used.
- select_type - An integer to indicate whether or not the field is single or multi-select. This should be an ASK_SEECT_TYPES enumeration converted to an integer.
- col_return - The column number of the avs_table to return as the return data.
- default_tbl - A single column table containing the default values that should be selected by default.
- help_string - A string that appears when you mouse over the pick list to give the user more information.
- required_flag - A flag to indicate if a value is required to be selected. 0 = no, 1 = yes

**Returns:** This method returns 1 on success or 0 on a failure.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_SetAvsTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx, "Pick a Curve", 1); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `viewTable`

```java
public static int viewTable( Table table, java.lang.String window_title, java.lang.String description) throws OException
```

Displays a dialog box with data entry and pick list fields. Details about the fields (e.g. data type, pick list values, default values, etc.) are specified by the parameters given in the askTable argument. One data entry or pick list field is displayed for each row in asktable. Ask.setFunctions are used to prepare askTable with the parameters that specify details about the fields. The dialog box has 'Ok' and 'Cancel' buttons. If the user clicks 'Ok', ask_table is returned as a two-column table containing the field values that were entered or selected by the user. If the user clicks 'Cancel', askTable is returned without a return value column. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - An allocated table to hold the GUI object information. This table should be passed into Ask.viewTable();
- window_title - The string to display in the window frame.
- description - The string to display below the icon bar.

**Returns:** The method returns 1 when the user clicks Ok or 0 when the user clicks Cancel.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_ViewTable

**Example:** package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx, "Pick a Curve", 1); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }

### `ok`

```java
public static void ok(java.lang.String message) throws OException
```

Displays a dialog box with an 'Ok' button that displays the message. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: This method can only be run in a plugin that is executed in a GUI module.

**Parameters**
- message - The information to relay to the user.

**Throws**
- OException

**AvsFunction:** OTK_ASK_Ok

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StmtExample implements IScript { public void execute(IContainerContext context) throws OException { Ask.ok("Ask.ok test"); } }

### `okCancel`

```java
public static int okCancel(java.lang.String message) throws OException
```

This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1 SPECIFIC_CONTEXT: This method can only be run in a plugin that is executed in a GUI module.

**Parameters**
- message - The question to ask the user.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_OkCancel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; int query_id, retval; query_id = Query.getQueryIdFromBrowser(); if (query_id < 1) { retval = Ask.okCancel("No query from the browser, Do you want to continue?"); if (retval == 0) { OConsole.oprint("Operation Cancelled!\n"); Util.exitFail(); } } argt.addCol("query_id", COL_TYPE_ENUM.COL_INT); argt.addRow(); argt.setIntN("query_id", 1, query_id); Util.exitSucceed(); } }

### `yesNoCancel`

```java
public static int yesNoCancel(java.lang.String message) throws OException
```

Displays a dialog box with 'Yes', 'No', and 'Cancel' buttons. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- message - The question to display in the dialog box.

**Returns:** This method returns 1 if user clicks yes, 0 if the user clicks cancel and 2 if the user selects no.

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_ASK_YesNoCancel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // Prompt the user to use the Default Data retval = Ask.yesNoCancel("Would you like to use the Default Data"); if (retval == 1) OConsole.oprint("\n Yes Clicked"); else if (retval == 0) OConsole.oprint("\n Cancel Clicked"); else if (retval == 2) OConsole.oprint("\n No Clicked"); Util.exitSucceed(); } }

### `getString`

```java
public static java.lang.String getString(java.lang.String prompt, java.lang.String startvalue) throws OException
```

Displays a dialog box with a text entry field and 'Ok' and 'Cancel' buttons. This function doesn't work when called from a GUI-less process, such as a Script Engine. Examples: 1) A Param Script when run by the Services Manager. 2) A Main script when run by the Services Manager (by itself of as part of a Task). 3) A Main script when run by the Trading Manager (as part of a Task). This function does work when called from a process that has a GUI. It is difficult to provide a comprehensive list, but here are two examples: 1) A Param type script when the Task is run from the Trading Manager. 2) An ops service pre-processing script with the Ops Service Type of "Trading". To be used only in parameter scripts. ASK functions only work when there is a GUI to prompt the users. The basic rules for using ASK functions is "is there a GUI". If there is then ASK should work, if there isn't (or may not be) then ASK should not be used. Parameter scripts run locally in trading manager and have a GUI so ASK is OK. OPS pre-processor scripts also run locally and can use ASK functions if the script is saved as a parameter script. ASK functions should be restricted to places where SCRIPT_CanAccessGui() returns TRUE which is Task parameter scripts and OPS pre-processor scripts. All other scripts may not run on the machine that started the task/process and so may not have a GUI to interact with the user (or even any user to interact with). If you do not respond to the ASK prompts in a task then TASK manager, all your script editors, any trades you are booking become blocked. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prompt - The prompt text to appear in the dialog box.
- startvalue - The initial value displayed in the text entry field and the value to be returned from the dialog box if the user clicks 'Cancel'.

**Returns:** This method returns the string entered by the user on success or null on a failure.

**Throws**
- OException - Exposed to OpenJVS only. It will throw an exception when called from a toolkit application.

**AvsFunction:** OTK_OLF_ASKW_Dialog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id, run_id, pfolio; String comment, default_value, value, query_name; Table au, argt = Util.NULL_TABLE; query_id = Query.getQueryIdFromBrowser(); comment = "Run for All Deals(Yes) or Adhoc(No)"; default_value = "Yes"; value = Ask.getString(comment, default_value); if (Str.iEqual(value,"No") == 0){ OConsole.oprint("\nRunning for All Deals"); } else { OConsole.oprint("\nRunning for selected Deals (Adhoc)"); au = Query.updateCreateTableFromBrowser(); Query.updateBrowser(au); // save the criteria table - au - in argt for use in the main script argt.addCol("update_criteria", COL_TYPE_ENUM.COL_TABLE); if (argt.getNumRows() < 1){ argt.addRow(); } argt.setTable("update_criteria", 1, au); } query_name = Query.getQueryNameFromBrowser(); run_id = Sim.getNewSimRunId(query_id); Sim.prepareForReval(query_id, run_id); pfolio = Sim.getPfolio(); Sim.createRevalTable(argt); argt.setInt("QueryId", 1, query_id); argt.setInt("Portfolio", 1, pfolio); argt.setInt("SimRunId", 1, run_id); argt.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); argt.setString("QueryName", 1, query_name); Sim.cleanup(); Util.exitSucceed(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, 1); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, "row_modified"); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { int x,numRows; Table askTable, editTable; askTable = Table.tableNew(); editTable = Table.tableNew(); DBaseTable.execISql(editTable, "select deal_tracking_num, reference from ab_tran where tran_status = 3"); Ask.editTableSetColReadOnly(askTable, editTable, "deal_tracking_num"); editTable.addCol("row_modified", COL_TYPE_ENUM.COL_INT); editTable.colHide("row_modified"); Ask.editTableSetRowModCol(askTable, editTable, 3); Ask.editTable(askTable, editTable, "Deal Info"); numRows = editTable.getNumRows(); for(x=1;x<=numRows;x++) { if (editTable.getInt("row_modified", x) == 1) { OConsole.oprint("The reference on row " + x + " was changed to" + editTable.getString("reference", x) + "\n"); } } askTable.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter a start date in mm/dd/yy format"); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Start Date", "4/1/99", ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter a start date in mm/dd/yy format", 1); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_TEXT_DATA_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; ask_tbl = Table.tableNew(); Ask.setTextEdit(ask_tbl, "Price", "0", ASK_TEXT_DATA_TYPES.ASK_DOUBLE, "Enter price", 1, 2); Ask.viewTable(ask_tbl,"TEST","TEST"); ask_tbl.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type"); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl, "Pick A Service Type"); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, default_tbl; // Create ASK Table ask_tbl = Table.tableNew(); // Create Default Table Defaulting Swap Type Id 2 default_tbl = Table.tableNew(); default_tbl.addCol("servicetype", COL_TYPE_ENUM.COL_STRING); default_tbl.addRow(); default_tbl.setString("servicetype", 1, "Firm"); // Set The Swap Type Picklist for Multi Select with default Swap Type Id 2 Ask.setUSERPicklist(ask_tbl, "Service Type", "Service Type", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, default_tbl, "Pick A Service Type", 1); Ask.viewTable(ask_tbl, "Service Type", "Enter Service Types"); ask_tbl.viewTable(); default_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty, "Pick A Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); Table defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name label from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setRefTable (ask_tbl, SHM_USR_TABLES_ENUM.PARTY_TABLE.toInt(), "Party", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultParty, "Pick A Party", 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty, "Pick A Party"); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table ask_tbl, party_selected, argt, defaultParty; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("party_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); defaultParty = Table.tableNew(); DBaseTable.execISql(defaultParty, "select short_name from party where int_ext = 0"); //create list of indexes for use in this report ask_tbl = Table.tableNew(); Ask.setEnterpriseTable (ask_tbl, "party", "party_id", "short_name", "Business Unit", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, defaultParty, "Pick A Party", 1); ret_val = Ask.viewTable(ask_tbl, "Party Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); ask_tbl.destroy(); return; } party_selected = ask_tbl.getTable("return_value", 1).copyTable(); party_selected.setTableTitle("Party List"); argt.setTable("party_list", 1, party_selected); argt.viewTable(); defaultParty.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves"); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt()); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx, "Pick a Curve"); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.Ask; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.enums.ASK_SELECT_TYPES; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class AskTest implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table index_list, ask_tbl, index_list_selected, argt, defaultIdx; String what, from, where; int ret_val; argt = arg0.getArgumentsTable(); argt.addCol("index_list", COL_TYPE_ENUM.COL_TABLE); argt.addRow(); // create list of indexes for use in this report index_list = Table.tableNew(); what = "index_id, index_name, format" ; from = "idx_def"; where = "index_status = 2 and db_status = 1"; DBaseTable.loadFromDbWithSQL (index_list, what, from, where); index_list.group("index_name"); defaultIdx = Table.tableNew(); defaultIdx.select(index_list, "index_name", "format EQ 2"); ask_tbl = Table.tableNew(); Ask.setAvsTable(ask_tbl, index_list, "Select Curves", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1, defaultIdx, "Pick a Curve", 1); ret_val = Ask.viewTable(ask_tbl, "Curve Selection", "Select your choice from pick list below:"); if(ret_val <= 0) { OConsole.oprint("\nUser pressed cancel. Aborting..."); index_list.destroy(); ask_tbl.destroy(); return; } index_list_selected = ask_tbl.getTable("return_value", 1).copyTable(); index_list_selected.setTableTitle("Index List"); index_list_selected.setColName(1, "index_id"); index_list_selected.select(index_list, "index_name, format", "index_id EQ $index_id"); index_list_selected.group("index_name"); argt.setTable("index_list", 1, index_list_selected); argt.viewTable(); ask_tbl.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class StmtExample implements IScript { public void execute(IContainerContext context) throws OException { Ask.ok("Ask.ok test"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; int query_id, retval; query_id = Query.getQueryIdFromBrowser(); if (query_id < 1) { retval = Ask.okCancel("No query from the browser, Do you want to continue?"); if (retval == 0) { OConsole.oprint("Operation Cancelled!\n"); Util.exitFail(); } } argt.addCol("query_id", COL_TYPE_ENUM.COL_INT); argt.addRow(); argt.setIntN("query_id", 1, query_id); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // Prompt the user to use the Default Data retval = Ask.yesNoCancel("Would you like to use the Default Data"); if (retval == 1) OConsole.oprint("\n Yes Clicked"); else if (retval == 0) OConsole.oprint("\n Cancel Clicked"); else if (retval == 2) OConsole.oprint("\n No Clicked"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id, run_id, pfolio; String comment, default_value, value, query_name; Table au, argt = Util.NULL_TABLE; query_id = Query.getQueryIdFromBrowser(); comment = "Run for All Deals(Yes) or Adhoc(No)"; default_value = "Yes"; value = Ask.getString(comment, default_value); if (Str.iEqual(value,"No") == 0){ OConsole.oprint("\nRunning for All Deals"); } else { OConsole.oprint("\nRunning for selected Deals (Adhoc)"); au = Query.updateCreateTableFromBrowser(); Query.updateBrowser(au); // save the criteria table - au - in argt for use in the main script argt.addCol("update_criteria", COL_TYPE_ENUM.COL_TABLE); if (argt.getNumRows() < 1){ argt.addRow(); } argt.setTable("update_criteria", 1, au); } query_name = Query.getQueryNameFromBrowser(); run_id = Sim.getNewSimRunId(query_id); Sim.prepareForReval(query_id, run_id); pfolio = Sim.getPfolio(); Sim.createRevalTable(argt); argt.setInt("QueryId", 1, query_id); argt.setInt("Portfolio", 1, pfolio); argt.setInt("SimRunId", 1, run_id); argt.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); argt.setString("QueryName", 1, query_name); Sim.cleanup(); Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `Ask.html`, `Ask_1.html`
