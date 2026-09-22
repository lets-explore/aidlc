# RptMgr

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class RptMgr extends java.lang.Object`

This class provides functions for dealing with OLF report manager

## Constructors

### `RptMgr`

```java
public RptMgr()
```

No description documented.

## Methods

### `tkSaveArgTable`

```java
public static int tkSaveArgTable( Table tbl) throws OException
```

A mechanism for making a table of data in memory available to an external process. This function assigns a unique id to the given tableland logs a temporary entry for it in the rpt_mgr_args database table. The unique id assigned is returned by this function and can be passed to an external process as a parameter. The external process can then use the unique ID with the tkRetrieveArgTable function to obtain a pointer to the table it was assigned to. See tkRetrieveArgTable for details on obtaining a pointer to a table of data that has been tagged with a unique id by this function.

**Parameters**
- tbl - A pointer to the table of data that you wish to make available to an external process.

**Returns:** The unique id assigned to the table of data.

**Throws**
- OException

**AvsFunction:** TK_SaveArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int unique_id; unique_id = 20001; param_table = RptMgr.createParamTable(); // Fill table with data // Save table to the database unique_id = RptMgr.tkSaveArgTable(param_table); // process the table and destroy after use param_table.destroy(); } }

### `tkRetrieveArgTable`

```java
public static Table tkRetrieveArgTable(int id) throws OException
```

A mechanism for gaining access to a table of data in memory that has been created by an external process and tagged with a unique ID using the tkSaveArgTable function. This function returns a pointer to the table that has been tagged with the specified unique id. See tkSaveArgTable for details on assigning a unique id to a table of data in memory to be made available to an external process.

**Parameters**
- id - The unique id that has been assigned to a table of data in memory by an external process.

**Returns:** A pointer to the table of data in memory referenced by the specified unique id. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** TK_RetrieveArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int unique_id; unique_id = 20001; param_table = RptMgr.tkRetrieveArgTable(unique_id); // process the table and destroy after use param_table.destroy(); } }

### `createParamTable`

```java
public static Table createParamTable() throws OException
```

Creates the main parameter table, which contains one row per report. This function should not be used in OpenJVS Script or Toolkit executable. It is only called from Reporting Manager GUI to create and save a parameter table to the database.

**Returns:** A table with the following columns: report_id - Unique ID assigned by the reporting manager. report_name - The name of the report. tk_name - Name of the toolkit executable called. trader_name - Name of the trader running the reporting manager. query_id - The query ID number. returnt_flag - Set to TRUE if there is an outbound table saved in "returnt_params" column. inp_params - Input parameters sub table. out_params - Output parameters sub table. returnt_params - Table set by the OpenJVS script or toolkit executable for passing back to calling environment. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateParamTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; param_table = RptMgr.createParamTable(); param_table.viewTable(); } }

### `createInpParamSubTable`

```java
public static Table createInpParamSubTable() throws OException
```

Creates the input parameters sub table. This table contains one row per report. This function should not be used in an OpenJVS Script or Toolkit executable. It is only called from the Reporting Manager GUI to create and save parameter tables to the database.

**Returns:** A table with the following columns: arg_name - A pick list of names. arg_type - Defines the type of pick list. arg_select_type - Determines if a user can select one or more values. arg_value - Contains the table of the selected (or picked) values chosen by the user. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateInpParamSubTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table input_param_table; input_param_table = RptMgr.createInpParamSubTable(); input_param_table.viewTable(); } }

### `createOutParamSubTable`

```java
public static Table createOutParamSubTable() throws OException
```

Creates the output parameters sub table, which contains export type flags set by the user. This function should not be used in OpenJVS Script or Toolkit executable. It is only called from the Reporting Manager GUI to create and save the parameter table to the database.

**Returns:** A table with the following columns: print_crystal, view_crystal, text_print, view_table, dump_html, dump_csv, save_local, user_table, save_crystal, save_public The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateOutParamSubTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output_param_table; output_param_table = RptMgr.createOutParamSubTable(); output_param_table.viewTable(); } }

### `findReportParamRow`

```java
public static int findReportParamRow( Table param_tbl, java.lang.String report_name) throws OException
```

Finds a row number in the param_tbl table given the report name. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents the main parameter table.
- report_name - The name of the report to be found.

**Returns:** Returns the found row number or 0 on failure.

**Throws**
- OException

**AvsFunction:** RPTMGR_FindReportParamRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique, report_row, unique_id = 0; Table param_table, returnt_table; unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Find report row in parameter table report_row = RptMgr.findReportParamRow(param_table, "Trade Listing Report"); // Create returnt_table returnt_table = RptMgr.createReturntTable(); // Set returnt_table into parameter table if (report_row > 0){ param_table.setTable("returnt_table", report_row, returnt_table); } // Save parameter table back to database RptMgr.updateArgTable(param_table, unique_id); //This can also be done with different function call: unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Create returnt_table returnt_table = RptMgr.createReturntTable(); RptMgr.saveReturntTable(param_table, returnt_table, "Trade Listing Report", unique_id); } }

### `getArgList`

```java
public static Table getArgList( Table param_tbl, java.lang.String report_name, java.lang.String arg_name) throws OException
```

Returns a pick list table given the report name and arg name. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents main parameter table.
- report_name - The name of the report to be found.
- arg_name - The name of the argument in input params subtable.

**Returns:** A pick list table. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetArgList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, bunit_table; int unique_id = 0; param_table = RptMgr.tkRetrieveArgTable(unique_id); bunit_table = RptMgr.getArgList(param_table, "Trade Listing Report", "Business Unit"); } }

### `getArgListStr`

```java
public static java.lang.String getArgListStr( Table param_tbl, java.lang.String report_name, java.lang.String arg_name, int ret_col) throws OException
```

Returns comma delimited string representation of values in arg table given report name, arg name and column number in arg sub table. Supports string, integer and double conversion depending on ret_col type. Strings will be single quoted. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents main parameter table.
- report_name - The name of the report to be found.
- arg_name - The name of the argument in input params subtable.
- ret_col - The column number in the arg sub table.

**Returns:** Depending on ret_col number this function returns a comma delimited string representation of the values in the arg table.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetArgListStr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String tooset_in_str; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Assuming that toolset picklist table has two columns // col1 'id' // col2 'name' tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", 1); // will return String like this 20001, 20002, 20003 tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", 2); // will return String like this Bond, Swap, ComFut } }

### `getArgListStr`

```java
public static java.lang.String getArgListStr( Table param_tbl, java.lang.String report_name, java.lang.String arg_name, java.lang.String ret_col_name) throws OException
```

Same function as " getArgListStr " but uses column name instead of number to find values. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents main parameter table.
- report_name - The name of the report to be found.
- arg_name - The name of the argument in input params subtable.
- ret_col_name - The column name in the arg sub table.

**Returns:** Depending on the ret_col_name this function returns a comma delimited string representation of the values in the arg table.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetArgListStrN

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String tooset_in_str; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Assuming that toolset picklist table has two columns // col1 'id' // col2 'name' tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", "id"); // will return String like this 20001, 20002, 20003 tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", "name"); // will return String like this Bond, Swap, ComFut } }

### `getTextEditStr`

```java
public static java.lang.String getTextEditStr( Table param_tbl, java.lang.String report_name, java.lang.String arg_name) throws OException
```

Given the report name and the argument name for this report, this function retrieves the argument(which is the free text edit field on the Reporting Manager GUI) from the parameter table. This function is usually used to retrieve string constants required for reporting. Ex: User table name This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents the main parameter table passed by the Reporting Manager GUI.
- report_name - Represents the report name assigned in the GUI for the report name in the main parameter table.
- arg_name - The name of the main parameter table.

**Returns:** The string value from text edit field on the GUI.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetTextEditStr

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, user_table; int unique_id = 0, ret_val; String report_name, user_table_name; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; user_table_name = RptMgr.getTextEditStr(param_table, report_name, "Table Name"); user_table = Table.tableNew(); user_table.setTableName(user_table_name); ret_val = DBUserTable.load(user_table); } }

### `getTextEditInt`

```java
public static int getTextEditInt( Table param_tbl, java.lang.String report_name, java.lang.String arg_name) throws OException
```

Given the report name and argument name for this report, this function retrieves the argument(which is the free text edit field on Reporting Manager GUI) from the parameter table and converts it to a double. Usually used to retrieve an integer constant or flag required for reporting. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - main parameter table passed by Reporting Manager GUI
- report_name - report name in main parameter table
- arg_name - integer argument name

**Returns:** Returns an integer value.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetTextEditInt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String report_name; int unique_id = 0, pymt_period; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; pymt_period = RptMgr.getTextEditInt(param_table, report_name, "Pymt Period"); } }

### `getTextEditDouble`

```java
public static double getTextEditDouble( Table param_tbl, java.lang.String report_name, java.lang.String arg_name) throws OException
```

Returns a double value from a text edit field on the GUI. Given the report name and argument name for this report, this function retrieves the argument (which is the free text edit field on the Reporting Manager GUI) from the parameter table and converts it to a double. This is Usually used to retrieve double constants required for report.u. Ex: Delta shift to be used in simulation. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - main parameter table passed by Reporting Manager GUI
- report_name - report name in main parameter table
- arg_name - double argument name

**Returns:** The double value from text edit field on the GUI.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetTextEditDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String report_name; int unique_id = 0; Double delta_shift; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; delta_shift = RptMgr.getTextEditDouble(param_table, report_name, "Delta Shift"); } }

### `getOutputFlag`

```java
public static int getOutputFlag( Table param_tbl, java.lang.String report_name, TK_OUT_PARAM_COL_ENUM col) throws OException
```

Returns export flag chosen by the user on the GUI. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - Represents main parameter table.
- report_name - Represents valid report name (assigned in the GUI).
- col - Represents column number on output parameter sub table. Can be any of the following: "TK_OUT_PARAM_COL_ENUM.TK_PRINT_CRYSTAL_COL"-- -- =1,TK_OUT_PARAM_COL_ENUM.TK_VIEW_CRYSTAL_COL-- -- =2,TK_OUT_PARAM_COL_ENUM.TK_TEXT_PRINT_COL-- -- =3,TK_OUT_PARAM_COL_ENUM.TK_VIEW_TABLE_COL-- -- =4,TK_OUT_PARAM_COL_ENUM.TK_DUMP_HTML_COL-- -- =5,TK_OUT_PARAM_COL_ENUM.TK_DUMP_CSV_COL-- -- =6,TK_SAVE_REPORTS_COL-- -- =7,TK_OUT_PARAM_COL_ENUM.TK_USER_TABLE_COL-- -- =8,TK_PREVIEW_CRYSTAL_COL-- -- =9

**Returns:** The export flag chosen by the user on the GUI. Flag values are 0 for OFF 1 for ON

**Throws**
- OException

**AvsFunction:** RPTMGR_GetOutputFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int print_crystal, view_crystal, dump_html, save_crystal, text_print, view_table, dump_csv, save_local, user_table, unique_id = 0; String report_name; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; print_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_PRINT_CRYSTAL_COL); view_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_VIEW_CRYSTAL_COL); dump_html = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_DUMP_HTML_COL); save_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_SAVE_CRYSTAL_COL); text_print = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_TEXT_PRINT_COL); view_table = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_VIEW_TABLE_COL); dump_csv = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_DUMP_CSV_COL); save_local = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_SAVE_LOCAL_COL); user_table = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_USER_TABLE_COL); } }

### `storeReportData`

```java
public static int storeReportData( Table tbl, int report_id, java.lang.String report_name, java.lang.String report_template) throws OException
```

Given a table with report result set, report ID received from "report_id" column of the parameter table, report name and report template which is the Crystal Reports file name, this function stores a result set table for the current date and current user in the database table called "rpt_mgr_report_log". This log entry will be overwritten if a report is run on the same date by the same user. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- tbl - The table with the report result set.
- report_id - Unique ID assigned by the reporting manager.
- report_name - The report name assigned in the GUI.report_template -
- report_template -

**Returns:** A unique log_id.

**Throws**
- OException

**AvsFunction:** RPTMGR_StoreReportData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, report_table, saved_report_data; String report_name, report_template; int unique_id = 0, report_row, report_id, log_id; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; report_row = RptMgr.findReportParamRow(param_table, report_name); report_id = param_table.getInt("report_id", report_row); report_template = "d:\\ab_root\\outdir\\crystal\\Trade_Listing_Report.rpt"; // Day 1 report_table = Table.tableNew(); // do some processing with your report table // Store raw report data to the database for future use RptMgr.storeReportData(report_table, report_id, report_name, report_template); // Day 2 // Get log id for report data saved on the last good business day log_id = RptMgr.getReportIdForDate(report_name, OCalendar.getLgbd(OCalendar.today())); saved_report_data = RptMgr.retrieveReportData(log_id); saved_report_data.viewTable(); } }

### `retrieveReportData`

```java
public static Table retrieveReportData(int log_id) throws OException
```

Retrieves saved blobbed raw report data from the database table rpt_mgr_report_log. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- log_id - the unique report log id.

**Returns:** Returns the Report data table. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveReportData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table saved_report_data; int log_id; String report_name; report_name = "Trade Listing Report"; // Get log id for report data saved on the last good business day log_id = RptMgr.getReportIdForDate(report_name, OCalendar.getLgbd(OCalendar.today())); saved_report_data = RptMgr.retrieveReportData(log_id); saved_report_data.viewTable(); saved_report_data.destroy(); } }

### `deleteReportLogByDate`

```java
public static int deleteReportLogByDate(int start_date, int end_date) throws OException
```

Deletes report log entries from rpt_mgr_report_log database table given date range. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts. This function is designed to be used explicitly by the reporting manager module.

**Parameters**
- start_date - The earliest date to delete the report log for.
- end_date - The latest date to delete to delete the report log for.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** RPTMGR_DeleteReportLogByDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_name; report_name = "TradeListingReport"; RptMgr.deleteReportLogByDate(OCalendar.today(), OCalendar.getSOM(OCalendar.today())); } }

### `deleteReportLogByName`

```java
public static int deleteReportLogByName(java.lang.String report_name) throws OException
```

Deletes report log entries from rpt_mgr_report_log database table given report name. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts. This function is designed to be used explicitly by the reporting manager module.

**Parameters**
- report_name -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** RPTMGR_DeleteReportLogByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_name; report_name = "TradeListingReport"; RptMgr.deleteReportLogByName(report_name); } }

### `getReportIdForDate`

```java
public static int getReportIdForDate(java.lang.String report_name, int report_date) throws OException
```

Returns the unique log ID given the report name and report date. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- report_name - Represents the report name.
- report_date - Represents the report date.

**Returns:** The unique log ID given the report name and report date.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetReportIdForDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, report_table, saved_report_data; String report_name, report_template; int unique_id = 0, report_row, report_id, log_id; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; report_row = RptMgr.findReportParamRow(param_table, report_name); report_id = param_table.getInt("report_id", report_row); report_template = "d:\\ab_root\\outdir\\crystal\\Trade_Listing_Report.rpt"; // Day 1 report_table = Table.tableNew(); // do some processing with your report table // Store raw report data to the database for future use RptMgr.storeReportData(report_table, report_id, report_name, report_template); // Day 2 // Get log id for report data saved on the last good business day log_id = RptMgr.getReportIdForDate(report_name, OCalendar.getLgbd(OCalendar.today())); saved_report_data = RptMgr.retrieveReportData(log_id); saved_report_data.viewTable(); } }

### `updateArgTable`

```java
public static int updateArgTable( Table param_tbl, int unique_id) throws OException
```

This function is used by saveReturntTable () to actually save an updated parameter table given the parameter table id. It can be used as a stand alone. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - The parameter table.
- unique_id - The parameter table ID.

**Returns:** One (1) on success, zero (0) on error.

**Throws**
- OException

**AvsFunction:** RPTMGR_UpdateArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, returnt_table; String report_name; int unique_id, report_row; unique_id = 20001; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; report_row = RptMgr.findReportParamRow(param_table, report_name); returnt_table = RptMgr.createReturntTable(); // fill returnt table with data param_table.setTable( "returnt_table", report_row, returnt_table); // resave parameter table to the database RptMgr.updateArgTable(param_table, unique_id); } }

### `createReturntTable`

```java
public static Table createReturntTable() throws OException
```

Creates optional returnt table that if needed is saved to the database via the Reporting Manager parameter table from inside the OpenJVS script or toolkit executable. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** This function returns an empty table with the following structure: rpt:name -COL_TYPE_ENUM.COL_STRING rpt:table - COL_TYPE_ENUM.COL_TABLE orien_argt_file_name -COL_TYPE_ENUM.COL_STRING orien_argt_path -COL_TYPE_ENUM.COL_INT Table must be destroyed after use.

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateReturntTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique, report_row, unique_id = 0; Table param_table, returnt_table; unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Find report row in parameter table report_row = RptMgr.findReportParamRow(param_table, "Trade Listing Report"); // Create returnt_table returnt_table = RptMgr.createReturntTable(); // Set returnt_table into parameter table if (report_row > 0){ param_table.setTable("returnt_table", report_row, returnt_table); } // Save parameter table back to database RptMgr.updateArgTable(param_table, unique_id); //This can also be done with different function call: unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Create returnt_table returnt_table = RptMgr.createReturntTable(); RptMgr.saveReturntTable(param_table, returnt_table, "Trade Listing Report", unique_id); } }

### `saveReturntTable`

```java
public static int saveReturntTable( Table param_tbl, Table ret_tbl, java.lang.String report_name, int param_tbl_id) throws OException
```

Given parameter table, returnt table, report name and parameter table id, finds the row with current report parameters using report name, sets returnt table into "returnt_params" column of parameter table and saves parameter table to the database. This function sets "returnt_flag"value to TRUE. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl - The parameter table.
- ret_tbl - The returnt table.
- report_name - The report name assigned in the GUI.
- param_tbl_id - The ID number of the parameter table.

**Returns:** One (1) on success, zero (0) on failure.

**Throws**
- OException

**AvsFunction:** RPTMGR_SaveReturntTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique_id, ret_val, param_table_id = 0; Table param_table, returnt_table; String report_name; unique_id = 20001; // unique id for given report parameters stored in rpt_mgr_args database table. This id is always passed to toolkit executable as a comand line argment param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; returnt_table = Table.tableNew(); // fill returnt table with data // save returnt table to the database ret_val = RptMgr.saveReturntTable(param_table, returnt_table, report_name, param_table_id); } }

### `retrieveReturntTable`

```java
public static Table retrieveReturntTable(int param_tbl_id, java.lang.String report_name) throws OException
```

Retrieves the returnt table, if any, from the main report parameter table. This function is usually used to retrieve data saved by an OpenJVS script or toolkit executable, after control is transferred back to the calling environment. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- param_tbl_id - The ID number of the parameter table.
- report_name - The report name assigned in the GUI.

**Returns:** The returnt table. The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveReturntTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returnt_table; int param_table_id; String report_name; param_table_id = 20001; // unique id for given report parameters stored in rpt_mgr_args database table report_name = "Trade Listing Report"; returnt_table = RptMgr.retrieveReturntTable(param_table_id, report_name); } }

### `getDirForToday`

```java
public static java.lang.String getDirForToday() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetDirForToday

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForToday(); //report_dir is now ab_root\outdir\reports\trader1\01-Jan-2002. } }

