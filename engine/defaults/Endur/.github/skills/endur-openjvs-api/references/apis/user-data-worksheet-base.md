# UserDataWorksheetBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class UserDataWorksheetBase extends java.lang.Object`

This class provides functionality for handling a user data worksheet.

## Constructors

### `UserDataWorksheetBase`

```java
public UserDataWorksheetBase()
```

No description documented.

## Methods

### `getColKey`

```java
public static int getColKey(java.lang.String data_column_name, Table properties_table) throws OException
```

This function determines whether a particular column in the data table is a key. It returns 1 if the given column name in the data table has been designated as a key. If not it returns 0. This function should only be invoked after the properties table has been initialized, using the function initProperties (). Prerequisites: The function initProperties () and setColKey () should be called first in order to set a key column. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_column_name - data_column_name-Name of a column in the data table to determine if it is a key
- properties_table - properties_table-Table containing attribute information about the columns in the data table.

**Returns:** Returns 1 if the column is a key. Returns 0 if the column is not a key or it is not present in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetColKey

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int key_exists; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a key column key_exists = UserDataWorksheet.getColKey("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }

### `getColReadOnly`

```java
public static int getColReadOnly(java.lang.String data_column_name, Table properties_table) throws OException
```

This function determines whether a particular column in the data table is read only. It returns 1 if the given column name in the data table has been designated to be read only. If not it returns 0. This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_column_name - Name of a column in the data table to determine if it is read only
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** Returns 1 if the column is read only. Returns 0 if the column is not read only or it is not present in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetColReadOnly

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int read_only; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a read only column read_only = UserDataWorksheet.getColReadOnly("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }

### `getColParseBlankAsEmptyDate`

```java
public static int getColParseBlankAsEmptyDate(java.lang.String data_column_name, Table properties_table) throws OException
```

This function determines whether a particular date time column in the data table will translate blanks as the empty date. It returns 1 if the given column name in the data table when the column is operating in this mode. If not it returns 0. This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- data_column_name - Name of a column in the data table to determine if it will translate blanks to empty dates
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** Returns 1 if the column will have blanks translate to empty dates. Returns 0 if the column is not in this mode or it is not present in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetColParseBlankAsEmptyDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int read_only; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a read only column read_only = UserDataWorksheet.getColParseBlankAsEmptyDate("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }

### `getData`

```java
public static Table getData() throws OException
```

This function retrieves the data table from the argt table. This function should only be invoked within the "save" script. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Extracts The data table from the argt table that is passed to the "save" script

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table, argt; argt = context.getArgumentsTable(); if (0 == argt.getNumRows()){ Util.exitSucceed(); } // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); // Perform additional functionality Util.exitSucceed(); } }

### `getDefinitionName`

```java
public static java.lang.String getDefinitionName() throws OException
```

This function retrieves the name of the User Data Worksheet Definition. It is expected to be called by a User Data Worksheet Retrieve Script. None MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns the name of the User Data Worksheet Definition associated with this Retrieve Script. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetDefinitionName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String user_data_worksheet_definition_name = ""; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len (user_data_worksheet_definition_name) == 0){ OConsole.oprint ("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } Util.exitSucceed (); } }

### `getUserTableName`

```java
public static java.lang.String getUserTableName(java.lang.String user_data_definition_name) throws OException
```

This function retrieves the name of the User Table associated with the User Data Worksheet Definition. This function returns NULL for User Data Worksheet Definitions that were not created by the User Data Worksheet Definition Wizard. Context: This function works for Definitions that have been created by the User Data Worksheet Definition Wizard. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_data_definition_name - This is the name of a User Data Worksheet Definition.

**Returns:** On success it returns a STRING containing the name of the User Table associated with the User Data Worksheet Definition, which has been created by the User Data Worksheet Definition Wizard. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetUserTableName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This script will only work for a User Data Worksheet Definition // created by the User Data Worksheet Definition Wizard. String user_data_worksheet_definition_name, user_table_name; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint ("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ Util.exitFail(); } Util.exitSucceed (); } }

### `fillProperties`

```java
public static int fillProperties(java.lang.String user_data_definition_name, java.lang.String user_table_name, Table properties_table) throws OException
```

This function fills the properties_table, specifying the read only columns and the key columns of the User Table, if any. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_data_definition_name - This is the name of a User Data Worksheet Definition created by the User Data Worksheet Definition Wizard.
- user_table_name - This is the name of the User Table associated with the User Data Worksheet Definition
- properties_table - Table , This is the table filled by the function. This table will specify the read only columns and the key columns if any, of the User Table.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_FillProperties

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This retrieval script is only to be called for User Data Worksheet Definitions, // created by the User Data Worksheet Wizard. int retval; String user_data_worksheet_definition_name, user_table_name; Table data_table, properties_table; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } // Load the data_table from the data base data_table = Table.tableNew(user_table_name); retval = DBUserTable.load(data_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n" + DBUserTable.dbRetrieveErrorInfo(retval,"DBUserTable.load() failed")); data_table.destroy(); Util.exitFail(); } // In order to save our user table by the corresponding STD_SampleDataWorksheetSave script, // a Properties Table must be created. This properties table must specify at least one column // of the User table, user_table_name, to be a key column. // Create the properties table - structure only. properties_table = UserDataWorksheet.initProperties(); // Since this User Data Worksheet Definition was created using a Wizard, then the read only // columns and key columns have essentially been set in the Wizard and we merely need // to retrieve the information. // Fill in the properties_table, with the columns which are designated as key columns, // and with the columns designated as read only columns. UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, properties_table); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. retval = UserDataWorksheet.setDataAndProperties(data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed (); } }

### `getAuxiliaryData`

```java
public static Table getAuxiliaryData() throws OException
```

This function returns a Table containing extra data, such as transaction data or data resulting from a timer. A script may associate a transaction with the Table so that when the script is invoked, the transaction, as well as the associated pricing data, is passed to the script. Also, a script may specify a timer, which when expired, will invoke the script and pass along timer-related information to the script. It is under these conditions that the script would utilize this function to gain access to the auxiliary information. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns a table. On failure it returns NULL.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetAuxiliaryData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This retrieval script is only to be called for User Data Worksheet Definitions, // created by the User Data Worksheet Wizard. Table input_argt; input_argt = UserDataWorksheet.getAuxiliaryData(); } }

### `getCallbackAction`

```java
public static int getCallbackAction() throws OException
```

This function returns the code specifying the action for which the User Data Worksheet script was invoked. This function is only intended to be used by a User Data Worksheet Definition that utilizes one script to handle all three actions: Initilization, Editing, Saving. In this mode, the single script needs to know the reason it was invoked. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns the action which is one of the following. ENUM_UDW_ACTION.UDW_INIT_ACTION = 1 ENUM_UDW_ACTION.UDW_EDIT_ACTION = 2 ENUM_UDW_ACTION.UDW_SAVE_ACTION = 3 On failure it returns ENUM_UDW_ACTION.UDW_ACTION_NONE = 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackAction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int callback_action = UserDataWorksheet.getCallbackAction(); if (callback_action == ENUM_UDW_ACTION.UDW_INIT_ACTION.toInt()){ // Retrieve data, set local and global properties. } else if (callback_action == ENUM_UDW_ACTION.UDW_EDIT_ACTION.toInt()){ // Create picklists, change values, add new rows. } else if (callback_action == ENUM_UDW_ACTION.UDW_SAVE_ACTION.toInt()){ // save the data to the database. } } }

### `getCallbackCol`

```java
public static int getCallbackCol() throws OException
```

This function returns the column the User selected. This function should be called to determine which column the User selected. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns the number of a column in the data table. On failure it returns 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackCol

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table; int col = 0; int col_num = 0; int row = 0; int tran_num = 0; data_table = Table.tableNew(); data_table = UserDataWorksheet.getData(); col = UserDataWorksheet.getCallbackCol(); row = UserDataWorksheet.getCallbackRow(); col_num = data_table.getColNum("tran_num"); if (col == col_num){ tran_num = data_table.getInt(col, row); // Launch the Trade Input Screen associated with this transaction number. UserDataWorksheet.viewTransaction(data_table, tran_num); } data_table.destroy(); } }

### `getCallbackEvent`

```java
public static int getCallbackEvent() throws OException
```

When the callback action is ENUM_UDW_ACTION.UDW_EDIT_ACTION, this function returns the code specifying the event a User Data Worksheet Edit script is expected to respond to. This function is to be called by the Edit Script of the User Data Worksheet Definition. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns the event. This is one of the following. ENUM_UDW_EVENT.UDW_ADD_ROW_EVENT = 1 ENUM_UDW_EVENT.UDW_CLICK_EVENT = 2 ENUM_UDW_EVENT.UDW_COMBO_BOX_EVENT = 3 ENUM_UDW_EVENT.UDW_CUSTOM_BUTTON_EVENT = 4 ENUM_UDW_EVENT.UDW_DBLCLICK_EVENT = 5 ENUM_UDW_EVENT.UDW_DISPLAY_PICKLIST_EVENT = 6 ENUM_UDW_EVENT.UDW_FKEY_EVENT = 7 ENUM_UDW_EVENT.UDW_RV_MESSAGE_EVENT = 8 ENUM_UDW_EVENT.UDW_TED_EVENT = 9 ENUM_UDW_EVENT.UDW_TIMER_EVENT = 10 ENUM_UDW_EVENT.UDW_TREEVIEW_POSTPROCESS_EVENT = 11 ENUM_UDW_EVENT.UDW_VALUE_CHANGED_EVENT = 12 On failure it returns ENUM_UDW_EVENT.UDW_EVENT_NONE = 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackEvent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int callback_event = UserDataWorksheet.getCallbackEvent(); if (callback_event == ENUM_UDW_EVENT.UDW_ADD_ROW_EVENT.toInt()){ // Add a row to the data table. } else if (callback_event == ENUM_UDW_EVENT.UDW_VALUE_CHANGED_EVENT.toInt()){ // Change the current value in a given column and row. } else if (callback_event == ENUM_UDW_EVENT.UDW_DISPLAY_PICKLIST_EVENT.toInt()){ // Return a table of picklists values for a given column and row. } } }

### `getCallbackRow`

```java
public static int getCallbackRow() throws OException
```

This function returns the row the User selected. This function should be called to determine which row the User selected. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** On success it returns the number of a row in the data table. On failure it returns 0.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetCallbackRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table; int col = 0; int col_num = 0; int row = 0; int tran_num = 0; data_table = Table.tableNew(); data_table = UserDataWorksheet.getData(); col = UserDataWorksheet.getCallbackCol(); row = UserDataWorksheet.getCallbackRow(); col_num = data_table.getColNum("tran_num"); if (col == col_num){ tran_num = data_table.getInt(col, row); // Launch the Trade Input Screen associated with this transaction number. UserDataWorksheet.viewTransaction(data_table, tran_num); } data_table.destroy(); } }

### `getInfoTable`

```java
public static Table getInfoTable() throws OException
```

This function gets a pointer to the info table passed with the function issueServiceRequestByID (), if that was used to launch the User Data Worksheet Definition. Alternatively it gets a pointer to the info table placed by setInfoTable (). Prerequisites: The function issueServiceRequestWithTableArg () or setInfoTable () should have been called prior to calling this function. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table of information or a NULL table.

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_GetInfoTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table infoTable; // Get the info table from argt infoTable = UserDataWorksheet.getInfoTable(); //Perform additional functionality infoTable.destroy(); Util.exitSucceed(); } }

### `getLayoutInstanceId`

```java
public static int getLayoutInstanceId() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetLayoutInstanceId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int layoutInstanceId; // Get the layoutInstanceId from argt layoutInstanceId = UserDataWorksheet.getLayoutInstanceId(); //Perform additional functionality Util.exitSucceed(); } }

### `getProperties`

```java
public static Table getProperties() throws OException
```

This function retrieves the properties table from the argt table. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns the properties table previously constructed by the function initProperties ().

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table, argt; argt = context.getArgumentsTable(); if (0 == argt.getNumRows()){ Util.exitSucceed(); } // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); // Perform additional functionality Util.exitSucceed(); } }

### `initGlobalProperties`

```java
public static Table initGlobalProperties() throws OException
```

This function returns the structure only of a table which the Retrieve Script can use to store information that specifies global properties for a particular User Data Worksheet Definition. Such a global property might be disabling the ability to save, or add rows. This function must be invoked when needing to specify properties of the User Data Worksheet Definition which are global in nature. That is, properties not associated with a specific column and row. For example it should be called if it is desired to disable the ability to save. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table with columns but no rows. This table is meant to be filled in by the script with attribute information concerning the User Data Worksheet Definition, which information is not specific to columns in the data table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_InitGlobalProperties

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to save. UserDataWorksheet.setDisableSave(tblGlobalProperties) ; // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `initProperties`

```java
public static Table initProperties() throws OException
```

This function creates an empty table to store information that specifies the read only columns and the key columns. This function should be invoked when needing to specify read only columns and/or key columns. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns an empty properties table.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_InitProperties

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int retval; Table data_table, properties_table; // Load the data_table from the data base data_table = Table.tableNew("USER_MyUserTable"); DBUserTable.load(data_table); // Construct the properties table. properties_table = UserDataWorksheet.initProperties(); UserDataWorksheet.setColKey("id", data_table, properties_table); UserDataWorksheet.setColReadOnly("version", data_table, properties_table); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. retval = UserDataWorksheet.setDataAndProperties(data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed (); } }

### `removeStateColumns`

```java
public static int removeStateColumns( Table table) throws OException
```

This function deletes the additional state columns, "udw_insert", "udw_update", and "udw_delete" from the data table passed as an argument. These columns are used to determine if the row needs to be inserted, updated, or deleted. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - table containing the additional state columns.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RemoveStateColumns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int retval; Table data_table, properties_table; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); // Perform additional functionality retval = UserDataWorksheet.removeStateColumns(data_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to remove state columns."); Util.exitFail(); } Util.exitSucceed(); } }

### `saveUserTable`

```java
public static int saveUserTable( Table data_table, Table properties_table) throws OException
```

This function saves the contents of a User table. The data_table contains the additional state columns: "udw_insert", "udw_update", and "udw_delete", which allow this function to determine if an entry should be inserted, updated, or deleted. This function requires a key column to be specified in the properties_table. Prerequisites: The properties table must have "key" column information. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SaveUserTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, key_col; Table data_table, properties_table, argt; String key_column_name; argt = context.getArgumentsTable(); if (argt.getNumRows() == 0){ Util.exitSucceed(); } // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); if (properties_table == Util.NULL_TABLE || Table.isTableValid(properties_table) == 0){ OConsole.oprint("\nFailed to save, due to missing Properties Table."); Util.exitFail(); } retval = UserDataWorksheet.saveUserTable (data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to save the data table."); Util.exitFail(); } Util.exitSucceed(); } }

### `setAreaForExtraButtons`

```java
public static int setAreaForExtraButtons( Table global_properties_table, int lbox_y_origin_increment) throws OException
```

This function shortens the height of the table of data being displayed, thereby allowing the resulting free space between the standard buttons and the table to be used for the placement of custom buttons. This function should be called in the Retrieve script if it is desired to free space for the use of custom buttons. It should only be called after the global properties table has been initialized, using the function initGlobalProperties (). The number of pixels set aside for custom buttons. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- lbox_y_origin_increment -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetAreaForExtraButtons

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // The following function will free up rectangle having a height of 40 pixels, and a // width equal to the width of the panel. This rectangle will be located between the // row of standard buttons and the displayed data. UserDataWorksheet.setAreaForExtraButtons(tblGlobalProperties, 40); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `setInfoTable`

```java
public static int setInfoTable( Table client_table) throws OException
```

Places a table of information in returnt, which table can be accessed during the duration of a User Data Worksheet Definition by its script calling USER_DATA_WORKSHEET.getInfoTable(). Prerequisites: None. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- client_table -

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_SetInfoTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInfoTable; tblInfoTable = Table.tableNew("user_my_table"); DBUserTable.load(tblInfoTable); UserDataWorksheet.setInfoTable(tblInfoTable); //Perform additional functionality tblInfoTable.destroy(); Util.exitSucceed(); } }

### `setColFormattedString`

```java
public static int setColFormattedString(java.lang.String data_column_name, Table data_table, Table properties_table, int ref_id) throws OException
```

This function enables an integer column in the data table to be formatted automatically using a reference id, by the User Data Worksheet core code. For example if the reference id is 0, the values in the column will be displayed as instruments, which is the reference table for an id of 0. This function should be invoked when it is desired to display the values of an integer column in the data table according to a reference id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_column_name - Name of an integer column in the data table to be formatted with a reference id.
- data_table - This is the table for which the column will be formatted according to the passed in reference id.
- properties_table - This is the table which holds properties for individual columns of the data table. It must be created by the function initProperties ().
- ref_id - This must be a valid REF_ID.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColFormattedString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); // Display strings instead of integers in the "instruments" column. UserDataWorksheet.setColFormattedString("instruments", tblData, tblProperties, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); } }

### `setColKey`

```java
public static int setColKey(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified column as a key column. This function should only be invoked after the properties table has been initialized, using the function initProperties (). Prerequisites: The function initProperties () should be called first to set up the Properties Table GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_column_name - This is the name of a column in the data table to set as a key column
- data_table - Table of data containing the specified column to be set as a key
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColKey

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); UserDataWorksheet.setColKey("id", tblData, tblProperties); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); } }

### `setColReadOnly`

```java
public static int setColReadOnly(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified column as a readonly column. This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_column_name - This is the name of a column in the data table to set as a read only column
- data_table - Table of data containing the specified column to be set as a read only column
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColReadOnly

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; int retval; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("id", tblData, tblProperties); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); retval = UserDataWorksheet.setDataAndProperties (data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `setColParseBlankAsEmptyDate`

```java
public static int setColParseBlankAsEmptyDate(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified date time column into a mode where blanks will be translated to the empty date.. This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- data_column_name - This is the name of a date time column in the data table where blanks will translate to empty dates.
- data_table - Table of data containing the specified column where blanks will translate to empty dates.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetColParseBlankAsEmptyDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String user_table_name = "user_am_bank_statement"; Table data_table = new Table(user_table_name); DBUserTable.load(data_table); Table properties_table = UserDataWorksheetBase.initProperties(); UserDataWorksheetBase.setColKey ("bank_id", data_table, properties_table); UserDataWorksheetBase.setParseBlankAsEmptyDate("bank_date", properties_table, data_table); UserDataWorksheetBase.setDataAndProperties(data_table, properties_table); } }

### `setDataAndProperties`

```java
public static int setDataAndProperties( Table data_table, Table properties_table) throws OException
```

Given a data table and a properties table, this function stores the tables within the "returnt" table. This should be the last function called in a User Data Worksheet OpenJVS retrieval script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- data_table - Table of data.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDataAndProperties

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; int retval; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("id", tblData, tblProperties); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); retval = UserDataWorksheet.setDataAndProperties (data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `setDisableAddRow`

```java
public static int setDisableAddRow( Table global_properties_table) throws OException
```

This function disables the ability to add rows. This function should be called in the Retrieve script if it is desired to prevent the User from adding a row to the data table. It should only be invoked after the global properties table has been initialized, using the function initGlobalProperties (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableAddRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to add rows. UserDataWorksheet.setDisableAddRow(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `setDisableDelRow`

```java
public static int setDisableDelRow( Table global_properties_table) throws OException
```

This function disables the ability to delete rows. This function should be called in the Retrieve script if it is desired to prevent the User from deleting a row in the data table. It should only be invoked after the global properties table has been initialized, using the function initGlobalProperties (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableDelRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to delete rows. UserDataWorksheet.setDisableDelRow(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `setDisableReload`

```java
public static int setDisableReload( Table global_properties_table) throws OException
```

This function disables the ability to reload the data table. This function should be called in the Retrieve script if it is desired to prevent the User from reloading the data table. It should only be invoked after the global properties table has been initialized, using the function initGlobalProperties (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableReload

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to reload. UserDataWorksheet.setDisableReload(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `setDisableSave`

```java
public static int setDisableSave( Table global_properties_table) throws OException
```

This function disables the ability to save the data table. This function should be called in the Retrieve script if it is desired to prevent the User from saving the data table. It should only be invoked after the global properties table has been initialized, using the function initGlobalProperties (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetDisableSave

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to save. UserDataWorksheet.setDisableSave(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `setPicklistValues`

```java
public static int setPicklistValues( Table edit_script_table) throws OException
```

This function stores the table of picklist values in returnt. This function should be called in the Edit script only when a table of picklist values has been requested. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- edit_script_table - A table of picklist values created by the Edit script.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetPicklistValues

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table, picklist_values; int col, row; String col_name; picklist_values = Table.tableNew(); data_table = UserDataWorksheet.getData(); col = data_table.scriptDataGetCallbackCol(); row = data_table.scriptDataGetCallbackRow(); col_name = data_table.getColName(col) ; // Only provide a table of picklist values for this column if (Str.equal(col_name, "color_string") != 0){ // Build the table of picklist values you wish to return. // picklist_values = build_color_menu(); // In the User Data Worksheet framework we MUST call the following // function, which makes a copy of the picklist_values table. This is // because the core User Data Worksheet code uses a specific access function // to obtain the picklist_values table from the returnt table. UserDataWorksheet.setPicklistValues(picklist_values); picklist_values.destroy() ; } } }

### `setRowInserted`

```java
public static int setRowInserted( Table table, int row) throws OException
```

This function is to be called by the Edit script whenever it adds a row to the table, in order to mark that this row is a new row. This function should be called in the Edit script whenever the Edit script adds a row to the data table. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - Table , The data table.
- row - int , the number of the new row just added to the table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetRowInserted

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table; int row; data_table = UserDataWorksheet.getData(); row = data_table.addRow(); UserDataWorksheet.setRowInserted(data_table, row); // Insert data into this new row of the data_table. } }

### `setRowUpdated`

```java
public static int setRowUpdated( Table table, int row) throws OException
```

This function is to be called by the Edit script whenever it changes a row in the table, in order to mark that this row has been updated. This function should be called in the Edit script whenever the Edit script updates a row in the data table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - Table , The data table.
- row - int , the number of the row that has been updated.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetRowUpdated

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table;; int col, row; data_table = UserDataWorksheet.getData(); col = data_table.scriptDataGetCallbackCol(); row = data_table.scriptDataGetCallbackRow(); // Change the data in the col and row of the data_table. UserDataWorksheet.setRowUpdated(data_table, row); } }

### `setWindowTitle`

```java
public static int setWindowTitle( Table global_properties_table, java.lang.String window_title) throws OException
```

This function allows a Screen Title to be specified. This function should be called in the Retrieve script if it is desired to display the User Data Worksheet Definition with a different Screen Title from its Definition. It should be called after the Global Properties Table has been initialized, using the function initGlobalProperties (). Prerequisites: The function initGlobalProperties () must be called before this function is called. GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- global_properties_table - Table , Table containing attribute information which is not related to columns in the data table.
- window_title - string * , The Screen Title.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetWindowTitle

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Set window title. UserDataWorksheet.setWindowTitle(tblGlobalProperties, "User Table - user_my_table"); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `runGenericAction`

```java
public static int runGenericAction( Table data_table, Table table) throws OException
```

This function allows the script to run a generic action. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- data_table - table of data
- table - Table of data to be added to the args of the action

**Returns:** On success it returns OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RunGenericAction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if (Str.equal(name, "tran_pbut") != 0){ GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }

### `setColInvokeOnDoubleClick`

```java
public static int setColInvokeOnDoubleClick(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified column to invoke the script on double click This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_column_name - This is the name of a column in the data table which is to invoke the script on double click
- data_table - Table of data containing the specified column to invoke the script on double click
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_SetColInvokeOnDoubleClick

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnDoubleClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_DBLCLICK_EVENT: edit_handle_UDW_DBLCLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_DBLCLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }

### `setColInvokeOnValueChanged`

```java
public static int setColInvokeOnValueChanged(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified column to invoke the script on value changed. This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_column_name - This is the name of a column in the data table which is to invoke the script on value changed.
- data_table - Table of data containing the specified column to invoke the script on value changed.
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_SetColInvokeOnValueChanged

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnValueChanged("name", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_DBLCLICK_EVENT: edit_handle_UDW_DBLCLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_DBLCLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }

### `getRemoteJobName`

```java
public static java.lang.String getRemoteJobName() throws OException
```

This function can be used to identify which job finished executing. Upon the completion of this job, the User Data Worksheet edit script will be called with the UDW_POST_JOB_IN_PROCESS_EVENT. Hence, this function will be called in this edit event , to identify which job completed. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** On success it returns OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_GetRemoteJobName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, job_name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" + s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0){ s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); //The name we assigned to the remote job is "Job1". The script to be run out-of-process is DBretrievalscript. //tmpTable is passed on as argt to the remote job. UserDataWorksheet.runRemoteJob("DBretrievalscript", tmpTable, "job1"); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; case UDW_POST_JOB_IN_PROCESS_EVENT: //The input_table is what is returned by the script after it finishes executing on screng. input_table = UserDataWorksheet.getAuxiliaryData(); //job_name is the name of the remote_job which just finished. job_name = UserDataWorksheet.getRemoteJobName(); break; } break; } } }

### `runRemoteJob`

```java
public static int runRemoteJob(java.lang.String script_name, Table client_data_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- script_name -
- client_data_table -

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RunRemoteJob

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, job_name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" + s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0){ s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); //The script to be run out-of-process is DBretrievalscript. //tmpTable is passed on as argt to the remote job. UserDataWorksheet.runRemoteJob("DBretrievalscript", tmpTable); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; case UDW_POST_JOB_IN_PROCESS_EVENT: //The input_table is what is returned by the script after it finishes executing on screng. input_table = UserDataWorksheet.getAuxiliaryData(); //job_name is the name of the remote_job which just finished. job_name = UserDataWorksheet.getRemoteJobName(); break; } break; } } }

### `runRemoteJob`

```java
public static int runRemoteJob(java.lang.String script_name, Table client_data_table, java.lang.String job_name) throws OException
```

This function will run the script - "script_name", out-of-process. It could be used in the edit script of the User Data Worksheet when one wishes to perform a long operation like fetch a large quantity of data. In this case, one could call the script which fetches data, out-of-process. This will enable the parent process to continue, without waiting for the operation to finish executing. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- script_name - The name of the script which is to be run out-of-process as a remote job.
- client_data_table - A table of data which is passed on as argt to the remote job.
- job_name - This may be used to assign a name to the remote job.

**Returns:** On success it returns OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_RunRemoteJob

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, job_name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" + s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0){ s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); //The name we assigned to the remote job is "Job1". The script to be run out-of-process is DBretrievalscript. //tmpTable is passed on as argt to the remote job. UserDataWorksheet.runRemoteJob("DBretrievalscript", tmpTable, "job1"); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; case UDW_POST_JOB_IN_PROCESS_EVENT: //The input_table is what is returned by the script after it finishes executing on screng. input_table = UserDataWorksheet.getAuxiliaryData(); //job_name is the name of the remote_job which just finished. job_name = UserDataWorksheet.getRemoteJobName(); break; } break; } } }

### `getSelectedRows`

```java
public static int getSelectedRows( Table rows_table) throws OException
```

This method may be used if one wants to know which of the rows in the User Data Worksheet are selected/highlighted. It populates a table containing a single column of row numbers. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- rows_table - A valid table which will be populated by the method.

**Returns:** OLF_RETURN_SUCCEED for success, else OLF_RETURN_APP_FAILURE.

**Throws**
- OException - throws OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_GetSelectedRows

**Example:** // Java Code Example import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PopulateData implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tTransactionList = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; Table tblHighlights = Util.NULL_TABLE; Table rows_table = Util.NULL_TABLE; int callback_type, callback_event; String sName; OConsole.oprint("+PopulateData " + ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()).name() + "\n"); callback_type = UserDataWorksheet.getCallbackAction(); switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: tTransactionList = Table.tableNew("Transactions Table"); tblGlobalProperties = UserDataWorksheet.initGlobalProperties (); DBaseTable.execISql(tTransactionList,"select * from ab_tran where tran_status = 3"); UserDataWorksheet.setAllTables(tTransactionList, tblProperties, tblGlobalProperties); tTransactionList.destroy(); tTransactionList = Util.NULL_TABLE; break; //case ENUM_UDW_ACTION.UDW_EDIT_ACTION.toInt(): case UDW_EDIT_ACTION: rows_table = Table.tableNew("Selected Rows Table"); callback_event = UserDataWorksheet.getCallbackEvent(); OConsole.oprint("+" + ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()).name() + "\n"); switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: tblHighlights = UserDataWorksheet.getSelectedRows(rows_table); tblHighlights.viewTable(); break; case UDW_COMBO_BOX_EVENT: break; case UDW_RV_MESSAGE_EVENT: break; default: break; } default: break; } } }

### `setColInvokeOnClick`

```java
public static int setColInvokeOnClick(java.lang.String data_column_name, Table data_table, Table properties_table) throws OException
```

This function sets the specified column to invoke the script on a click This function should only be invoked after the properties table has been initialized, using the function initProperties (). GUI: This function is associated with the User Data Worksheet Screen. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- data_column_name - This is the name of a column in the data table which is to invoke the script on a click
- data_table - Table of data containing the specified column to invoke the script on a click
- properties_table - Table containing attribute information about the columns in the data table.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_SetColInvokeOnSingleClick

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CLICK_EVENT: edit_handle_UDW_CLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_CLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }

### `loadNewInstance`

```java
public static int loadNewInstance(java.lang.String udw_script_name, Table new_data_table) throws OException
```

This method loads a new User Data Worksheet instance. It runs the User Data Worksheet Script provided as its first parameter. One could also provide a new table of data to the Script. This new data table would be accessible to the new Script by calling the function - UserDataWorksheet.getNewData(). Note: This method is to be called in the Edit Action of the User Data Worksheet. Also, it has to be called last in its respective Edit event. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- udw_script_name - The name of the new User Data Worksheet Script to be executed
- new_data_table - This parameter is used to provide a new table of data to the Script. This new data table would be accessible to the new script by calling the function - UserDataWorksheet.getNewData()

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_LoadNewInstance

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CLICK_EVENT: edit_handle_UDW_CLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_CLICK_EVENT() throws OException { Table table = Table.tableNew("New Data Table"); table.addCol( "col1", COL_TYPE_ENUM.COL_CELL ); table.addCol( "col2", COL_TYPE_ENUM.COL_CELL ); table.setColTitle( 1, "Data"); table.setColTitle( 2, "Manipulated Data"); table.addNumRows(8); //Fill in the first column of the table for the panel table.setCellInt( 1, 1, 12345, "fg=green,bg=black, symbol=person"); table.setCellDouble( 1, 4, 1000000, "fg=blue,just=center"); table.setCellString( 1, 6, "Hello World!"); //Will replace the existing UDW by calling the UDW_INIT_ACTION of the script "Add Row Event Script" UserDataWorksheet.loadNewInstance( "Add Row Event Script", table); } }

### `getNewData`

```java
public static int getNewData( Table new_data_table) throws OException
```

This method takes an instantiated TablePtr and populates it with the new data table set by the method - UserDataWorksheet.loadNewInstance(). This method must be called in the UDW_INIT_ACTION and the new table should be set as the data_table by calling UserDataWorksheet.setDataAndProperties() or UserDataWorksheet.setAllTables() PREREQUISITES: This method retrieves a valid table if UserDataWorksheet.loadNewInstance() has been called prior. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- new_data_table - This parameter is an instantiated TablePtr. The method populates this with the new data table set by the method - UserDataWorksheet.loadNewInstance().

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if failure

**Throws**
- OException - OException on failure

**AvsFunction:** USER_DATA_WORKSHEET_GetNewData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("New Table"); UserDataWorksheet.getNewData(data_table); Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } }

### `getStdButtonDefaultLocationX`

```java
public static int getStdButtonDefaultLocationX( UDW_STD_BUTTONS UDWStdButton) throws OException
```

Returns default x coordinate value for standard button. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- UDWStdButton - enum for standard button

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetStdButtonDefaultLocationX

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }

### `getStdButtonDefaultLocationY`

```java
public static int getStdButtonDefaultLocationY( UDW_STD_BUTTONS UDWStdButton) throws OException
```

Returns default y coordinate value for standard button. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- UDWStdButton - enum for standard button

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetStdButtonDefaultLocationY

**Example:** public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }

### `getStdButtonDefaultSizeWidth`

```java
public static int getStdButtonDefaultSizeWidth( UDW_STD_BUTTONS UDWStdButton) throws OException
```

Returns default width of standard button. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- UDWStdButton - enum for standard button

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetStdButtonDefaultSizeWidth

**Example:** public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }

### `getStdButtonDefaultSizeHeight`

```java
public static int getStdButtonDefaultSizeHeight( UDW_STD_BUTTONS UDWStdButton) throws OException
```

Returns default height of standard button. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- UDWStdButton - enum for standard button

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetStdButtonDefaultSizeHeight

**Example:** public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }

### `setStdGridLocation`

```java
public static int setStdGridLocation( Table global_properties_table, int x_pos, int y_pos) throws OException
```

Set standard grid location. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- x_pos - X-value for Standard Grid
- y_pos - Y-value for Standard Grid

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetStdGridLocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 300); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }

### `setStdGridSize`

```java
public static int setStdGridSize( Table global_properties_table, int width, int height) throws OException
```

Set size for the UDW GUI data grid. When specifying the width and height, this function may be used in conjuction with functions getPanelSizeWidth() and getPanelSizeHeight(). MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- width - Width of Standard Grid.
- height - Height of Standard Grid.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetStdGridSize

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 500); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }

### `setStdButtonLabel`

```java
public static int setStdButtonLabel( Table global_properties_table, UDW_STD_BUTTONS UDWStdButton, java.lang.String label) throws OException
```

Set label of Standard Button. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- UDWStdButton - Standard Button Enum.
- label - Standard Button Label

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetStdButtonLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 300); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }

### `setStdButtonLocation`

```java
public static int setStdButtonLocation( Table global_properties_table, UDW_STD_BUTTONS UDWStdButton, int x_pos, int y_pos) throws OException
```

Set Standard Button location. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- UDWStdButton - Standard Button Enum.
- x_pos - X-value of Standard Button.
- y_pos - Y-value of Standard Button.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetStdButtonLocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 300); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }

### `setStdButtonSize`

```java
public static int setStdButtonSize( Table global_properties_table, UDW_STD_BUTTONS UDWStdButton, int width, int height) throws OException
```

Set Standard Button size. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- UDWStdButton - Standard Button Enum.
- width - Width of Standard Button.
- height - Height of Standard Button.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_SetStdButtonSize

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 300); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }

### `setAllTables`

```java
public static int setAllTables( Table data_table, Table properties_table, Table global_properties_table) throws OException
```

Given a data table, a properties table, and a global properties table, and optionally a custom menu table, this function stores the tables within the "returnt" table. This should be the last function called in a User Data Worksheet retrieval script. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- data_table - n
- properties_table - n
- global_properties_table - n

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetAllTables

**Example:** public class TestJVSScript implements IScript{ final int VIEW_TABLE = 1; final int VIEW_CRYSTAL = 2; public void execute(IContainerContext context) throws OException{ Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table subMenu1 = UserDataWorksheet.initCustomMenu("File"); Table subMenu2 = UserDataWorksheet.initCustomMenu("Custom"); UserDataWorksheet.addSeparatorToMenu(subMenu1); UserDataWorksheet.addItemToMenu(subMenu1, VIEW_CRYSTAL, "View Crystal"); UserDataWorksheet.addItemToMenu(subMenu2, VIEW_TABLE, "View Table"); UserDataWorksheet.addSubMenuToMenu(subMenu1, "More Options", subMenu2); UserDataWorksheet.addMenuToMenuBar(menuBar, "File", subMenu1); UserDataWorksheet.addMenuToMenuBar(menuBar, "&Custom", subMenu1); switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties, menuBar);

### `setAllTables`

```java
public static int setAllTables( Table data_table, Table properties_table, Table global_properties_table, Table custom_menu_table) throws OException
```

Given a data table, a properties table, and a global properties table, and optionally a custom menu table, this function stores the tables within the "returnt" table. This should be the last function called in a User Data Worksheet retrieval script. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- data_table - n
- properties_table - n
- global_properties_table - n
- custom_menu_table - n

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetAllTables

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to save. UserDataWorksheet.setDisableSave(tblGlobalProperties) ; // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }

### `initCustomMenu`

```java
public static Table initCustomMenu(java.lang.String menu_table_name) throws OException
```

Initializes and returns custom menu table. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- menu_table_name - Name for custom menu table.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_InitCustomMenu

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `addSeparatorToMenu`

```java
public static void addSeparatorToMenu( Table menu_table) throws OException
```

This method adds a separator line to a custom menu. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- menu_table - The table containing the menu. This should be created using the initCustomMenu method.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_AddSeparatorToMenu

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `addItemToMenu`

```java
public static int addItemToMenu( Table menu_table, int menu_item_id, java.lang.String menu_item_label) throws OException
```

This method adds a menu item to a menu. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- menu_table - The table containing the menu. This should be created using the initCustomMenu method.
- menu_item_id - The unique id from this menu item.
- menu_item_label - The string displayed on this menu for this menu item.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_AddItemToMenu

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `addSubMenuToMenu`

```java
public static int addSubMenuToMenu( Table menu_table, java.lang.String sub_menu_label, Table sub_menu_table) throws OException
```

This method adds a sub-menu to a menu. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- menu_table - The table containing the menu. This should be created using the initCustomMenu method.
- sub_menu_label - The display name for the sub-menu on the menu bar.
- sub_menu_table - The table containing the sub-menu. This should be created using the initCustomMenu method.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_AddSubMenuToMenu

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `addMenuToMenuBar`

```java
public static int addMenuToMenuBar( Table menu_bar_table, java.lang.String menu_label, Table menu_table) throws OException
```

This method adds a top level menu to a menu bar. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- menu_bar_table - The table containing the menu bar. This should be created using the initCustomMenuBar method.
- menu_label - The name of the menu to add to the menu bar.
- menu_table - The table containing the menu. This should be created using the initCustomMenu method.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on failure

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_AddMenuToMenuBar

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `initCustomMenuBar`

```java
public static Table initCustomMenuBar() throws OException
```

Initializes and returns a menu bar table. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_InitCustomMenuBar

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `getSelectedMenuItemId`

```java
public static int getSelectedMenuItemId() throws OException
```

Returns the custom menu item id on custom menu event. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the menu item id on success and throws an OException on failure.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** SCRIPT_USER_DATA_WORKSHEET_GetSelectedMenuItemId

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `getSelectedMenuItemLabel`

```java
public static java.lang.String getSelectedMenuItemLabel() throws OException
```

Returns the custom menu item label on custom menu event. MINIMUM_SYSTEM_VERSION: V12

**Returns:** This method returns the menu item id on success and throws an OException on failure.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** SCRIPT_USER_DATA_WORKSHEET_GetSelectedMenuItemLabel

**Example:** package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }

### `setStdButtonResizeFlags`

```java
public static int setStdButtonResizeFlags( Table global_properties_table, UDW_STD_BUTTONS UDWStdButton, UDW_HORIZONTAL_RESIZE horizontal_resize, UDW_VERTICAL_RESIZE vertical_resize) throws OException
```

Allow users to set the resize flags to specify anchoring behavior and keep the height and width of standard buttons. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- UDWStdButton - Standard Button Enum
- horizontal_resize - Horizontal Resize Flag Enum
- vertical_resize - Vertical Resize Flag Enum

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetStdButtonResizeFlags

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class WidgetResizeFlag implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... global_properties_table = UserDataWorksheet.initGlobalProperties(); ... UserDataWorksheet.setStdButtonResizeFlags(global_properties_table, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, UDW_HORIZONTAL_RESIZE.UDW_FIX_RIGHT_AND_WIDTH, UDW_VERTICAL_RESIZE.UDW_FIX_BOTTOM_AND_HEIGHT); UserDataWorksheet.setAllTables(data_table, properties_table, global_properties_table);

### `getStdGridDefaultLocationX`

```java
public static int getStdGridDefaultLocationX() throws OException
```

Returns the default X-coordinate for the UDW GUI data grid MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws and OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetStdGridDefaultLocationX

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, gridY-40); UserDataWorksheet.setStdGridSize(global_properties_table, gridWidth, gridHeight);

### `getStdGridDefaultLocationY`

```java
public static int getStdGridDefaultLocationY() throws OException
```

Returns the default Y-coordinate for the UDW GUI data grid MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetStdGridDefaultLocationY

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, gridY-40); UserDataWorksheet.setStdGridSize(global_properties_table, gridWidth, gridHeight);

### `getStdGridDefaultSizeWidth`

```java
public static int getStdGridDefaultSizeWidth() throws OException
```

Returns the default width for the UDW GUI data grid MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetStdGridDefaultSizeWidth

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, gridY-40); UserDataWorksheet.setStdGridSize(global_properties_table, gridWidth, gridHeight);

### `getStdGridDefaultSizeHeight`

```java
public static int getStdGridDefaultSizeHeight() throws OException
```

Returns the default height for the UDW GUI data grid MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws and OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetStdGridDefaultSizeHeight

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, gridY-40); UserDataWorksheet.setStdGridSize(global_properties_table, gridWidth, gridHeight);

### `getPanelSizeWidth`

```java
public static int getPanelSizeWidth() throws OException
```

Returns the current width of the panel that UDW resides in. This method can be used in conjunction with setStdGridSize to set the size of the grid relative to the size of the containing panel. See code example. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetPanelSizeWidth

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int panelWidth = UserDataWorksheet.getPanelSizeWidth(); int panelHeight = UserDataWorksheet.getPanelSizeHeight(); int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); int newGridWidth = panelWidth - 40; //set grid width to be 40 less than panel width int newGridHeight = panelHeight - 110; //set grid height to be 110 less than panel height UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, newGridY); UserDataWorksheet.setStdGridSize(global_properties_table, newGridWidth, newGridHeight);

### `getPanelSizeHeight`

```java
public static int getPanelSizeHeight() throws OException
```

Returns the current height of the panel that UDW resides in. This method can be used in conjunction with setStdGridSize to set the size of the grid relative to the size of the containing panel. See code example. MINIMUM_SYSTEM_VERSION: V11

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_GetPanelSizeHeight

**Example:** package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int panelWidth = UserDataWorksheet.getPanelSizeWidth(); int panelHeight = UserDataWorksheet.getPanelSizeHeight(); int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); int newGridWidth = panelWidth - 40; //set grid width to be 40 less than panel width int newGridHeight = panelHeight - 110; //set grid height to be 110 less than panel height UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, newGridY); UserDataWorksheet.setStdGridSize(global_properties_table, newGridWidth, newGridHeight);

### `setPanelMinSizeForScrollbar`

```java
public static int setPanelMinSizeForScrollbar( Table global_properties_table, int min_width, int min_height) throws OException
```

When the end-user resizes the User Data Worksheet screen, this method overrides the threshold at which scrollbars will appear/disappear on the sceen. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- min_width - Minimum panel width
- min_height - Minimum panel height

**Throws**
- OException - Throws and OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_SetUDWPanelMinSizeForScrollbar

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: global_properties_table = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setPanelMinSizeForScrollbar(global_properties_table, 0, 0);

### `setPanelSize`

```java
public static int setPanelSize( Table global_properties_table, int width, int height) throws OException
```

When User Data Worksheet is in stand-alone mode, this method allows the user to set the panel's startup width and height. When User Data Worksheet is run in Desktop and Custom Deal Entry, this method does not have any effects. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- width - Custom panel width.
- height - Custom panel height.

**Throws**
- OException - Throws and OException in case of error.

**AvsFunction:** USER_DATA_WORKSHEET_SetPanelSize

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: Table global_properties_table = UserDataWorksheet.initGlobalProperties(); Table properties_table = UserDataWorksheet.initProperties(); Table data_table = Table.tableNew("Data Table"); UserDataWorksheet.setPanelSize(global_properties_table, 200, 200); UserDataWorksheet.setAllTables(data_table, properties_table, global_properties_table); break;

### `launchASKWithDefinition`

```java
public static Table launchASKWithDefinition(java.lang.String udw_definition, Table data_table, Table properties_table, Table global_properties_table, java.lang.String window_title) throws OException
```

Launches a new modal instance of User Dataworksheet (given a User Dataworksheet Definition) with an OK and Cancel button at the bottom. If a valid data table is passed in, the new User Dataworksheet instance will be initialized with the passed in data table, properties table, and global properties table, bypassing the specified deinition's init script. If a valid data table was passed in, upon hitting the OK button, changes to the data table as well as user interactions with custom widgets are returned in a new table created by the function. This method is used only in the context of User Data Worksheet when obtaining end user input is desired. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- udw_definition - Name of a User Dataworksheet Definition
- data_table - Table of data.
- properties_table - This is the table which holds properties for individual columns of the data table.
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- window_title - Window title for the launched ASK window.

**Returns:** Returns a table with user interactions if the user presses OK. Returns Util.NULL_TABLE otherwise.

**Throws**
- OException - In case of error, an OException is thrown.

**AvsFunction:** SCRIPT_USER_DATA_WORKSHEET_LaunchASKWithDefinition

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: handleInitAction(); break; case UDW_EDIT_ACTION: handleEditAction(); break; case UDW_SAVE_ACTION: handleSaveAction(); break; } } void handleInitAction() throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); Table globalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table dataTable = Table.tableNew("Data Table"); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(dataTable, sqlQuery); dataTable.defaultFormat(); dataTable.scriptDataAddWidget("opt1_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=15, h=22, w=140", "label=Option 1"); dataTable.scriptDataAddWidget("opt2_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=45, h=22, w=140", "label=Option 2"); UserDataWorksheet.setStdGridLocation(globalPropertiesTable, 10, 80); UserDataWorksheet.setAllTables(dataTable, propertiesTable, globalPropertiesTable); } void handleEditAction() throws OException { Table dataTable = UserDataWorksheet.getData(); String callbackName = dataTable.scriptDataGetCallbackName(); Table newPropertiesTable = UserDataWorksheet.initProperties(); Table newGlobalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table newDataTable = Table.tableNew("Child Data"); UserDataWorksheet.setPanelSize(newGlobalPropertiesTable, 600, 300); UserDataWorksheet.setDisableAddRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableDelRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableReload(newGlobalPropertiesTable); UserDataWorksheet.setStdGridLocation(newGlobalPropertiesTable, -2000, -2000); String positionStr = "x=" + 180 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140 + UDW_HORIZONTAL_RESIZE.UDW_FIX_LEFT_ONLY.toString() + " " + UDW_VERTICAL_RESIZE.UDW_FIX_TOP_ONLY.toString(); newDataTable.scriptDataAddWidget("Show Data", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); Table toolsetList = Table.tableNew(); Ref.loadFromRef(toolsetList, SHM_USR_TABLES_ENUM.TOOLSETS_TABLE); newDataTable.scriptDataAddWidget("SelectToolsetLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=15, y=50, h=20, w=250", "label=Select Toolset:"); newDataTable.scriptDataAddWidget("toolsetCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=15, y=75, h=20, w=250", "", toolsetList); Table partyList = Table.tableNew(); Ref.loadFromRef(partyList, SHM_USR_TABLES_ENUM.PARTY_TABLE); newDataTable.scriptDataAddWidget("SelectPartyLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=300, y=50, h=20, w=250", "label=Select Party:"); newDataTable.scriptDataAddWidget("partyCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=300, y=75, h=20, w=250", "", partyList); Table returnDataTable; switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("opt1_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithDefinition("xUDWChild", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 1"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else if (callbackName.equals("opt2_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithScript("xChildUDW", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 2"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else { Ask.ok("Unknown button pressed"); } break; } } void handleSaveAction() throws OException { } }

### `launchASKWithScript`

```java
public static Table launchASKWithScript(java.lang.String udw_script, Table data_table, Table properties_table, Table global_properties_table, java.lang.String window_title) throws OException
```

Launches a new modal instance of User Dataworksheet (given a User Dataworksheet Script) with an OK and Cancel button at the bottom. If a valid data table is passed in, the new User Dataworksheet instance will be initialized with the passed in data table, properties table, and global properties table, bypassing the specified deinition's init script. If a valid data table was passed in, upon hitting the OK button, changes to the data table as well as user interactions with custom widgets are returned in a new table created by the function. This method is used only in the context of User Data Worksheet when obtaining end user input is desired. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- udw_script - Name of a User Dataworksheet Script
- data_table - Table of data.
- properties_table - This is the table which holds properties for individual columns of the data table.
- global_properties_table - Table containing attribute information which is not related to columns in the data table.
- window_title - Window title for launched ASK window.

**Returns:** Returns a table with user interactions if the user presses OK. Returns Util.NULL_TABLE otherwise.

**Throws**
- OException - In case of error, an OException is thrown.

**AvsFunction:** SCRIPT_USER_DATA_WORKSHEET_LaunchASKWithScript

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: handleInitAction(); break; case UDW_EDIT_ACTION: handleEditAction(); break; case UDW_SAVE_ACTION: handleSaveAction(); break; } } void handleInitAction() throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); Table globalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table dataTable = Table.tableNew("Data Table"); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(dataTable, sqlQuery); dataTable.defaultFormat(); dataTable.scriptDataAddWidget("opt1_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=15, h=22, w=140", "label=Option 1"); dataTable.scriptDataAddWidget("opt2_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=45, h=22, w=140", "label=Option 2"); UserDataWorksheet.setStdGridLocation(globalPropertiesTable, 10, 80); UserDataWorksheet.setAllTables(dataTable, propertiesTable, globalPropertiesTable); } void handleEditAction() throws OException { Table dataTable = UserDataWorksheet.getData(); String callbackName = dataTable.scriptDataGetCallbackName(); Table newPropertiesTable = UserDataWorksheet.initProperties(); Table newGlobalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table newDataTable = Table.tableNew("Child Data"); UserDataWorksheet.setPanelSize(newGlobalPropertiesTable, 600, 300); UserDataWorksheet.setDisableAddRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableDelRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableReload(newGlobalPropertiesTable); UserDataWorksheet.setStdGridLocation(newGlobalPropertiesTable, -2000, -2000); String positionStr = "x=" + 180 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140 + UDW_HORIZONTAL_RESIZE.UDW_FIX_LEFT_ONLY.toString() + " " + UDW_VERTICAL_RESIZE.UDW_FIX_TOP_ONLY.toString(); newDataTable.scriptDataAddWidget("Show Data", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); Table toolsetList = Table.tableNew(); Ref.loadFromRef(toolsetList, SHM_USR_TABLES_ENUM.TOOLSETS_TABLE); newDataTable.scriptDataAddWidget("SelectToolsetLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=15, y=50, h=20, w=250", "label=Select Toolset:"); newDataTable.scriptDataAddWidget("toolsetCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=15, y=75, h=20, w=250", "", toolsetList); Table partyList = Table.tableNew(); Ref.loadFromRef(partyList, SHM_USR_TABLES_ENUM.PARTY_TABLE); newDataTable.scriptDataAddWidget("SelectPartyLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=300, y=50, h=20, w=250", "label=Select Party:"); newDataTable.scriptDataAddWidget("partyCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=300, y=75, h=20, w=250", "", partyList); Table returnDataTable; switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("opt1_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithDefinition("xUDWChild", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 1"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else if (callbackName.equals("opt2_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithScript("xChildUDW", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 2"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else { Ask.ok("Unknown button pressed"); } break; } } void handleSaveAction() throws OException { } }

### `setRefreshDataTable`

```java
public static int setRefreshDataTable( Table refresh_data_table) throws OException
```

This function should be called by the Edit Script of a User Data Worksheet Definition when the data table changes and the grid displaying the data needs to be updated. It can only be called by the User Data Worksheet's Edit Script. The table argument will be used to replace the table currently displayed on the User Data Worksheet screen, which forces the grid to rebuild and reloads the configuration. The table should only be specified when the schema of the data changes, otherwise null should be passed as the argument instead. Usage: - UserDataWorksheet.setRefreshDataTable(null); Will cause the data (rows) in the grid to be refreshed but assumes that the schema (columns) have not been changed. This rebuilds the row maps (sorts, filters) and causes the grid to repaint. This is the correct usage of the function when only data in the table changes. - UserDataWorksheet.setRefreshDataTable(dataTable); Will cause the entire grid to be rebuilt. Columns and rows are all rebuilt and configuration is reloaded. This is the correct usage of the function when the schema of the table changes. PREREQUISITES: Prerequisites: A User Data Worksheet Definition must already be running, and this function can only be called by that Definition's Edit Script. GUI: This function is associated with the User Data Worksheet application. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- refresh_data_table - Table of data.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; import com.olf.openjvs.enums.SCRIPT_PANEL_WIDGET_TYPE_ENUM; public class xReadonlyCols implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION udwAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(udwAction) { case UDW_INIT_ACTION: handleInitState(); break; case UDW_EDIT_ACTION: handleEditState(); break; case UDW_SAVE_ACTION: break; } } private void handleInitState() throws OException { Table data, properties, global; data = Table.tableNew("Data Table"); properties = UserDataWorksheet.initProperties(); global = UserDataWorksheet.initGlobalProperties(); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(data, sqlQuery); data.defaultFormat(); String positionStr = "x=" + 680 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140; data.scriptDataAddWidget("Custom Button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); UserDataWorksheet.setAllTables(data, properties, global); } private void handleEditState() throws OException { Table data = UserDataWorksheet.getData(); String callbackName = data.scriptDataGetCallbackName(); Table properties = UserDataWorksheet.getProperties(); switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("Custom Button")) { Ask.ok("Set column read only"); UserDataWorksheet.setColReadOnly("last_name", data, properties); //set up custom menu Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table testMenu = UserDataWorksheet.initCustomMenu("TEST"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test2"); UserDataWorksheet.addSeparatorToMenu(testMenu); Table submenu = UserDataWorksheet.initCustomMenu("submenu"); UserDataWorksheet.addItemToMenu(submenu, 3, "Test"); UserDataWorksheet.addSubMenuToMenu(testMenu, "submenu", submenu); UserDataWorksheet.addMenuToMenuBar(menuBar, "TEST", testMenu); UserDataWorksheet.setRefreshDataTable(data, menuBar, properties); } break; case UDW_CUSTOM_MENU_EVENT: int menu_item_id = UserDataWorksheet.getSelectedMenuItemId(); String name = UserDataWorksheet.getSelectedMenuItemLabel(); if("Test".equals(name)) { Ask.ok("Test"); } if("Test2".equals(name)) { Ask.ok("Test2"); } break; } } }

### `setRefreshDataTable`

```java
public static int setRefreshDataTable( Table refresh_data_table, Table custom_menu_table) throws OException
```

This function should be called by the Edit Script of a User Data Worksheet Definition when the data table changes and the grid displaying the data needs to be updated. It can only be called by the User Data Worksheet's Edit Script. The table argument will be used to replace the table currently displayed on the User Data Worksheet screen, which forces the grid to rebuild and reloads the configuration. The table should only be specified when the schema of the data changes, otherwise null should be passed as the argument instead. Optionally, custom menu can be updated as well. Usage: - UserDataWorksheet.setRefreshDataTable(null); Will cause the data (rows) in the grid to be refreshed but assumes that the schema (columns) have not been changed. This rebuilds the row maps (sorts, filters) and causes the grid to repaint. This is the correct usage of the function when only data in the table changes. - UserDataWorksheet.setRefreshDataTable(dataTable); Will cause the entire grid to be rebuilt. Columns and rows are all rebuilt and configuration is reloaded. This is the correct usage of the function when the schema of the table changes. PREREQUISITES: Prerequisites: A User Data Worksheet Definition must already be running, and this function can only be called by that Definition's Edit Script. GUI: This function is associated with the User Data Worksheet application. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- refresh_data_table - Table of data.
- custom_menu_table - Table for custom menu.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; import com.olf.openjvs.enums.SCRIPT_PANEL_WIDGET_TYPE_ENUM; public class xReadonlyCols implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION udwAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(udwAction) { case UDW_INIT_ACTION: handleInitState(); break; case UDW_EDIT_ACTION: handleEditState(); break; case UDW_SAVE_ACTION: break; } } private void handleInitState() throws OException { Table data, properties, global; data = Table.tableNew("Data Table"); properties = UserDataWorksheet.initProperties(); global = UserDataWorksheet.initGlobalProperties(); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(data, sqlQuery); data.defaultFormat(); String positionStr = "x=" + 680 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140; data.scriptDataAddWidget("Custom Button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); UserDataWorksheet.setAllTables(data, properties, global); } private void handleEditState() throws OException { Table data = UserDataWorksheet.getData(); String callbackName = data.scriptDataGetCallbackName(); Table properties = UserDataWorksheet.getProperties(); switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("Custom Button")) { Ask.ok("Set column read only"); UserDataWorksheet.setColReadOnly("last_name", data, properties); //set up custom menu Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table testMenu = UserDataWorksheet.initCustomMenu("TEST"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test2"); UserDataWorksheet.addSeparatorToMenu(testMenu); Table submenu = UserDataWorksheet.initCustomMenu("submenu"); UserDataWorksheet.addItemToMenu(submenu, 3, "Test"); UserDataWorksheet.addSubMenuToMenu(testMenu, "submenu", submenu); UserDataWorksheet.addMenuToMenuBar(menuBar, "TEST", testMenu); UserDataWorksheet.setRefreshDataTable(data, menuBar, properties); } break; case UDW_CUSTOM_MENU_EVENT: int menu_item_id = UserDataWorksheet.getSelectedMenuItemId(); String name = UserDataWorksheet.getSelectedMenuItemLabel(); if("Test".equals(name)) { Ask.ok("Test"); } if("Test2".equals(name)) { Ask.ok("Test2"); } break; } } }

### `setRefreshDataTable`

```java
public static int setRefreshDataTable( Table refresh_data_table, Table custom_menu_table, Table refresh_properties_table) throws OException
```

This function should be called by the Edit Script of a User Data Worksheet Definition when the data table changes and the grid displaying the data needs to be updated. It can only be called by the User Data Worksheet's Edit Script. The table argument will be used to replace the table currently displayed on the User Data Worksheet screen, which forces the grid to rebuild and reloads the configuration. The table should only be specified when the schema of the data changes, otherwise null should be passed as the argument instead. Optionally, custom menu and additional properties about the data can be updated as well. Usage: - UserDataWorksheet.setRefreshDataTable(null); Will cause the data (rows) in the grid to be refreshed but assumes that the schema (columns) have not been changed. This rebuilds the row maps (sorts, filters) and causes the grid to repaint. This is the correct usage of the function when only data in the table changes. - UserDataWorksheet.setRefreshDataTable(dataTable); Will cause the entire grid to be rebuilt. Columns and rows are all rebuilt and configuration is reloaded. This is the correct usage of the function when the schema of the table changes. PREREQUISITES: Prerequisites: A User Data Worksheet Definition must already be running, and this function can only be called by that Definition's Edit Script. GUI: This function is associated with the User Data Worksheet application. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- refresh_data_table - Table of data.
- custom_menu_table - Table for custom menu.
- refresh_properties_table - Table of properties about the data.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** USER_DATA_WORKSHEET_SetRefreshDataTable

**Example:** package com.customer.openjvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; import com.olf.openjvs.enums.SCRIPT_PANEL_WIDGET_TYPE_ENUM; public class xReadonlyCols implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION udwAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(udwAction) { case UDW_INIT_ACTION: handleInitState(); break; case UDW_EDIT_ACTION: handleEditState(); break; case UDW_SAVE_ACTION: break; } } private void handleInitState() throws OException { Table data, properties, global; data = Table.tableNew("Data Table"); properties = UserDataWorksheet.initProperties(); global = UserDataWorksheet.initGlobalProperties(); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(data, sqlQuery); data.defaultFormat(); String positionStr = "x=" + 680 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140; data.scriptDataAddWidget("Custom Button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); UserDataWorksheet.setAllTables(data, properties, global); } private void handleEditState() throws OException { Table data = UserDataWorksheet.getData(); String callbackName = data.scriptDataGetCallbackName(); Table properties = UserDataWorksheet.getProperties(); switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("Custom Button")) { Ask.ok("Set column read only"); UserDataWorksheet.setColReadOnly("last_name", data, properties); //set up custom menu Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table testMenu = UserDataWorksheet.initCustomMenu("TEST"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test2"); UserDataWorksheet.addSeparatorToMenu(testMenu); Table submenu = UserDataWorksheet.initCustomMenu("submenu"); UserDataWorksheet.addItemToMenu(submenu, 3, "Test"); UserDataWorksheet.addSubMenuToMenu(testMenu, "submenu", submenu); UserDataWorksheet.addMenuToMenuBar(menuBar, "TEST", testMenu); UserDataWorksheet.setRefreshDataTable(data, menuBar, properties); } break; case UDW_CUSTOM_MENU_EVENT: int menu_item_id = UserDataWorksheet.getSelectedMenuItemId(); String name = UserDataWorksheet.getSelectedMenuItemLabel(); if("Test".equals(name)) { Ask.ok("Test"); } if("Test2".equals(name)) { Ask.ok("Test2"); } break; } } }

### `getRemoteJobStatus`

```java
public static int getRemoteJobStatus() throws OException
```

Retrieves the status of the last run remote job. The status is meaningful only when called from within the UDW_JOB_FAIL_EVENT or UDW_POST_JOB_IN_PROCESS_EVENT of an edit script execution callback to acquire the status of a remote job that failed or succeeded, respectively. PREREQUISITES: Remote job status returned by this method is only meaningful when retrieved once a UDW_JOB_FAIL_EVENT or a UDW_POST_JOB_IN_PROCESS_EVENT fires in the edit callback of a User Data Worksheet script. MINIMUM_SYSTEM_VERSION: V102 SPECIFIC_CONTEXT: Remote job status returned by this method is only meaningful when retrieved once a UDW_JOB_FAIL_EVENT or a UDW_POST_JOB_IN_PROCESS_EVENT fires in the edit callback of a User Data Worksheet script.

**Returns:** The method returns a TASK_JOB_STATUS enumeration if a remote job was run, or -1 on failure or if a remote job has not been run yet.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetRemoteJobStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UdwRemoteJobTest implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: OConsole.oprint("UDWRemoteJobTest - Init Start"); Table tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); int row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, "12345"); UserDataWorksheet.runRemoteJob("testScript", tmpTable, "UdwTestJob"); OConsole.oprint("UdwRemoteJobTest - Init End"); break; case UDW_EDIT_ACTION: OConsole.oprint("UdwRemoteJobTest - Edit Start"); int jobStatus; String statusString; switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_POST_JOB_IN_PROCESS_EVENT: jobStatus = UserDataWorksheet.getRemoteJobStatus(); statusString = GetJobStatusString(jobStatus); OConsole.oprint("UdwRemoteJobTest - Job finished successfully! (" + statusString + ")\n"); break; case UDW_JOB_FAIL_EVENT: jobStatus = UserDataWorksheet.getRemoteJobStatus(); statusString = GetJobStatusString(jobStatus); OConsole.oprint("\n UdwRemoteJobTest - Job failed (" + statusString + ") \n"); break; } OConsole.oprint("UdwRemoteJobTest - Edit End"); break; } } private String GetJobStatusString(int jobStatus) { String statusString = ""; if (jobStatus == -1) { statusString = "-1"; } else { switch (TASK_JOB_STATUS.fromInt(jobStatus)) { case JOB_PARAM_COMPILE_ERR: case JOB_DISP_COMPILE_ERR: case JOB_SCRENG_COMPILE_ERR: statusString = "Compilation error"; break; case JOB_FAILED: statusString = "Job failed"; break; case JOB_ABORTED: statusString = "Job aborted by user"; break; case JOB_ORPHAN: statusString = "Job completed but parent has died"; break; case JOB_CRASHED_FAIL: statusString = "Screng crashed; not re-submitting"; break; case JOB_XMIT_FAIL: statusString = "Transmission Failure"; break; case JOB_SUCCEEDED: statusString = "Job succeeded"; break; } } return statusString; } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int key_exists; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a key column key_exists = UserDataWorksheet.getColKey("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int read_only; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a read only column read_only = UserDataWorksheet.getColReadOnly("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table; int read_only; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); //Assuming that "id" is a column in the data_table, //check to see if it is a read only column read_only = UserDataWorksheet.getColParseBlankAsEmptyDate("id", properties_table); //Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table, argt; argt = context.getArgumentsTable(); if (0 == argt.getNumRows()){ Util.exitSucceed(); } // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); // Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String user_data_worksheet_definition_name = ""; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len (user_data_worksheet_definition_name) == 0){ OConsole.oprint ("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } Util.exitSucceed (); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This script will only work for a User Data Worksheet Definition // created by the User Data Worksheet Definition Wizard. String user_data_worksheet_definition_name, user_table_name; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint ("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ Util.exitFail(); } Util.exitSucceed (); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This retrieval script is only to be called for User Data Worksheet Definitions, // created by the User Data Worksheet Wizard. int retval; String user_data_worksheet_definition_name, user_table_name; Table data_table, properties_table; // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } // Load the data_table from the data base data_table = Table.tableNew(user_table_name); retval = DBUserTable.load(data_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n" + DBUserTable.dbRetrieveErrorInfo(retval,"DBUserTable.load() failed")); data_table.destroy(); Util.exitFail(); } // In order to save our user table by the corresponding STD_SampleDataWorksheetSave script, // a Properties Table must be created. This properties table must specify at least one column // of the User table, user_table_name, to be a key column. // Create the properties table - structure only. properties_table = UserDataWorksheet.initProperties(); // Since this User Data Worksheet Definition was created using a Wizard, then the read only // columns and key columns have essentially been set in the Wizard and we merely need // to retrieve the information. // Fill in the properties_table, with the columns which are designated as key columns, // and with the columns designated as read only columns. UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, properties_table); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. retval = UserDataWorksheet.setDataAndProperties(data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed (); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { // This retrieval script is only to be called for User Data Worksheet Definitions, // created by the User Data Worksheet Wizard. Table input_argt; input_argt = UserDataWorksheet.getAuxiliaryData(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int callback_action = UserDataWorksheet.getCallbackAction(); if (callback_action == ENUM_UDW_ACTION.UDW_INIT_ACTION.toInt()){ // Retrieve data, set local and global properties. } else if (callback_action == ENUM_UDW_ACTION.UDW_EDIT_ACTION.toInt()){ // Create picklists, change values, add new rows. } else if (callback_action == ENUM_UDW_ACTION.UDW_SAVE_ACTION.toInt()){ // save the data to the database. } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table; int col = 0; int col_num = 0; int row = 0; int tran_num = 0; data_table = Table.tableNew(); data_table = UserDataWorksheet.getData(); col = UserDataWorksheet.getCallbackCol(); row = UserDataWorksheet.getCallbackRow(); col_num = data_table.getColNum("tran_num"); if (col == col_num){ tran_num = data_table.getInt(col, row); // Launch the Trade Input Screen associated with this transaction number. UserDataWorksheet.viewTransaction(data_table, tran_num); } data_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int callback_event = UserDataWorksheet.getCallbackEvent(); if (callback_event == ENUM_UDW_EVENT.UDW_ADD_ROW_EVENT.toInt()){ // Add a row to the data table. } else if (callback_event == ENUM_UDW_EVENT.UDW_VALUE_CHANGED_EVENT.toInt()){ // Change the current value in a given column and row. } else if (callback_event == ENUM_UDW_EVENT.UDW_DISPLAY_PICKLIST_EVENT.toInt()){ // Return a table of picklists values for a given column and row. } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table infoTable; // Get the info table from argt infoTable = UserDataWorksheet.getInfoTable(); //Perform additional functionality infoTable.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int layoutInstanceId; // Get the layoutInstanceId from argt layoutInstanceId = UserDataWorksheet.getLayoutInstanceId(); //Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to save. UserDataWorksheet.setDisableSave(tblGlobalProperties) ; // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int retval; Table data_table, properties_table; // Load the data_table from the data base data_table = Table.tableNew("USER_MyUserTable"); DBUserTable.load(data_table); // Construct the properties table. properties_table = UserDataWorksheet.initProperties(); UserDataWorksheet.setColKey("id", data_table, properties_table); UserDataWorksheet.setColReadOnly("version", data_table, properties_table); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. retval = UserDataWorksheet.setDataAndProperties(data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed (); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int retval; Table data_table, properties_table; // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); // Perform additional functionality retval = UserDataWorksheet.removeStateColumns(data_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to remove state columns."); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, key_col; Table data_table, properties_table, argt; String key_column_name; argt = context.getArgumentsTable(); if (argt.getNumRows() == 0){ Util.exitSucceed(); } // Get the data and the properties table from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); if (properties_table == Util.NULL_TABLE || Table.isTableValid(properties_table) == 0){ OConsole.oprint("\nFailed to save, due to missing Properties Table."); Util.exitFail(); } retval = UserDataWorksheet.saveUserTable (data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nFailed to save the data table."); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // The following function will free up rectangle having a height of 40 pixels, and a // width equal to the width of the panel. This rectangle will be located between the // row of standard buttons and the displayed data. UserDataWorksheet.setAreaForExtraButtons(tblGlobalProperties, 40); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblInfoTable; tblInfoTable = Table.tableNew("user_my_table"); DBUserTable.load(tblInfoTable); UserDataWorksheet.setInfoTable(tblInfoTable); //Perform additional functionality tblInfoTable.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); // Display strings instead of integers in the "instruments" column. UserDataWorksheet.setColFormattedString("instruments", tblData, tblProperties, SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE.toInt()); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); UserDataWorksheet.setColKey("id", tblData, tblProperties); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties; int retval; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the properties table - structure only. tblProperties = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("id", tblData, tblProperties); // The following function sets the Data Table and the Properties Table into returnt // NOTE: This must be the last call that the script makes prior to exiting. UserDataWorksheet.setDataAndProperties(tblData, tblProperties); retval = UserDataWorksheet.setDataAndProperties (data_table, properties_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); String user_table_name = "user_am_bank_statement"; Table data_table = new Table(user_table_name); DBUserTable.load(data_table); Table properties_table = UserDataWorksheetBase.initProperties(); UserDataWorksheetBase.setColKey ("bank_id", data_table, properties_table); UserDataWorksheetBase.setParseBlankAsEmptyDate("bank_date", properties_table, data_table); UserDataWorksheetBase.setDataAndProperties(data_table, properties_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to add rows. UserDataWorksheet.setDisableAddRow(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to delete rows. UserDataWorksheet.setDisableDelRow(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to reload. UserDataWorksheet.setDisableReload(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Disable the ability to save. UserDataWorksheet.setDisableSave(tblGlobalProperties); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table, picklist_values; int col, row; String col_name; picklist_values = Table.tableNew(); data_table = UserDataWorksheet.getData(); col = data_table.scriptDataGetCallbackCol(); row = data_table.scriptDataGetCallbackRow(); col_name = data_table.getColName(col) ; // Only provide a table of picklist values for this column if (Str.equal(col_name, "color_string") != 0){ // Build the table of picklist values you wish to return. // picklist_values = build_color_menu(); // In the User Data Worksheet framework we MUST call the following // function, which makes a copy of the picklist_values table. This is // because the core User Data Worksheet code uses a specific access function // to obtain the picklist_values table from the returnt table. UserDataWorksheet.setPicklistValues(picklist_values); picklist_values.destroy() ; } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table; int row; data_table = UserDataWorksheet.getData(); row = data_table.addRow(); UserDataWorksheet.setRowInserted(data_table, row); // Insert data into this new row of the data_table. } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table;; int col, row; data_table = UserDataWorksheet.getData(); col = data_table.scriptDataGetCallbackCol(); row = data_table.scriptDataGetCallbackRow(); // Change the data in the col and row of the data_table. UserDataWorksheet.setRowUpdated(data_table, row); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblData, tblProperties, tblGlobalProperties; tblData = Table.tableNew("user_my_table"); DBUserTable.load(tblData); // Init the global properties table and properties table - structure only. tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); tblProperties = UserDataWorksheet.initProperties(); // Set window title. UserDataWorksheet.setWindowTitle(tblGlobalProperties, "User Table - user_my_table"); // This must be the last function called. UserDataWorksheet.setAllTables(tblData, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" +s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if (Str.equal(name, "tran_pbut") != 0){ GenericAction.addClassID("GenericActionClass_Test", 3); s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); argTableForAction = GenericAction.createActionArgt(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); GenericAction.addMethod(argTableForAction, GENERIC_ACTION_CLASS.GenericActionClass_TRAN, "Refresh", tmpTable); UserDataWorksheet.runGenericAction(data_table, argTableForAction); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; } break; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnDoubleClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_DBLCLICK_EVENT: edit_handle_UDW_DBLCLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_DBLCLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnValueChanged("name", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_DBLCLICK_EVENT: edit_handle_UDW_DBLCLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_DBLCLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, job_name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" + s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0){ s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); //The name we assigned to the remote job is "Job1". The script to be run out-of-process is DBretrievalscript. //tmpTable is passed on as argt to the remote job. UserDataWorksheet.runRemoteJob("DBretrievalscript", tmpTable, "job1"); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; case UDW_POST_JOB_IN_PROCESS_EVENT: //The input_table is what is returned by the script after it finishes executing on screng. input_table = UserDataWorksheet.getAuxiliaryData(); //job_name is the name of the remote_job which just finished. job_name = UserDataWorksheet.getRemoteJobName(); break; } break; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table widget_table, globalProperties, argTableForAction, tmpTable, input_table, propertiesTable, data_table; int callback_type, callback_event, row; String s = "", name, job_name, user_data_worksheet_definition_name, user_table_name; ENUM_UDW_ACTION action; ENUM_UDW_EVENT event; callback_type = UserDataWorksheet.getCallbackAction(); action = ENUM_UDW_ACTION.fromInt(callback_type); switch (action) { case UDW_INIT_ACTION: widget_table = Table.tableNew(); widget_table.scriptDataAddWidget("tran_label", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=22, y=50, h=15, w=80", "label=Tran Number:"); widget_table.scriptDataAddWidget("tran_ted", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_TED_WIDGET.toInt(), "x=105, y=50, h=15, w=80", "label=" + s); widget_table.scriptDataAddWidget("tran_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=212, y=50, h=15, w=120", "label=Send Tran Number"); globalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setAreaForExtraButtons(globalProperties, 30); propertiesTable = UserDataWorksheet.initProperties(); // Get the user_data_worksheet_definition_name from the argt table. user_data_worksheet_definition_name = UserDataWorksheet.getDefinitionName(); if (Str.len(user_data_worksheet_definition_name) == 0){ OConsole.oprint("\n The argt table does not contain the name of a User Data Worksheet Definition"); Util.exitFail(); } // Get the user_table_name from the table created by the Wizard. user_table_name = UserDataWorksheet.getUserTableName(user_data_worksheet_definition_name); if (Str.len(user_table_name) == 0){ OConsole.oprint("\n This User Data Worksheet Definition was not created by the Wizard."); Util.exitFail(); } UserDataWorksheet.fillProperties(user_data_worksheet_definition_name, user_table_name, propertiesTable); UserDataWorksheet.setAllTables(widget_table, propertiesTable, globalProperties); break; case UDW_EDIT_ACTION: callback_event = UserDataWorksheet.getCallbackEvent(); event = ENUM_UDW_EVENT.fromInt(callback_event); switch (event) { case UDW_CUSTOM_BUTTON_EVENT: data_table = UserDataWorksheet.getData(); name = data_table.scriptDataGetCallbackName(); if(Str.equal(name, "tran_pbut") != 0){ s = data_table.scriptDataGetWidgetString("tran_ted"); tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, s); //The script to be run out-of-process is DBretrievalscript. //tmpTable is passed on as argt to the remote job. UserDataWorksheet.runRemoteJob("DBretrievalscript", tmpTable); tmpTable.destroy(); } break; case UDW_GENERIC_EVENT: input_table = UserDataWorksheet.getAuxiliaryData(); data_table = UserDataWorksheet.getData(); s = input_table.getString("Tran ID", 1); data_table.scriptDataSetWidgetString("tran_ted", s); break; case UDW_POST_JOB_IN_PROCESS_EVENT: //The input_table is what is returned by the script after it finishes executing on screng. input_table = UserDataWorksheet.getAuxiliaryData(); //job_name is the name of the remote_job which just finished. job_name = UserDataWorksheet.getRemoteJobName(); break; } break; } } }
```

```java
// Java Code Example import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PopulateData implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tTransactionList = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; Table tblHighlights = Util.NULL_TABLE; Table rows_table = Util.NULL_TABLE; int callback_type, callback_event; String sName; OConsole.oprint("+PopulateData " + ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()).name() + "\n"); callback_type = UserDataWorksheet.getCallbackAction(); switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: tTransactionList = Table.tableNew("Transactions Table"); tblGlobalProperties = UserDataWorksheet.initGlobalProperties (); DBaseTable.execISql(tTransactionList,"select * from ab_tran where tran_status = 3"); UserDataWorksheet.setAllTables(tTransactionList, tblProperties, tblGlobalProperties); tTransactionList.destroy(); tTransactionList = Util.NULL_TABLE; break; //case ENUM_UDW_ACTION.UDW_EDIT_ACTION.toInt(): case UDW_EDIT_ACTION: rows_table = Table.tableNew("Selected Rows Table"); callback_event = UserDataWorksheet.getCallbackEvent(); OConsole.oprint("+" + ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()).name() + "\n"); switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: tblHighlights = UserDataWorksheet.getSelectedRows(rows_table); tblHighlights.viewTable(); break; case UDW_COMBO_BOX_EVENT: break; case UDW_RV_MESSAGE_EVENT: break; default: break; } default: break; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CLICK_EVENT: edit_handle_UDW_CLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_CLICK_EVENT() throws OException { Table dataTable = UserDataWorksheet.getData(); int row = UserDataWorksheet.getCallbackRow(); dataTable.setInt("use", row, 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: edit(); break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("Testing Standard Col Callback"); data_table.addCol("use", COL_TYPE_ENUM.COL_INT); data_table.addCol("id", COL_TYPE_ENUM.COL_INT); data_table.addCol("name", COL_TYPE_ENUM.COL_STRING); data_table.addCol("color", COL_TYPE_ENUM.COL_CELL); data_table.addRow(); data_table.setInt("id", 1, 10); data_table.setString("name", 1, "ABC"); data_table.addRow(); data_table.setInt("id", 2, 20); data_table.setString("name", 2, "XYZ"); data_table.setColFormatAsBool("use"); Table propertiesTable = init_getPropertiesTable(data_table); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } private Table init_getPropertiesTable(Table dataTable) throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setColReadOnly("use", dataTable, propertiesTable); UserDataWorksheet.setColInvokeOnClick("use", dataTable, propertiesTable); return propertiesTable; } private void edit() throws OException { switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CLICK_EVENT: edit_handle_UDW_CLICK_EVENT(); break; default: break; } } private void edit_handle_UDW_CLICK_EVENT() throws OException { Table table = Table.tableNew("New Data Table"); table.addCol( "col1", COL_TYPE_ENUM.COL_CELL ); table.addCol( "col2", COL_TYPE_ENUM.COL_CELL ); table.setColTitle( 1, "Data"); table.setColTitle( 2, "Manipulated Data"); table.addNumRows(8); //Fill in the first column of the table for the panel table.setCellInt( 1, 1, 12345, "fg=green,bg=black, symbol=person"); table.setCellDouble( 1, 4, 1000000, "fg=blue,just=center"); table.setCellString( 1, 6, "Hello World!"); //Will replace the existing UDW by calling the UDW_INIT_ACTION of the script "Add Row Event Script" UserDataWorksheet.loadNewInstance( "Add Row Event Script", table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: init(); break; case UDW_EDIT_ACTION: break; case UDW_SAVE_ACTION: break; default: break; } } private void init() throws OException { Table data_table = Table.tableNew("New Table"); UserDataWorksheet.getNewData(data_table); Table propertiesTable = UserDataWorksheet.initProperties(); UserDataWorksheet.setDataAndProperties(data_table, propertiesTable); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }
```

```java
public class TestJVSScript implements IScript{ public void execute(IContainerContext context) throws OException{ OConsole.oprint("JVS Test Script for UDW"); String sqlStr; Table initTable; Table tblProperties = Util.NULL_TABLE; Table tblGlobalProperties = Util.NULL_TABLE; int defaultSaveButtonX = UserDataWorksheet.getStdButtonDefaultLocationX(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonY = UserDataWorksheet.getStdButtonDefaultLocationY(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonWidth = UserDataWorksheet.getStdButtonDefaultSizeWidth(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); int defaultSaveButtonHeight = UserDataWorksheet.getStdButtonDefaultSizeHeight(UDW_STD_BUTTONS.UDW_SAVE_BUTTON); tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonX, defaultSaveButtonY); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_SAVE_BUTTON, defaultSaveButtonWidth, defaultSaveButtonHeight); UserDataWorksheet.setDataAndProperties(initTable, tblProperties); UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 300); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UDW_GUI_Objects implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tblGlobalProperties = Util.NULL_TABLE; Table tblProperties = Util.NULL_TABLE; tblGlobalProperties = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setStdGridLocation(tblGlobalProperties, 80, 80); UserDataWorksheet.setStdGridSize(tblGlobalProperties, 300, 500); UserDataWorksheet.setStdButtonLocation(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON,25, 500); UserDataWorksheet.setStdButtonSize(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, 240, 30); UserDataWorksheet.setStdButtonLabel(tblGlobalProperties, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, "&Refresh"); UserDataWorksheet.setAllTables(t, tblProperties, tblGlobalProperties); } }
```

```java
public class TestJVSScript implements IScript{ final int VIEW_TABLE = 1; final int VIEW_CRYSTAL = 2; public void execute(IContainerContext context) throws OException{ Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table subMenu1 = UserDataWorksheet.initCustomMenu("File"); Table subMenu2 = UserDataWorksheet.initCustomMenu("Custom"); UserDataWorksheet.addSeparatorToMenu(subMenu1); UserDataWorksheet.addItemToMenu(subMenu1, VIEW_CRYSTAL, "View Crystal"); UserDataWorksheet.addItemToMenu(subMenu2, VIEW_TABLE, "View Table"); UserDataWorksheet.addSubMenuToMenu(subMenu1, "More Options", subMenu2); UserDataWorksheet.addMenuToMenuBar(menuBar, "File", subMenu1); UserDataWorksheet.addMenuToMenuBar(menuBar, "&Custom", subMenu1); switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... UserDataWorksheet.setAllTables(initTable, tblProperties, tblGlobalProperties, menuBar);
```

```java
package com.customer.udw; import com.olf.openjvs.Ask; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.UserDataWorksheet; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; public class UDW_MenuBar implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION callbackAction; ENUM_UDW_EVENT callbackEvent; Table globalProperties, properties; callbackAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(callbackAction) { case UDW_INIT_ACTION: Table menuBar, udwMenu, initTable, udwSubMenu; // Create a menu bar menuBar = UserDataWorksheet.initCustomMenuBar(); // add the main menu with three items and two separators udwMenu = UserDataWorksheet.initCustomMenu("My Menu"); UserDataWorksheet.addItemToMenu(udwMenu, 1, "Menu item &1"); UserDataWorksheet.addItemToMenu(udwMenu, 2, "Menu item &2"); UserDataWorksheet.addSeparatorToMenu(udwMenu); UserDataWorksheet.addItemToMenu(udwMenu, 3, "Menu item &3"); UserDataWorksheet.addSeparatorToMenu(udwMenu); // create a sub-menu with two items udwSubMenu = UserDataWorksheet.initCustomMenu("My Sub-Menu"); UserDataWorksheet.addItemToMenu(udwSubMenu, 1, "Sub-Menu item 1"); UserDataWorksheet.addItemToMenu(udwSubMenu, 2, "Sub-Menu item 2"); UserDataWorksheet.addSubMenuToMenu(udwMenu, "Sub-Menu", udwSubMenu); // add the menu to the menu bar UserDataWorksheet.addMenuToMenuBar(menuBar, "C&ustom", udwMenu); globalProperties = UserDataWorksheet.initGlobalProperties(); properties = UserDataWorksheet.initProperties(); initTable = Table.tableNew(); UserDataWorksheet.setAllTables(initTable, properties, globalProperties, menuBar); break; case UDW_EDIT_ACTION: callbackEvent = ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent()); switch(callbackEvent) { case UDW_CUSTOM_MENU_EVENT: int idChosen; String menuChosen; menuChosen = UserDataWorksheet.getSelectedMenuItemLabel(); if (menuChosen.equalsIgnoreCase("Menu item &1")) { Ask.ok("Code for Menu item 1"); } else if (menuChosen.equalsIgnoreCase("Menu item &2")) { Ask.ok("Code for Menu item 2"); } else if (menuChosen.equalsIgnoreCase("Menu item &3")) { Ask.ok("Code for Menu item 3"); } else { idChosen = UserDataWorksheet.getSelectedMenuItemId(); Ask.ok("Menu item name chosen: '" + menuChosen + "' Menu item id chosen: " + Integer.toString(idChosen)); } break; default: break; } break; default: break; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class WidgetResizeFlag implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... global_properties_table = UserDataWorksheet.initGlobalProperties(); ... UserDataWorksheet.setStdButtonResizeFlags(global_properties_table, UDW_STD_BUTTONS.UDW_RELOAD_BUTTON, UDW_HORIZONTAL_RESIZE.UDW_FIX_RIGHT_AND_WIDTH, UDW_VERTICAL_RESIZE.UDW_FIX_BOTTOM_AND_HEIGHT); UserDataWorksheet.setAllTables(data_table, properties_table, global_properties_table);
```

```java
package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, gridY-40); UserDataWorksheet.setStdGridSize(global_properties_table, gridWidth, gridHeight);
```

```java
package com.custom; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: ... int panelWidth = UserDataWorksheet.getPanelSizeWidth(); int panelHeight = UserDataWorksheet.getPanelSizeHeight(); int gridX = UserDataWorksheet.getStdGridDefaultLocationX(); int gridY = UserDataWorksheet.getStdGridDefaultLocationY(); int gridWidth = UserDataWorksheet.getStdGridDefaultSizeWidth(); int gridHeight = UserDataWorksheet.getStdGridDefaultSizeHeight(); int newGridWidth = panelWidth - 40; //set grid width to be 40 less than panel width int newGridHeight = panelHeight - 110; //set grid height to be 110 less than panel height UserDataWorksheet.setStdGridLocation(global_properties_table, gridX, newGridY); UserDataWorksheet.setStdGridSize(global_properties_table, newGridWidth, newGridHeight);
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: global_properties_table = UserDataWorksheet.initGlobalProperties(); UserDataWorksheet.setPanelMinSizeForScrollbar(global_properties_table, 0, 0);
```

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException{ switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())){ case UDW_INIT_ACTION: Table global_properties_table = UserDataWorksheet.initGlobalProperties(); Table properties_table = UserDataWorksheet.initProperties(); Table data_table = Table.tableNew("Data Table"); UserDataWorksheet.setPanelSize(global_properties_table, 200, 200); UserDataWorksheet.setAllTables(data_table, properties_table, global_properties_table); break;
```

```java
package com.customer.openjvs; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: handleInitAction(); break; case UDW_EDIT_ACTION: handleEditAction(); break; case UDW_SAVE_ACTION: handleSaveAction(); break; } } void handleInitAction() throws OException { Table propertiesTable = UserDataWorksheet.initProperties(); Table globalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table dataTable = Table.tableNew("Data Table"); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(dataTable, sqlQuery); dataTable.defaultFormat(); dataTable.scriptDataAddWidget("opt1_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=15, h=22, w=140", "label=Option 1"); dataTable.scriptDataAddWidget("opt2_pbut", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), "x=665, y=45, h=22, w=140", "label=Option 2"); UserDataWorksheet.setStdGridLocation(globalPropertiesTable, 10, 80); UserDataWorksheet.setAllTables(dataTable, propertiesTable, globalPropertiesTable); } void handleEditAction() throws OException { Table dataTable = UserDataWorksheet.getData(); String callbackName = dataTable.scriptDataGetCallbackName(); Table newPropertiesTable = UserDataWorksheet.initProperties(); Table newGlobalPropertiesTable = UserDataWorksheet.initGlobalProperties(); Table newDataTable = Table.tableNew("Child Data"); UserDataWorksheet.setPanelSize(newGlobalPropertiesTable, 600, 300); UserDataWorksheet.setDisableAddRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableDelRow(newGlobalPropertiesTable); UserDataWorksheet.setDisableReload(newGlobalPropertiesTable); UserDataWorksheet.setStdGridLocation(newGlobalPropertiesTable, -2000, -2000); String positionStr = "x=" + 180 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140 + UDW_HORIZONTAL_RESIZE.UDW_FIX_LEFT_ONLY.toString() + " " + UDW_VERTICAL_RESIZE.UDW_FIX_TOP_ONLY.toString(); newDataTable.scriptDataAddWidget("Show Data", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); Table toolsetList = Table.tableNew(); Ref.loadFromRef(toolsetList, SHM_USR_TABLES_ENUM.TOOLSETS_TABLE); newDataTable.scriptDataAddWidget("SelectToolsetLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=15, y=50, h=20, w=250", "label=Select Toolset:"); newDataTable.scriptDataAddWidget("toolsetCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=15, y=75, h=20, w=250", "", toolsetList); Table partyList = Table.tableNew(); Ref.loadFromRef(partyList, SHM_USR_TABLES_ENUM.PARTY_TABLE); newDataTable.scriptDataAddWidget("SelectPartyLabel", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_LABEL_WIDGET.toInt(), "x=300, y=50, h=20, w=250", "label=Select Party:"); newDataTable.scriptDataAddWidget("partyCombo", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_COMBOBOX_WIDGET.toInt(), "x=300, y=75, h=20, w=250", "", partyList); Table returnDataTable; switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("opt1_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithDefinition("xUDWChild", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 1"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else if (callbackName.equals("opt2_pbut")) { returnDataTable = UserDataWorksheet.launchASKWithScript("xChildUDW", newDataTable, newPropertiesTable, newGlobalPropertiesTable, "Option 2"); if(returnDataTable != Util.NULL_TABLE) { String toolsetSelected = returnDataTable.scriptDataGetWidgetString("toolsetCombo"); String partySelected = returnDataTable.scriptDataGetWidgetString("partyCombo"); Ask.ok("combo_1="+toolsetSelected+",combo_2="+partySelected); } } else { Ask.ok("Unknown button pressed"); } break; } } void handleSaveAction() throws OException { } }
```

```java
package com.customer.openjvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.ENUM_UDW_ACTION; import com.olf.openjvs.enums.ENUM_UDW_EVENT; import com.olf.openjvs.enums.SCRIPT_PANEL_WIDGET_TYPE_ENUM; public class xReadonlyCols implements IScript { public void execute(IContainerContext context) throws OException { ENUM_UDW_ACTION udwAction = ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction()); switch(udwAction) { case UDW_INIT_ACTION: handleInitState(); break; case UDW_EDIT_ACTION: handleEditState(); break; case UDW_SAVE_ACTION: break; } } private void handleInitState() throws OException { Table data, properties, global; data = Table.tableNew("Data Table"); properties = UserDataWorksheet.initProperties(); global = UserDataWorksheet.initGlobalProperties(); String sqlQuery = "select emp_id, first_name, last_name, salary, start_date from USER_EMP_INFO"; DBaseTable.execISql(data, sqlQuery); data.defaultFormat(); String positionStr = "x=" + 680 + ", y=" + 15 + ", h=" + 22 + ", w=" + 140; data.scriptDataAddWidget("Custom Button", SCRIPT_PANEL_WIDGET_TYPE_ENUM.SCRIPT_PANEL_PUSHBUTTON_WIDGET.toInt(), positionStr, "label=Show Data"); UserDataWorksheet.setAllTables(data, properties, global); } private void handleEditState() throws OException { Table data = UserDataWorksheet.getData(); String callbackName = data.scriptDataGetCallbackName(); Table properties = UserDataWorksheet.getProperties(); switch(ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_CUSTOM_BUTTON_EVENT: if(callbackName.equals("Custom Button")) { Ask.ok("Set column read only"); UserDataWorksheet.setColReadOnly("last_name", data, properties); //set up custom menu Table menuBar = UserDataWorksheet.initCustomMenuBar(); Table testMenu = UserDataWorksheet.initCustomMenu("TEST"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test"); UserDataWorksheet.addItemToMenu(testMenu, 1, "Test2"); UserDataWorksheet.addSeparatorToMenu(testMenu); Table submenu = UserDataWorksheet.initCustomMenu("submenu"); UserDataWorksheet.addItemToMenu(submenu, 3, "Test"); UserDataWorksheet.addSubMenuToMenu(testMenu, "submenu", submenu); UserDataWorksheet.addMenuToMenuBar(menuBar, "TEST", testMenu); UserDataWorksheet.setRefreshDataTable(data, menuBar, properties); } break; case UDW_CUSTOM_MENU_EVENT: int menu_item_id = UserDataWorksheet.getSelectedMenuItemId(); String name = UserDataWorksheet.getSelectedMenuItemLabel(); if("Test".equals(name)) { Ask.ok("Test"); } if("Test2".equals(name)) { Ask.ok("Test2"); } break; } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class UdwRemoteJobTest implements IScript { public void execute(IContainerContext context) throws OException { switch (ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_INIT_ACTION: OConsole.oprint("UDWRemoteJobTest - Init Start"); Table tmpTable = Table.tableNew(); tmpTable.addCol("Tran ID", COL_TYPE_ENUM.COL_STRING); int row = tmpTable.addRow(); tmpTable.setString("Tran ID", row, "12345"); UserDataWorksheet.runRemoteJob("testScript", tmpTable, "UdwTestJob"); OConsole.oprint("UdwRemoteJobTest - Init End"); break; case UDW_EDIT_ACTION: OConsole.oprint("UdwRemoteJobTest - Edit Start"); int jobStatus; String statusString; switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_POST_JOB_IN_PROCESS_EVENT: jobStatus = UserDataWorksheet.getRemoteJobStatus(); statusString = GetJobStatusString(jobStatus); OConsole.oprint("UdwRemoteJobTest - Job finished successfully! (" + statusString + ")\n"); break; case UDW_JOB_FAIL_EVENT: jobStatus = UserDataWorksheet.getRemoteJobStatus(); statusString = GetJobStatusString(jobStatus); OConsole.oprint("\n UdwRemoteJobTest - Job failed (" + statusString + ") \n"); break; } OConsole.oprint("UdwRemoteJobTest - Edit End"); break; } } private String GetJobStatusString(int jobStatus) { String statusString = ""; if (jobStatus == -1) { statusString = "-1"; } else { switch (TASK_JOB_STATUS.fromInt(jobStatus)) { case JOB_PARAM_COMPILE_ERR: case JOB_DISP_COMPILE_ERR: case JOB_SCRENG_COMPILE_ERR: statusString = "Compilation error"; break; case JOB_FAILED: statusString = "Job failed"; break; case JOB_ABORTED: statusString = "Job aborted by user"; break; case JOB_ORPHAN: statusString = "Job completed but parent has died"; break; case JOB_CRASHED_FAIL: statusString = "Screng crashed; not re-submitting"; break; case JOB_XMIT_FAIL: statusString = "Transmission Failure"; break; case JOB_SUCCEEDED: statusString = "Job succeeded"; break; } } return statusString; } }
```

## Provenance

Embedded pages: `UserDataWorksheetBase.html`, `UserDataWorksheetBase_1.html`
