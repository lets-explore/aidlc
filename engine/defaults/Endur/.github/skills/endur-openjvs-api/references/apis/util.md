# Util

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Util extends UtilBase`

This class provides different utility functions such as lunching AFE requests, handling user files and directories, accessing the system enviroments and dealing with data warhousing.

## Constructors

### `Util`

```java
public Util()
```

No description documented.

## Methods

### `runScript`

```java
public static int runScript( SCRIPT_CATEGORY_ENUM mainCategory, SCRIPT_SUBCATEGORY_ENUM subCategory, java.lang.String scriptName, Table argt, Table returnt) throws OException
```

This function executes the scirpt by name. The calling script creates the argument table and return table for the called (sub) script. If the sub script alters the data in the argument table and return table, it will be available by the calling script. These methods are here for backwards compatibility and should not be used going forward.

**Parameters**
- mainCategory - The category of the script to run. Valid categories are in the SCRIPT_CATEGORY_ENUM
- subCategory - The sub-category of the script to run. Valid sub-categories are in the SCRIPT_SUBCATEGORY_ENUM
- scriptName - The name of the script to execute.
- argt - The allocated table that will act as the argt for the script that was called.
- returnt - The allocated table that will act as the returnt for the script that was called.

**Throws**
- OException

**AvsFunction:** CTX_SOLUTION_RunByName

**Example:** package com.customer.GlossaryExample; import com.olf.openjvs.*; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; import com.olf.openjvs.enums.SCRIPT_SUBCATEGORY_ENUM; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval; Table argt, returnt; script_name = "MyTestScript"; argt = Table.tableNew(); returnt = Table.tableNew("Return Table"); retval = Util.runScript(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC, SCRIPT_SUBCATEGORY_ENUM.SCRIPT_SUBCAT_NONE, script_name, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }

### `tableLoadSimDefList`

```java
public static Table tableLoadSimDefList() throws OException
```

Loads all the names and ids of the currently saved Simulation Definitions for the current user. This function can be used by VB applications that require the display of simulation definition names for selection. V50 and above. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns a table of data on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadSimDefList

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_def_list; sim_def_list = Util.tableLoadSimDefList(); sim_def_list.viewTable(); sim_def_list.destroy(); return; } }

### `tableLoadTemplateListForToolset`

```java
public static Table tableLoadTemplateListForToolset(int toolset) throws OException
```

Returns a table with a list of templates that have been saved for deal types having the given toolset. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- toolset - The toolset id for which a list of templates are to be returned.

**Returns:** This method returns a full table on success or an empty table on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTemplateListForToolset

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.TOOLSET_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table toolsetList; // Display the list of templates available for the commodity toolset toolsetList = Util.tableLoadTemplateListForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); toolsetList.viewTable(); toolsetList.destroy(); return; } }

### `unitconversionFactor`

```java
public static double unitconversionFactor(int unit1, int unit2) throws OException
```

Function not supported. See getUnitConversionFactor instead. This function is maintained for backward compatibility. This function returns the conversion factor between two units. Function not supported. See getUnitConversionFactor instead. This function is maintained for backward compatibility. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- unit1 - The unit to convert from.
- unit2 - The unit to convert src_unit into.

**Returns:** This method returns the unit conversion factor on sucess and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_unit_conversion_factor

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_unit, dest_unit; double num_kwh, conv_factor, num_gj; src_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); dest_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); num_kwh = 10000.0; conv_factor = Util.unitconversionFactor(src_unit, dest_unit); num_gj = num_kwh * conv_factor; OConsole.oprint(Str.doubleToStr(num_kwh) + " MMBTU equals " + Str.doubleToStr(num_gj) + " GJ\n"); return; } }

### `utilRefreshIndexDataCache`

```java
public static int utilRefreshIndexDataCache(java.lang.String scope) throws OException
```

This function is used to manually control the refresh of the cache of market data for indexes. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scope - A string value that represents which processes will refresh its cache. Possible values are: "PROCESS" - Only apply the refresh to the current process i.e. Trading Manager or Master or the Script Engine. "SESSION" - Apply the refresh to all the processes in this session. This will affect only the session that called this function. "ALL" - Apply the refresh to all sessions. This will affect all users of the system.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_RefreshIndexDataCache

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshIndexDataCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }

### `utilRefreshIndexCache`

```java
public static int utilRefreshIndexCache(java.lang.String scope) throws OException
```

This method will invalid the index cache. This will force any subsequent cache requests for curve data to cause the index to be reloaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scope - A string value that represents which processes will refresh its cache. Possible values are: "PROCESS" - Only apply the refresh to the current process i.e. Trading Manager or Master or the Script Engine. "SESSION" - Apply the refresh to all the processes in this session. This will affect only the session that called this function. "ALL" - Apply the refresh to all sessions. This will affect all users of the system.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_RefreshIndexCache

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshIndexCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }

### `utilRefreshVolatilityCache`

```java
public static int utilRefreshVolatilityCache(java.lang.String scope) throws OException
```

This method will invalid the volatility cache. This will force any subsequent cache requests for volatilties to cause the volatility to be reloaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scope - A string value that represents which processes will refresh its cache. Possible values are: "PROCESS" - Only apply the refresh to the current process i.e. Trading Manager or Master or the Script Engine. "SESSION" - Apply the refresh to all the processes in this session. This will affect only the session that called this function. "ALL" - Apply the refresh to all sessions. This will affect all users of the system.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_RefreshVolatilityCache

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshVolatilityCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }

### `simGetResultListForGroup`

```java
public static Table simGetResultListForGroup(java.lang.String group_name) throws OException
```

This function takes a string which contains the name of a Simulation Result Group (found in the sim_result_group_header database table), and returns a table with one column that contains the id numbers for all the Portfolio Result Types associated with it. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group_name - The name of the group for which to retrieve the result list.

**Returns:** A table containing all of the portfolio result types for a result group on success. This method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_SIM_GetResultListForGroup

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table result_list, tran_list, sim_res; result_list = Util.simGetResultListForGroup("My Group"); tran_list = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(tran_list, "tran_num", "ab_tran", "tran_status = 3 and trade_flag = 1 and current_flag = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); result_list.destroy(); tran_list.destroy(); Util.exitFail(); } sim_res = Transaction.simComputeResultsForTranList(tran_list, result_list); sim_res.destroy(); tran_list.destroy(); result_list.destroy(); } }

### `utilGetHeatRateConversionFactors`

```java
public static Table utilGetHeatRateConversionFactors(int start_date, int end_date, int location, int from_unit, int to_unit) throws OException
```

Returns table of conversion factors for the given date range based on from_unit, to_unit and location, containing each conversion factor in the days contained in the date range. This function is used to get the conversion factor between two energy units for a given date (or date range) at a particular commodity location. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_date - A julian date representing the start date for the conversion factors. The start date begins at midnight of the start date in the local time of the loaction
- end_date - A julian date representing the end date. The end date ends at midnight the morning after the end date in the local time of the location
- location - The unique id of the physical location from_unit to_unit
- from_unit - The source unit
- to_unit - The destination unit.

**Returns:** This method returns a table. On error, the table will contain 1.0 in all conversion factor columns.

**Throws**
- OException

**AvsFunction:** UTIL_GetHeatRateConversionFactors

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table conv_table; int startDate, endDate, location, srcUnit, destUnit; startDate = OCalendar.today(); endDate = OCalendar.getEOM(startDate); location = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_LOCATION_TABLE, "SABINE"); srcUnit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); destUnit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); conv_table = Util.utilGetHeatRateConversionFactors(startDate, endDate, location, srcUnit, destUnit); conv_table.defaultFormat(); conv_table.viewTable(); conv_table.destroy(); return; } }

### `utilGetHourlyHeatRateConversionFactors`

```java
public static Table utilGetHourlyHeatRateConversionFactors( ODateTime start_dt, ODateTime end_dt, int location, int from_unit, int to_unit) throws OException
```

utilGetHourlyHeatRateConversionFactors () returns a table of dates and conversion factors for the specified arguments. If an energy conversion factor does not exists, it will use a unit conversion factor. This function is used in V80(R2) and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_dt - start ODateTime for the conversion factor (Local time of the loaction)
- end_dt - end ODateTime for the conversion factor (Local time of the loaction)
- location - location id for the conversion factor
- from_unit - units type to convert from
- to_unit - units type to convert to

**Returns:** A table containing the hrequested heat rate conversions.

**Throws**
- OException

**AvsFunction:** UTIL_GetHourlyHeatRateConversionFactors

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table conv_table; ODateTime start, end; int location, from_unit, to_unit; start = ODateTime.strToDateTime("01-feb-05 01:00:00"); end = ODateTime.strToDateTime("01-feb-05 04:00:00"); location = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_LOCATION_TABLE, "SABINE"); from_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); to_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); conv_table = Util.utilGetHourlyHeatRateConversionFactors(start, end, location, from_unit, to_unit); conv_table.viewTable(); conv_table.destroy(); } }

### `utilLicenseReview`

```java
public static int utilLicenseReview() throws OException
```

No description documented.

**Throws**
- OException

### `utilLicenseReview`

```java
public static int utilLicenseReview( CONCURRENT_FEATURES_ENUM feature) throws OException
```

This function is used to update global licensing information related to concurrent features. This function validates the number of licenses currently used and updates license counts accordingly. This function should only be used in the event of a licensing discrepancy or to ensure up to date license counts. A License review may take a long time to complete (depending on the setting of the environment variable AB_LICENSE_REVIEW_TIMEOUT), and should not be run frequently. A global license review can be run through Master Central, through the "Global Concurrent License Review". MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- feature - optional parameter, CONCURRENT_FEATURES_ENUM feature. If not set the function will review all concurrent licensing values. The parameter can also be set to one of the supported CONCURRENT_FEATURES_ENUM feature values.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on sucess or it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** UTIL_LicenseReview

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.CONCURRENT_FEATURES_ENUM; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilLicenseReview(CONCURRENT_FEATURES_ENUM.SETTLEMENT_DESKTOP_LICENSE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("License review for the settlement desktop license was successful."); return; } }

### `simGetListBy`

```java
public static Table simGetListBy() throws OException
```

No description documented.

**Throws**
- OException

### `simGetListBy`

```java
public static Table simGetListBy(java.lang.String permiss) throws OException
```

No description documented.

**Throws**
- OException

### `simGetListBy`

```java
public static Table simGetListBy(java.lang.String permiss, java.lang.String parent_dir) throws OException
```

No description documented.

**Throws**
- OException

### `simGetListBy`

```java
public static Table simGetListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search) throws OException
```

No description documented.

**Throws**
- OException

### `simGetListBy`

```java
public static Table simGetListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search, java.lang.String security_group) throws OException
```

Creates a table containing Simulation information having permissions specified by permiss, residing in parent_dir, and belonging to security_group MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL".
- recursive_search - Specifies whether or not to search subdirectories. 1 = Search subdirectories, 0 = do not search subdirectories
- security_group - Specifies a security group that an item must belong to for it to be returned. Default = "ALL" (do not check security group) recursive_search: permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary. (added to V80R2+)

**Returns:** This method returns a table on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SIM_GetListBy

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { // will return all sims that are readable and executable by current user, // reside in /Scenario, and belong to the group "Scenario Security Group" Table scenario; scenario = Util.simGetListBy("RX", "/Scenario", 0, "Scenario Security Group"); scenario.viewTable(); scenario.destroy(); return; } }

### `novationAccept`

```java
public static int novationAccept(int tran_num) throws OException
```

Sets the remaining_party_consent field in the novation_aux table to 1 where the new_tran_num is equal to the first argument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The new transaction number of the novation to accept.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** NOVATION_Accept

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table novationData; String sqlStr; int x, numRows, tranNum=0; novationData = Table.tableNew(); sqlStr = "select new_tran_num from novation_aux where remaining_party_consent not in (1,2)"; DBaseTable.execISql(novationData, sqlStr); numRows = novationData.getNumRows(); if (numRows <= 0) { OConsole.oprint("No novations to accept."); return; } for(x=1;x<=numRows;x++) { try { tranNum = novationData.getInt("new_tran_num", x); Util.novationAccept(tranNum); } catch (OException e) { OConsole.oprint("Error accepting novation with new tran num = " + tranNum); continue; } } novationData.destroy(); return; } }

### `novationReject`

```java
public static int novationReject(int tran_num) throws OException
```

Sets the remaining_party_consent field on the novation_aux table after the remaining party responded to the request from the transferor. When the request went out the field is set to "Unknown". After the ctpy rejects the novation, this field will be set to "Reject" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_num - The new transaction number of the novation to reject.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** NOVATION_Reject

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table novationData; String sqlStr; int x, numRows, tranNum=0; novationData = Table.tableNew(); sqlStr = "select new_tran_num from novation_aux where remaining_party_consent not in (2)"; DBaseTable.execISql(novationData, sqlStr); numRows = novationData.getNumRows(); if (numRows <= 0) { OConsole.oprint("No novations to accept."); return; } for(x=1;x<=numRows;x++) { try { tranNum = novationData.getInt("new_tran_num", x); Util.novationReject(tranNum); } catch (OException e) { OConsole.oprint("Error rejecting novation with new tran num = " + tranNum); continue; } } novationData.destroy(); return; } }

### `utilGetUnitTypeFromUnit`

```java
public static int utilGetUnitTypeFromUnit(int unit) throws OException
```

This function will get the unit type (e.g. Mass, Volume, Currency, etc.) from the unit id passed in. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- unit - The unique id of the unit.

**Returns:** The unique id of the unit type for the specified unit on success or -1 on failure.

**Throws**
- OException

**AvsFunction:** UTIL_GetUnitTypeFromUnit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(Util.utilGetUnitTypeFromUnit(IDX_UNIT_ENUM.IDX_UNIT_BARREL.toInt())); return; } }

### `colConvertInsTypeToToolset`

```java
public static void colConvertInsTypeToToolset( Table table, java.lang.String ins_type_col, java.lang.String toolset_col) throws OException
```

Takes a list of instrument types given in instype_tbl and returns the id of the toolset to which each belongs. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given instrument type ids (COL_TYPE_ENUM.COL_INT) and one for the returned toolset ids (COL_TYPE_ENUM.COL_INT).
- ins_type_col - The name of the column containing the instrument type ids.
- toolset_col - The name of the column to receive the returned toolset ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertInsTypeToToolsetN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Description: Show how Util.colConvertInsTypeToToolset. This function places // the toolset for the instrument type in the specified column. String what, from, where; Table instrument_table; what = "ins_type"; from = "ab_tran"; where = "deal_tracking_num > 24000"; instrument_table = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(instrument_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); instrument_table.destroy(); Util.exitFail(); } instrument_table.addCol("toolset", COL_TYPE_ENUM.COL_INT); instrument_table.viewTable(); // The line below shows how to use Util.colConvertInsTypeToToolset() Util.colConvertInsTypeToToolset(instrument_table, "ins_type", "toolset"); instrument_table.viewTable(); instrument_table.destroy(); return; } }

### `colConvertInsTypeToToolset`

```java
public static void colConvertInsTypeToToolset( Table table, int ins_type_col, int toolset_col) throws OException
```

Takes a list of instrument types given in instype_tbl and returns the id of the toolset to which each belongs. The number of the column containing the instrument type ids. A table with at least two (2) columns, one for the given instrument type ids (COL_TYPE_ENUM.COL_INT) and one for the returned toolset ids (COL_TYPE_ENUM.COL_INT). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the column of instrument types to convert.
- ins_type_col - The column number containing the instrument types.
- toolset_col - The number of the column to receive the returned toolset ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertInsTypeToToolset

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Description: Show how Util.colConvertInsTypeToToolset. This function places // the toolset for the instrument type in the specified column. String what, from, where; Table instrument_table; what = "ins_type"; from = "ab_tran"; where = "deal_tracking_num > 24000"; instrument_table = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(instrument_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); instrument_table.destroy(); Util.exitFail(); } instrument_table.addCol("toolset", COL_TYPE_ENUM.COL_INT); instrument_table.viewTable(); // Column 1 holds the instument types. By calling the function, the toolset // for the instrument types will be put into column 2. Util.colConvertInsTypeToToolset(instrument_table, 1, 2); // The line below shows how to use Util.colConvertInsTypeToToolset() // Util.colConvertInsTypeToToolset(instrument_table, "ins_type", "toolset"); instrument_table.viewTable(); instrument_table.destroy(); } }

### `setReleaseDatesForCurrency`

```java
public static int setReleaseDatesForCurrency( Table table) throws OException
```

Replaces records in the advance_release_days database table with records from event_date_table that match on event_date and currency_id. If no match is found for a record in event_date_table, the record is added instead of replaced. Typically, the getReleaseDatesForCurrency function is used immediately before this function to compute release dates for the event dates and currencies in the event_date_table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with three (3) columns:event_date (COL_TYPE_ENUM.COL_DATE_TIME), currency_id (COL_TYPE_ENUM.COL_INT), and Release Date (COL_TYPE_ENUM.COL_DATE_TIME)

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_SetReleaseDatesForCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following example is adapted for JVS from the standard script // STD_SetReleaseDatesForCurrency.mls. int retval, today, start_date, end_date; String start_date_string, end_date_string, what, from, where; Table ccy_date_table; SQLHandle ssql; // Initializations ccy_date_table = Table.tableNew(); today = OCalendar.today(); start_date = today - 10; start_date_string = OCalendar.formatJdForDbAccess(start_date); end_date = today + 10; end_date_string = OCalendar.formatJdForDbAccess(end_date); // Populate table for DATE_GetReleaseDates // (event_date and currency_id are required columns) // NOTE: This can be replaced with a list of all dates for all currencies if required what = "distinct abe.event_date, abes.currency_id"; from = "ab_tran_event abe, ab_tran_event_settle abes"; where = "abe.event_num = abes.event_num and abe.event_type = 14 and abe.event_date" + " between '" + start_date_string + "' and '" + end_date_string + "'"; try { DBaseTable.loadFromDbWithSQL(ccy_date_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ccy_date_table.destroy(); Util.exitFail(); } // Add a column called "Release Date" and populate using the // advance_release_days and holiday schedule for the currency Util.getReleaseDatesForCurrency(ccy_date_table); // Save the Release Dates for the entire table, NOTE: Security // Privilege "Update Table Advance Release Days" is required retval = Util.setReleaseDatesForCurrency(ccy_date_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, "Failed to Set Release Dates"); Util.exitFail(); } } }

### `setCurrentDate`

```java
public static int setCurrentDate(int jd) throws OException
```

Sets the user's Current Date to the specified julian_date. A Julian date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd -

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on an error.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_SetCurrentDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; // get today's date today = OCalendar.today(); // get the next good business day. tomorrow = OCalendar.getNgbd(today); // set server date to next business date Util.setCurrentDate(tomorrow); } }

### `setCurrentDate`

```java
public static int setCurrentDate(java.lang.String datestr) throws OException
```

Sets the user's Current Date to the date specified by date_string. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- datestr - A string representing a date.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on an error.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_SetCurrentDateString

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; String tomorrowStr; // get today's date today = OCalendar.today(); // get the next good business day. tomorrow = OCalendar.getNgbd(today); tomorrowStr = OCalendar.formatJd(tomorrow); // set server date to next business date Util.setCurrentDate(tomorrowStr); } }

### `gasDay`

```java
public static int gasDay() throws OException
```

Returns the date for the gas day. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GasDay

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int gas_day = Util.gasDay(); OConsole.oprint("\nSystem Gas Day " + OCalendar.formatJd(gas_day)); return; } }

### `getTableDefInTable`

```java
public static Table getTableDefInTable(java.lang.String table_name) throws OException
```

Returns a table with one row and one column. The cell contains a pointer to a table that contains information about the structure of the given database table. The only valid table names are those that are returned by a call to Util.getAllTableDefnTable MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_name - The name of the database table for which table structure information is to be returned.

**Returns:** This method returns the table information requested on success or it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_GetTableDefInTable

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table schema_tbl=null; try { schema_tbl = Util.getTableDefInTable("ab_tran"); schema_tbl.viewTable(); schema_tbl.destroy(); } catch (OException e) { throw new OException("Unable to load table defintion " + e.getMessage()); } return; } }

### `getAllTableDefInTable`

```java
public static Table getAllTableDefInTable() throws OException
```

This method goes to the database and gets the list of all tables related to the instrument stucture. The table has two columns. The first is a COL_TYPE_ENUM.COL_TABLE which describes the structure of the table. The second column is type COL_TYPE_ENUM.COL_STRING and it contains the table name. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table containing the database information on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_GetAllTableDefInTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table all_table_defs; all_table_defs = Util.getAllTableDefInTable(); all_table_defs.viewTable(); all_table_defs.destroy(); return; } }

## Source examples

```java
package com.customer.GlossaryExample; import com.olf.openjvs.*; import com.olf.openjvs.enums.SCRIPT_CATEGORY_ENUM; import com.olf.openjvs.enums.SCRIPT_SUBCATEGORY_ENUM; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval; Table argt, returnt; script_name = "MyTestScript"; argt = Table.tableNew(); returnt = Table.tableNew("Return Table"); retval = Util.runScript(SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC, SCRIPT_SUBCATEGORY_ENUM.SCRIPT_SUBCAT_NONE, script_name, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_def_list; sim_def_list = Util.tableLoadSimDefList(); sim_def_list.viewTable(); sim_def_list.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.TOOLSET_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table toolsetList; // Display the list of templates available for the commodity toolset toolsetList = Util.tableLoadTemplateListForToolset(TOOLSET_ENUM.COMMODITY_TOOLSET.toInt()); toolsetList.viewTable(); toolsetList.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int src_unit, dest_unit; double num_kwh, conv_factor, num_gj; src_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); dest_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); num_kwh = 10000.0; conv_factor = Util.unitconversionFactor(src_unit, dest_unit); num_gj = num_kwh * conv_factor; OConsole.oprint(Str.doubleToStr(num_kwh) + " MMBTU equals " + Str.doubleToStr(num_gj) + " GJ\n"); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshIndexDataCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshIndexCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { try { Util.utilRefreshVolatilityCache("SESSION"); } catch (OException e) { OConsole.oprint("Unable to refresh index cache: " + e.getMessage()); } return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table result_list, tran_list, sim_res; result_list = Util.simGetResultListForGroup("My Group"); tran_list = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(tran_list, "tran_num", "ab_tran", "tran_status = 3 and trade_flag = 1 and current_flag = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); result_list.destroy(); tran_list.destroy(); Util.exitFail(); } sim_res = Transaction.simComputeResultsForTranList(tran_list, result_list); sim_res.destroy(); tran_list.destroy(); result_list.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table conv_table; int startDate, endDate, location, srcUnit, destUnit; startDate = OCalendar.today(); endDate = OCalendar.getEOM(startDate); location = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_LOCATION_TABLE, "SABINE"); srcUnit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); destUnit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); conv_table = Util.utilGetHeatRateConversionFactors(startDate, endDate, location, srcUnit, destUnit); conv_table.defaultFormat(); conv_table.viewTable(); conv_table.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table conv_table; ODateTime start, end; int location, from_unit, to_unit; start = ODateTime.strToDateTime("01-feb-05 01:00:00"); end = ODateTime.strToDateTime("01-feb-05 04:00:00"); location = Ref.getValue(SHM_USR_TABLES_ENUM.GAS_PHYS_LOCATION_TABLE, "SABINE"); from_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "MMBTU"); to_unit = Ref.getValue(SHM_USR_TABLES_ENUM.IDX_UNIT_TABLE, "GJ"); conv_table = Util.utilGetHourlyHeatRateConversionFactors(start, end, location, from_unit, to_unit); conv_table.viewTable(); conv_table.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.CONCURRENT_FEATURES_ENUM; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilLicenseReview(CONCURRENT_FEATURES_ENUM.SETTLEMENT_DESKTOP_LICENSE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("License review for the settlement desktop license was successful."); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { // will return all sims that are readable and executable by current user, // reside in /Scenario, and belong to the group "Scenario Security Group" Table scenario; scenario = Util.simGetListBy("RX", "/Scenario", 0, "Scenario Security Group"); scenario.viewTable(); scenario.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table novationData; String sqlStr; int x, numRows, tranNum=0; novationData = Table.tableNew(); sqlStr = "select new_tran_num from novation_aux where remaining_party_consent not in (1,2)"; DBaseTable.execISql(novationData, sqlStr); numRows = novationData.getNumRows(); if (numRows <= 0) { OConsole.oprint("No novations to accept."); return; } for(x=1;x<=numRows;x++) { try { tranNum = novationData.getInt("new_tran_num", x); Util.novationAccept(tranNum); } catch (OException e) { OConsole.oprint("Error accepting novation with new tran num = " + tranNum); continue; } } novationData.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table novationData; String sqlStr; int x, numRows, tranNum=0; novationData = Table.tableNew(); sqlStr = "select new_tran_num from novation_aux where remaining_party_consent not in (2)"; DBaseTable.execISql(novationData, sqlStr); numRows = novationData.getNumRows(); if (numRows <= 0) { OConsole.oprint("No novations to accept."); return; } for(x=1;x<=numRows;x++) { try { tranNum = novationData.getInt("new_tran_num", x); Util.novationReject(tranNum); } catch (OException e) { OConsole.oprint("Error rejecting novation with new tran num = " + tranNum); continue; } } novationData.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(Util.utilGetUnitTypeFromUnit(IDX_UNIT_ENUM.IDX_UNIT_BARREL.toInt())); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Description: Show how Util.colConvertInsTypeToToolset. This function places // the toolset for the instrument type in the specified column. String what, from, where; Table instrument_table; what = "ins_type"; from = "ab_tran"; where = "deal_tracking_num > 24000"; instrument_table = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(instrument_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); instrument_table.destroy(); Util.exitFail(); } instrument_table.addCol("toolset", COL_TYPE_ENUM.COL_INT); instrument_table.viewTable(); // The line below shows how to use Util.colConvertInsTypeToToolset() Util.colConvertInsTypeToToolset(instrument_table, "ins_type", "toolset"); instrument_table.viewTable(); instrument_table.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Description: Show how Util.colConvertInsTypeToToolset. This function places // the toolset for the instrument type in the specified column. String what, from, where; Table instrument_table; what = "ins_type"; from = "ab_tran"; where = "deal_tracking_num > 24000"; instrument_table = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(instrument_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); instrument_table.destroy(); Util.exitFail(); } instrument_table.addCol("toolset", COL_TYPE_ENUM.COL_INT); instrument_table.viewTable(); // Column 1 holds the instument types. By calling the function, the toolset // for the instrument types will be put into column 2. Util.colConvertInsTypeToToolset(instrument_table, 1, 2); // The line below shows how to use Util.colConvertInsTypeToToolset() // Util.colConvertInsTypeToToolset(instrument_table, "ins_type", "toolset"); instrument_table.viewTable(); instrument_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following example is adapted for JVS from the standard script // STD_SetReleaseDatesForCurrency.mls. int retval, today, start_date, end_date; String start_date_string, end_date_string, what, from, where; Table ccy_date_table; SQLHandle ssql; // Initializations ccy_date_table = Table.tableNew(); today = OCalendar.today(); start_date = today - 10; start_date_string = OCalendar.formatJdForDbAccess(start_date); end_date = today + 10; end_date_string = OCalendar.formatJdForDbAccess(end_date); // Populate table for DATE_GetReleaseDates // (event_date and currency_id are required columns) // NOTE: This can be replaced with a list of all dates for all currencies if required what = "distinct abe.event_date, abes.currency_id"; from = "ab_tran_event abe, ab_tran_event_settle abes"; where = "abe.event_num = abes.event_num and abe.event_type = 14 and abe.event_date" + " between '" + start_date_string + "' and '" + end_date_string + "'"; try { DBaseTable.loadFromDbWithSQL(ccy_date_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ccy_date_table.destroy(); Util.exitFail(); } // Add a column called "Release Date" and populate using the // advance_release_days and holiday schedule for the currency Util.getReleaseDatesForCurrency(ccy_date_table); // Save the Release Dates for the entire table, NOTE: Security // Privilege "Update Table Advance Release Days" is required retval = Util.setReleaseDatesForCurrency(ccy_date_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, "Failed to Set Release Dates"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; // get today's date today = OCalendar.today(); // get the next good business day. tomorrow = OCalendar.getNgbd(today); // set server date to next business date Util.setCurrentDate(tomorrow); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, tomorrow; String tomorrowStr; // get today's date today = OCalendar.today(); // get the next good business day. tomorrow = OCalendar.getNgbd(today); tomorrowStr = OCalendar.formatJd(tomorrow); // set server date to next business date Util.setCurrentDate(tomorrowStr); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int gas_day = Util.gasDay(); OConsole.oprint("\nSystem Gas Day " + OCalendar.formatJd(gas_day)); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table schema_tbl=null; try { schema_tbl = Util.getTableDefInTable("ab_tran"); schema_tbl.viewTable(); schema_tbl.destroy(); } catch (OException e) { throw new OException("Unable to load table defintion " + e.getMessage()); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table all_table_defs; all_table_defs = Util.getAllTableDefInTable(); all_table_defs.viewTable(); all_table_defs.destroy(); return; } }
```

## Provenance

Embedded pages: `Util.html`, `Util_1.html`