### `getDirForToday`

```java
public static java.lang.String getDirForToday(int create_dir) throws OException
```

Creates/returns a report directory for the current user and the current date. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- create_dir - integer flag used to create the directory. If the create_dir flag is set to 0 and the directory does not exist this function returns an empty string. If the create_dir flag is set to 1, this function always creates a directory if one does not exist.

**Returns:** If 1 this function returns a Report directory for the current user and a date If 0 and the directory does not exist this function returns an empty string.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetDirForToday

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForToday(1); //report_dir is now ab_root\outdir\reports\trader1\01-Jan-2002. } }

### `getDirForDate`

```java
public static java.lang.String getDirForDate(int jd) throws OException
```

No description documented.

**Parameters**
- jd -

**Throws**
- OException

**AvsFunction:** RPTMGR_GetDirForDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForDate(OCalendar.today() - 1); //report_dir is now ab_root\outdir\reports\trader1\31-Dec-2001.// } }

### `getDirForDate`

```java
public static java.lang.String getDirForDate(int jd, int create_dir) throws OException
```

Creates/returns a report directory for current user and a given date. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- jd - julien date
- create_dir - If the create_dir flag is set to 0 and the directory does not exist, this function returns an empty string. If the create_dir flag is set to 1, this function always creates a directory if one does not exist.

**Returns:** Returns a report directory for the current user and a date. Returns an empty string if the directory does not exist.

**Throws**
- OException

**AvsFunction:** RPTMGR_GetDirForDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForDate(OCalendar.today() - 1, 1); //report_dir is now ab_root\outdir\reports\trader1\31-Dec-2001.// } }

### `retrieveReportsFromFileSystem`

```java
public static Table retrieveReportsFromFileSystem(java.lang.String report_path) throws OException
```

Function not supported. For internal OpenLink use only. This functions returns a Table with report file names from the specified report_path. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- report_path - a report path string.

**Returns:** Table to a table of the following structure: "file_name" : COL_TYPE_ENUM.COL_STRING "timestamp" : COL_TYPE_ENUM.COL_INT "datestamp" : COL_TYPE_ENUM.COL_INT "directory" : COL_TYPE_ENUM.COL_INT The table returned by this function is a non-freeable table and should not be destroyed.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveReportsFromFileSystem

**Example:** This function is for internal use only.

### `createReportTable`

```java
public static Table createReportTable() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** A table with a structure needed for saveReportSettings ()

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateReportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportTable(); // .... some RPTMGR_ code t.destroy(); } }

### `createReportParamTable`

```java
public static Table createReportParamTable() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** A table of a structure needed for saveReportSettings ()

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateReportParamTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportParamTable(); // .... some RPTMGR_ code t.destroy(); } }

### `createParamListTable`

```java
public static Table createParamListTable() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** A table of a structure needed for saveReportSettings ().

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateParamListTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createParamListTable(); // .... some RPTMGR_ code t.destroy(); } }

### `createConfigTable`

```java
public static Table createConfigTable() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** A table of a structure needed for saveReportSettings ().

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateConfigTable

**Example:** This function is for internal use only.

### `createGroupTable`

```java
public static Table createGroupTable() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Returns:** A table of a structure needed for saveReportSettings ().

**Throws**
- OException

**AvsFunction:** RPTMGR_CreateGroupTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createGroupTable(); // .... some RPTMGR_ code t.destroy(); } }

### `saveReportSettings`

```java
public static int saveReportSettings( Table report_table, Table param_table, Table config_table, Table group_table, Table param_list_table) throws OException
```

Function Not Supported. This function is for OpenLink Internal use only. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- report_table -
- param_table -
- config_table -
- group_table -
- param_list_table -

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_SaveReportSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table report_table, param_table, param_list_table, config_table, group_table; report_table = RptMgr.createReportTable(); param_table = RptMgr.createReportParamTable(); param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RPTMGR_ logic if (RptMgr.saveReportSettings(report_table, param_table, config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr Report Settings data\n"); } report_table.destroy(); param_table.destroy(); config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `retrieveReportSettings`

```java
public static int retrieveReportSettings( Table report_table, Table param_table, Table config_table, Table group_table, Table param_list_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- report_table - Table ,
- param_table - Table ,
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveReportSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table report_table, param_table, param_list_table, config_table, group_table; report_table = RptMgr.createReportTable(); param_table = RptMgr.createReportParamTable(); param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if(RptMgr.retrieveReportSettings(report_table, param_table, config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr data\n"); } // ... some RPTMGR_ logic report_table.destroy(); param_table.destroy(); config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `saveUserSettings`

```java
public static int saveUserSettings( Table config_table, Table group_table, Table param_list_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_SaveUserSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserSettings(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User Settings data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `retrieveUserSettings`

```java
public static int retrieveUserSettings( Table config_table, Table group_table, Table param_list_table, int default_flag) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,
- default_flag - int , 1 - all users, or 0 - current user.

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveUserSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserSettings(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `saveUserFavorites`

```java
public static int saveUserFavorites( Table config_table, Table group_table, Table param_list_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_SaveUserFavorites

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserFavorites(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User favorites data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `retrieveUserFavorites`

```java
public static int retrieveUserFavorites( Table config_table, Table group_table, Table param_list_table, int default_flag) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,
- default_flag - int , 1 - all users or 0 - current user.

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveUserFavorites

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserFavorites(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `saveUserPushButtons`

```java
public static int saveUserPushButtons( Table config_table, Table group_table, Table param_list_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_SaveUserPushButtons

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserPushButtons(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User Push Buttons data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `retrieveUserPushButtons`

```java
public static int retrieveUserPushButtons( Table config_table, Table group_table, Table param_list_table, int default_flag) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- config_table - Table ,
- group_table - Table ,
- param_list_table - Table ,
- default_flag - int , 1 - all users, or 0 - current user.

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_RetrieveUserPushButtons

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserPushButtons(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }

### `deleteReportSettings`

```java
public static int deleteReportSettings( Table to_delete_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- to_delete_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_DeleteReportSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportTable(); // .... some RPTMGR_ code if (RptMgr.deleteReportSettings(t) == 0){ OConsole.oprint("\nFailed to delete reports from RptMgr\n"); } t.destroy(); } }

### `deleteUserSettings`

```java
public static int deleteUserSettings( Table to_delete_table) throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. This function relates to the BETA Standard Report Module. It is not supported for customers writing their own scripts.

**Parameters**
- to_delete_table - Table ,

**Returns:** 0 - Failed, 1 - Succeeded.

**Throws**
- OException

**AvsFunction:** RPTMGR_DeleteUserSettings

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createConfigTable(); // .... some RPTMGR_ code if (RptMgr.deleteUserSettings(t) == 0){ OConsole.oprint("\nFailed to delete reports from RptMgr\n"); } t.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int unique_id; unique_id = 20001; param_table = RptMgr.createParamTable(); // Fill table with data // Save table to the database unique_id = RptMgr.tkSaveArgTable(param_table); // process the table and destroy after use param_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int unique_id; unique_id = 20001; param_table = RptMgr.tkRetrieveArgTable(unique_id); // process the table and destroy after use param_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; param_table = RptMgr.createParamTable(); param_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table input_param_table; input_param_table = RptMgr.createInpParamSubTable(); input_param_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output_param_table; output_param_table = RptMgr.createOutParamSubTable(); output_param_table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique, report_row, unique_id = 0; Table param_table, returnt_table; unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Find report row in parameter table report_row = RptMgr.findReportParamRow(param_table, "Trade Listing Report"); // Create returnt_table returnt_table = RptMgr.createReturntTable(); // Set returnt_table into parameter table if (report_row > 0){ param_table.setTable("returnt_table", report_row, returnt_table); } // Save parameter table back to database RptMgr.updateArgTable(param_table, unique_id); //This can also be done with different function call: unique = 20005; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Create returnt_table returnt_table = RptMgr.createReturntTable(); RptMgr.saveReturntTable(param_table, returnt_table, "Trade Listing Report", unique_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, bunit_table; int unique_id = 0; param_table = RptMgr.tkRetrieveArgTable(unique_id); bunit_table = RptMgr.getArgList(param_table, "Trade Listing Report", "Business Unit"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String tooset_in_str; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Assuming that toolset picklist table has two columns // col1 'id' // col2 'name' tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", 1); // will return String like this 20001, 20002, 20003 tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", 2); // will return String like this Bond, Swap, ComFut } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String tooset_in_str; param_table = RptMgr.tkRetrieveArgTable(unique_id); // Assuming that toolset picklist table has two columns // col1 'id' // col2 'name' tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", "id"); // will return String like this 20001, 20002, 20003 tooset_in_str = RptMgr.getArgList(param_table, "Trade Listing Report", "SHM_USR_TABLES_ENUM.TOOLSETS_TABLE", "name"); // will return String like this Bond, Swap, ComFut } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, user_table; int unique_id = 0, ret_val; String report_name, user_table_name; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; user_table_name = RptMgr.getTextEditStr(param_table, report_name, "Table Name"); user_table = Table.tableNew(); user_table.setTableName(user_table_name); ret_val = DBUserTable.load(user_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String report_name; int unique_id = 0, pymt_period; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; pymt_period = RptMgr.getTextEditInt(param_table, report_name, "Pymt Period"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; String report_name; int unique_id = 0; Double delta_shift; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; delta_shift = RptMgr.getTextEditDouble(param_table, report_name, "Delta Shift"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table; int print_crystal, view_crystal, dump_html, save_crystal, text_print, view_table, dump_csv, save_local, user_table, unique_id = 0; String report_name; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; print_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_PRINT_CRYSTAL_COL); view_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_VIEW_CRYSTAL_COL); dump_html = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_DUMP_HTML_COL); save_crystal = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_SAVE_CRYSTAL_COL); text_print = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_TEXT_PRINT_COL); view_table = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_VIEW_TABLE_COL); dump_csv = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_DUMP_CSV_COL); save_local = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_SAVE_LOCAL_COL); user_table = RptMgr.getOutputFlag(param_table, report_name, TK_OUT_PARAM_COL_ENUM.TK_USER_TABLE_COL); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, report_table, saved_report_data; String report_name, report_template; int unique_id = 0, report_row, report_id, log_id; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; report_row = RptMgr.findReportParamRow(param_table, report_name); report_id = param_table.getInt("report_id", report_row); report_template = "d:\\ab_root\\outdir\\crystal\\Trade_Listing_Report.rpt"; // Day 1 report_table = Table.tableNew(); // do some processing with your report table // Store raw report data to the database for future use RptMgr.storeReportData(report_table, report_id, report_name, report_template); // Day 2 // Get log id for report data saved on the last good business day log_id = RptMgr.getReportIdForDate(report_name, OCalendar.getLgbd(OCalendar.today())); saved_report_data = RptMgr.retrieveReportData(log_id); saved_report_data.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table saved_report_data; int log_id; String report_name; report_name = "Trade Listing Report"; // Get log id for report data saved on the last good business day log_id = RptMgr.getReportIdForDate(report_name, OCalendar.getLgbd(OCalendar.today())); saved_report_data = RptMgr.retrieveReportData(log_id); saved_report_data.viewTable(); saved_report_data.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_name; report_name = "TradeListingReport"; RptMgr.deleteReportLogByDate(OCalendar.today(), OCalendar.getSOM(OCalendar.today())); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_name; report_name = "TradeListingReport"; RptMgr.deleteReportLogByName(report_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_table, returnt_table; String report_name; int unique_id, report_row; unique_id = 20001; param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; report_row = RptMgr.findReportParamRow(param_table, report_name); returnt_table = RptMgr.createReturntTable(); // fill returnt table with data param_table.setTable( "returnt_table", report_row, returnt_table); // resave parameter table to the database RptMgr.updateArgTable(param_table, unique_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique_id, ret_val, param_table_id = 0; Table param_table, returnt_table; String report_name; unique_id = 20001; // unique id for given report parameters stored in rpt_mgr_args database table. This id is always passed to toolkit executable as a comand line argment param_table = RptMgr.tkRetrieveArgTable(unique_id); report_name = "Trade Listing Report"; returnt_table = Table.tableNew(); // fill returnt table with data // save returnt table to the database ret_val = RptMgr.saveReturntTable(param_table, returnt_table, report_name, param_table_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table returnt_table; int param_table_id; String report_name; param_table_id = 20001; // unique id for given report parameters stored in rpt_mgr_args database table report_name = "Trade Listing Report"; returnt_table = RptMgr.retrieveReturntTable(param_table_id, report_name); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForToday(); //report_dir is now ab_root\outdir\reports\trader1\01-Jan-2002. } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForToday(1); //report_dir is now ab_root\outdir\reports\trader1\01-Jan-2002. } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForDate(OCalendar.today() - 1); //report_dir is now ab_root\outdir\reports\trader1\31-Dec-2001.// } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String report_dir; //if today is 01-Jan-2002// report_dir = RptMgr.getDirForDate(OCalendar.today() - 1, 1); //report_dir is now ab_root\outdir\reports\trader1\31-Dec-2001.// } }
```

```java
This function is for internal use only.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportTable(); // .... some RPTMGR_ code t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportParamTable(); // .... some RPTMGR_ code t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createParamListTable(); // .... some RPTMGR_ code t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createGroupTable(); // .... some RPTMGR_ code t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table report_table, param_table, param_list_table, config_table, group_table; report_table = RptMgr.createReportTable(); param_table = RptMgr.createReportParamTable(); param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RPTMGR_ logic if (RptMgr.saveReportSettings(report_table, param_table, config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr Report Settings data\n"); } report_table.destroy(); param_table.destroy(); config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table report_table, param_table, param_list_table, config_table, group_table; report_table = RptMgr.createReportTable(); param_table = RptMgr.createReportParamTable(); param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if(RptMgr.retrieveReportSettings(report_table, param_table, config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr data\n"); } // ... some RPTMGR_ logic report_table.destroy(); param_table.destroy(); config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserSettings(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User Settings data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserSettings(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserFavorites(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User favorites data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserFavorites(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); // ... some RptMgr logic if(RptMgr.saveUserPushButtons(config_table, group_table, param_list_table) != 1){ OConsole.oprint("\nFailed to save RptMgr User Push Buttons data\n"); } config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table param_list_table, config_table, group_table; param_list_table = RptMgr.createParamListTable(); config_table = RptMgr.createConfigTable(); group_table = RptMgr.createGroupTable(); if (RptMgr.retrieveUserPushButtons(config_table, group_table, param_list_table, 1) != 1){ OConsole.oprint("\nFailed to retrieve RptMgr User settings data for all users\n"); } // ... some RPTMGR_ logic config_table.destroy(); group_table.destroy(); param_list_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createReportTable(); // .... some RPTMGR_ code if (RptMgr.deleteReportSettings(t) == 0){ OConsole.oprint("\nFailed to delete reports from RptMgr\n"); } t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = RptMgr.createConfigTable(); // .... some RPTMGR_ code if (RptMgr.deleteUserSettings(t) == 0){ OConsole.oprint("\nFailed to delete reports from RptMgr\n"); } t.destroy(); } }
```

## Provenance

Embedded pages: `RptMgr.html`, `RptMgr_1.html`
