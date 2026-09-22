# Rate

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Rate extends java.lang.Object`

This class contains methods related to scheduling rates. This include importing and updating scheduling rates.

## Constructors

### `Rate`

```java
public Rate()
```

No description documented.

## Methods

### `checkPPA`

```java
public static int checkPPA(int query_id, ODateTime earliest_dt, ODateTime latest_dt) throws OException
```

This function will take a list of tran_nums and a date range and check if any of the nominations associated with each transaction needs repricing due to a rate change. If so, the transaction is refreshed and saved. The only transactions that have a chance to be repriced are those that have start/maturity dates that overlap with the earliest/latest date arguments. Prerequisites: Create a query id that will contain a list of tran_nums in column 1. Security: Gas Scheduling must be licensed and ADMIN_MGR_RATE_DEF_MODULE (2975) will need to be enabled. If a Prior Period Adjustment is needed, ADMIN_MGR_RATE_DEF_PPA (3013) will need to be enabled. GUI: Indirectly, in Admin/Energy Administration/Rate Definitions, when a rate is changed whose start date is earlier than today. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - id of query that contains a list of transactions to be examined.
- earliest_dt - earliest date of rate changes to consider.
- latest_dt - latest date of rate changes to consider.

**Throws**
- OException

**AvsFunction:** NOM_RatePPACheck

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime first_dt, last_dt; int query_id, ret; first_dt = ODateTime.strToDateTime("01/01/03"); last_dt = ODateTime.strToDateTime("04/01/03"); query_id = Query.run("your_query_name_here"); ret = Rate.checkPPA(query_id, first_dt, last_dt); if (ret <= 0){ OConsole.oprint("\nError\n"); } first_dt.destroy(); last_dt.destroy(); } }

### `exportRateData`

```java
public static int exportRateData(java.lang.String filename) throws OException
```

Exports Rate Definition data from cache to a flat file. Rate Definition data consists of data from the following database tables: location_group, pipeline_season, provider_charge_type, rate_definition, and rate_schedule. Security: ADMIN_MGR_RATE_DEF_MODULE 2975 GUI: Admin Mgr / Energy Administration / Rate Definitions / File -> Export. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - contains the fully-qualified path name of the file to be exported to. The file will be in .csv format as created by exportDataToFile ().

**Throws**
- OException

**AvsFunction:** RATE_ExportRateData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Rate.exportRateData("D:/RateDef.csv") == 1){ OConsole.oprint("\nSuccessful Export of Rate Data"); } else { OConsole.oprint("\nNot able to export rate data"); } } }

### `exportStaticData`

```java
public static int exportStaticData(java.lang.String filename) throws OException
```

Exports Rate Definition Static data from cache to a flat file. Rate Definition Static data consists of data from the following tables: nom_cut_code, nom_tran_type, season, settlement_group, and std_charge_type. Security: ADMIN_MGR_RATE_DEF_MODULE 2975 GUI: Admin Mgr / Energy Administration / Rate Definitions / Static Data / <table selection> / File -> Export. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - contains the fully-qualified path name of the file to be exported to. The file will be in .csv format as created by exportDataToFile ().

**Throws**
- OException

**AvsFunction:** RATE_ExportStaticData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Rate.exportStaticData("D:/RateDefStatic.csv") == 1){ OConsole.oprint("\nSuccessful Export of Static Data"); } else { OConsole.oprint("\nNot able to export static data"); } } }

### `exportRateScheduleDataToTable`

```java
public static Table exportRateScheduleDataToTable() throws OException
```

This function can be used whenever there is a need to export Rate Schedule Data (from the "rate_schedule" table) to a table. The column types and values are consistent with the "rate_schedule" table in the system. n/a MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RATE_ExportRateScheduleDataToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table rateSchTbl; String errMsg; rateSchTbl = Rate.exportRateScheduleDataToTable(); if (rateSchTbl == Util.NULL_TABLE){ errMsg = DBUserTable.dbRetrieveErrorInfo(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Exporting> Rate Schedule Data"); //error(errMsg); Util.exitFail(); } } }

### `importRateData`

```java
public static int importRateData(java.lang.String filename, Table results) throws OException
```

Imports Rate Definition data from a flat file, validates it, saves it to the database, and invalidates any system rate caches. If an imported rate record already exists, the existing record will be updated; Otherwise, a new rate record will be created. Import affects the following database tables: location_group, pipeline_season, provider_charge_type, rate_definition, and rate_schedule. Security: ADMIN_MGR_RATE_DEF_MODULE 2975 ADMIN_MGR_RATE_DEF_SAVE 2976 GUI: Admin Mgr / Energy Administration / Rate Definitions / File -> Import. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - contains the fully-qualified path name of the file to be imported. The fill will be a .csv file in the format created by exportRateData ().
- results - a user-supplied table that, upon return, will contain 1 row with the following integer columns indicating what occurred during the import: 'processed', 'accepts', 'rejects', and 'warnings'.

**Throws**
- OException

**AvsFunction:** RATE_ImportRateData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblTemp; int retval; tblTemp = Table.tableNew(); retval = Rate.importRateData("D:/RateDefinitions.csv",tblTemp); tblTemp.destroy(); } }

### `importStaticData`

```java
public static int importStaticData(java.lang.String filename, Table results) throws OException
```

Imports Rate Definition Static data from a flat file, validates it, saves it to the database, and invalidates any system rate caches. If an imported static record already exists, it will be updated; Otherwise, a new record will be created. Import affects the following tables: nom_cut_code, nom_tran_type, season, settlement_group, and std_charge_type. Security: ADMIN_MGR_RATE_DEF_MODULE 2975 ADMIN_MGR_RATE_DEF_SAVE 2976 GUI: Admin Mgr / Energy Administration / Rate Definitions / Static Data / <table selection> / File -> Import. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - contains the fully-qualified path name of the file to be imported. The file will be a .csv file in the format created by exportStaticData ().
- results - a user-supplied table that, upon return, will contain 1 row with the following integer columns indicating what occurred during the import: 'processed', 'accepts', 'rejects', and 'warnings'.

**Throws**
- OException

**AvsFunction:** RATE_ImportStaticData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblTemp; int retval; tblTemp = Table.tableNew(); retval = Rate.importStaticData("D:/RateDefinitionsStatic.csv",tblTemp); tblTemp.destroy(); } }

### `importRateScheduleDataFromTable`

```java
public static int importRateScheduleDataFromTable( Table rateSchTable) throws OException
```

This function will import Rate Schedule Data into the "rate_schedule" table from a table. This function can be used when data is needed to be imported into the "rate_schedule" table. The input table parameter expected is a table whose column names are consistent with the "rate_schedule" table, however the column types is expected to be strings. The data intended to be imported should be string representation of the values. For columns that store referential information (i.e pipeline_id, service_type_id, charge_basis_id, currency_id), the referential id or the actual name (meaning the pipeline name, service_type_name, etc..) can be placed in the referential column. The function will convert each column to the appropriate data type, and for referential columns the id will be verified, if the id cannot be located "0" will be placed as the value. If the values in the referential column contain the name, then the id will be retrieved based on the name provided, if name is not found, "0" will be placed in the field. N/A MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rateSchTable - The input table parameter expected is a table whose column names are consistent with the "rate_schedule" table, however the column types is expected to be strings. The data intended to be imported should be string representation of the values. For columns that store referential information (i.e pipeline_id, service_type_id, charge_basis_id, currency_id), the values with in the import table can be either the referential id or the actual name (meaning the pipleline name, service_type_name, etc..) can be placed in the referential column.

**Throws**
- OException

**AvsFunction:** RATE_ImportRateSchDataFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table prepRateSchTbl; int ret, row = 1; String errMsg, currCellValue = ""; //Creates a "rate_schedule" table which has the same columns on the system prepRateSchTbl = Table.tableNew("rate_schedules"); prepRateSchTbl.addCol("rate_schedule_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("sched_name", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("sched_description", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("pipeline_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("service_type_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("charge_basis_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("currency_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("effective_start_date", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("effective_end_date", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("personnel_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("last_update", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("version_num", COL_TYPE_ENUM.COL_STRING); //Add 1 row prepRateSchTbl.addRow(); //NOTE: The "rate_schedule_id" and "last_update" column are not set. This is because the // system will automatically assign appropriate values to these fields. The // "sched_name" and "sched_description" are required field prepRateSchTbl.setString("sched_name", row, "Test_Rate1"); prepRateSchTbl.setString("sched_description", row, "Testing rate imports"); //For the referential columns below the actual id or name could be used prepRateSchTbl.setString("pipeline_id", row, "pipeline1"); // pipline name prepRateSchTbl.setString("service_type_id", row, "testService1"); //service name prepRateSchTbl.setString("charge_basis_id", row, "testCharge1"); //charge basis name prepRateSchTbl.setString("personnel_id", row, "1002"); //actual personnel id //--End of referential columns prepRateSchTbl.setString("effective_start_date", row, currCellValue); prepRateSchTbl.setString("effective_end_date", row, currCellValue); prepRateSchTbl.setString("version_num", row, currCellValue); //Import Rate Schedule data ret = Rate.importRateScheduleDataFromTable(prepRateSchTbl); if (ret == OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ prepRateSchTbl.destroy(); errMsg = DBUserTable.dbRetrieveErrorInfo(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Importing> Rate Schedule Data"); //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } else if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ prepRateSchTbl.destroy(); errMsg = "Importing> Rate Schedule Data: Unknown error -> " + ret; //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }

### `scheduleRepricing`

```java
public static int scheduleRepricing(int query_id, ODateTime earliest_dt, ODateTime latest_dt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int , the id in the query result table whose results are the tran_nums to store.
- earliest_dt - date range latest_dt - date range
- latest_dt -

**Throws**
- OException

**AvsFunction:** RATE_ScheduleRepricing

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }

### `scheduleRepricing`

```java
public static int scheduleRepricing(int query_id, ODateTime earliest_dt, ODateTime latest_dt, int reason) throws OException
```

This will insert the tran_num associated with the given query_id into the ab_reprice_deal_detail table and if necessary the ab_reprice_deal table for later repricing with repriceScheduledDeals . Applies to versions 70R6 and 80R2+ (OpenJVS Function only) Can be used repeatedly ahead of a call to repriceScheduledDeals to schedule repricing of deals to be done later. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int , the id in the query result table whose results are the tran_nums to store.
- earliest_dt - date range latest_dt - date range
- latest_dt -
- reason - int , a value of AB_DEAL_REPRICING_REASON_nnn, optional, if ommited AB_DEAL_REPRICING_REASON_UNKNOWN (0) is used.

**Throws**
- OException

**AvsFunction:** RATE_ScheduleRepricing

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRepricing(qid, start_date, end_date, 0); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }

### `repriceScheduledDeals`

```java
public static int repriceScheduledDeals(int query_id) throws OException
```

This will reprice and incrementally save the transactions whose tran_num associated with the given query_id. Also, if the tran_number is in the ab_reprice_deal_detail table and the ab_reprice_deal table their status will be updated, or records removed on success. Applies to versions 70R6 and 80R2+ (OpenJVS Function only) Can be used reprice deals that have been effected by changes to tax or other rates, but not repriced yet. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int , the id in the query result table whose results are the tran_nums to reprice.

**Throws**
- OException

**AvsFunction:** RATE_RepriceScheduledDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); qid = Query.run("My Query"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }

### `repriceScheduledDeals`

```java
public static int repriceScheduledDeals(int query_id, int reprice_reason) throws OException
```

This will reprice and incrementally save the transactions whose tran_num associated with the given query_id. Also, if the tran_number is in the ab_reprice_deal_detail table and the ab_reprice_deal table their status will be updated, or records removed on success. Applies to versions 70R6 and 80R2+ (OpenJVS Function only) Can be used reprice deals that have been effected by changes to tax or other rates, but not repriced yet. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int , the id in the query result table whose results are the tran_nums to reprice.
- reprice_reason - int , what change in prices is causing a reprice, current supported values are 1 (tax change) and 2(rate change).

**Throws**
- OException

**AvsFunction:** RATE_RepriceScheduledDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); qid = Query.run("My Query"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid,2); start_date.destroy(); end_date.destroy(); } }

### `scheduleRecomputeFuel`

```java
public static int scheduleRecomputeFuel(int query_id, ODateTime earliest_dt, ODateTime latest_dt) throws OException
```

This will insert the tran_num associated with the given query_id into the ab_reprice_deal_detail table and if necessary the ab_reprice_deal table for later modification with recomputeFuelScheduledDeals . Applies to versions V92+ (OpenJVS Function only) Can be used repeatedly ahead of a call to recomputeFuelScheduledDeals to schedule revision of deals so they will refect new fuel rates, to be done later. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int, the id in the query result table whose results are the tran_nums to store.
- earliest_dt - date range
- latest_dt - date range

**Throws**
- OException

**AvsFunction:** RATE_ScheduleRecomputeFuel

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRecomputeFuel(qid, start_date, end_date); // do stuff Rate.recomputeFuelScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }

### `recomputeFuelScheduledDeals`

```java
public static int recomputeFuelScheduledDeals(int query_id) throws OException
```

This will update the fuel and incrementally save the transactions whose tran_num is associated with the given query_id. Also, if the tran_number is in the ab_reprice_deal_detail table and the ab_reprice_deal table the status will be updated, or record removed on success. Applies to versions 92+ (OpenJVS Function only) Can be used recompute fuel on deals that have been affected by changes to the rate schedule. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - int, the id in the query result table whose results are the tran_nums to reprice.

**Throws**
- OException

**AvsFunction:** RATE_RecomputeFuelScheduledDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRecomputeFuel(qid, start_date, end_date); // do stuff Rate.recomputeFuelScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }

### `valueAdjSchedRecomputeNow`

```java
public static int valueAdjSchedRecomputeNow() throws OException
```

This function does one of two possible location adjustment updates. It can (default) recompute deferred location adjustment updates (to database table gas_phys_val_adj_sched) for Locations due to Rate/User Defined Path (UDP) changes as seen in the entries for locations in database table vadj_sp_loc_sched_recompute. Or it can recompute location adjustments for UDPs (to database table value_adjustment_udp). For this second option, it is necessary to first call scheduleRecomputeLocationValueAdjustments so that entries are inserted to the recompute table. NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED on success, an error code such as OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException may be thrown, usually in the case of a database error.

**AvsFunction:** value_adj_sched_recompute_now

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int numRows; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { Rate.valueAdjSchedRecomputeNow(); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); } } } // end execute } // end class RecomputeSample

### `valueAdjSchedRecomputeNow`

```java
public static int valueAdjSchedRecomputeNow(int location_or_udp_qid) throws OException
```

This function does one of two possible location adjustment updates. It can (default) recompute deferred location adjustment updates (to database table gas_phys_val_adj_sched) for Locations due to Rate/User Defined Path (UDP) changes as seen in the entries for locations in database table vadj_sp_loc_sched_recompute. Or it can recompute location adjustments for UDPs (to database table value_adjustment_udp). For this second option, it is necessary to first call scheduleRecomputeLocationValueAdjustments so that entries are inserted to the recompute table. NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for updates to database table gas_phys_val_adj_sched. When changing a Rate or UDP (User Defined Path), it is possible to defer updates to this table, which will cause insertions to database table vadj_sp_loc_sched_recompute. Supply a query ID for a set of locations that need recomputing (as seen in the recompute table) here. Alternatively, supply a query ID for a set of UDPs to have their location adjustments updated (based on current nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. For this option it is first necessary to schedule updates for UDPs (inserting entries to vadj_sp_loc_sched_recompute) via a call to scheduleRecomputeLocationValueAdjustments. If the default (-1) is used, all (possibly filtered by recompute_reason) locations (or UDPs if is_udp_qid = 1) that are in the recompute table will be recomputed.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED on success, an error code such as OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException may be thrown, usually in the case of a database error.

**AvsFunction:** value_adj_sched_recompute_now

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); Rate.valueAdjSchedRecomputeNow(locationQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class RecomputeSample

### `valueAdjSchedRecomputeNow`

```java
public static int valueAdjSchedRecomputeNow(int location_or_udp_qid, VADJ_SP_LOC_SCHED_RC_REASON recompute_reason) throws OException
```

This function does one of two possible location adjustment updates. It can (default) recompute deferred location adjustment updates (to database table gas_phys_val_adj_sched) for Locations due to Rate/User Defined Path (UDP) changes as seen in the entries for locations in database table vadj_sp_loc_sched_recompute. Or it can recompute location adjustments for UDPs (to database table value_adjustment_udp). For this second option, it is necessary to first call scheduleRecomputeLocationValueAdjustments so that entries are inserted to the recompute table. NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for updates to database table gas_phys_val_adj_sched. When changing a Rate or UDP (User Defined Path), it is possible to defer updates to this table, which will cause insertions to database table vadj_sp_loc_sched_recompute. Supply a query ID for a set of locations that need recomputing (as seen in the recompute table) here. Alternatively, supply a query ID for a set of UDPs to have their location adjustments updated (based on current nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. For this option it is first necessary to schedule updates for UDPs (inserting entries to vadj_sp_loc_sched_recompute) via a call to scheduleRecomputeLocationValueAdjustments. If the default (-1) is used, all (possibly filtered by recompute_reason) locations (or UDPs if is_udp_qid = 1) that are in the recompute table will be recomputed.
- recompute_reason - If set to a value other than the default (-1), the only location adjustments that will be recomputed will be those that needed to be recomputed for the reason given. (e.g. VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE will only recompute the location adjustments that are out-of-date because a rate changed)

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED on success, an error code such as OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException may be thrown, usually in the case of a database error.

**AvsFunction:** value_adj_sched_recompute_now

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously when a rate was changed. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, // VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE = 0 "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0 and recompute_reason = 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); // User wants to recompute only locations affected by a rate change. recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE; Rate.valueAdjSchedRecomputeNow(locationQid, recomputeReason); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class RecomputeSample

### `valueAdjSchedRecomputeNow`

```java
public static int valueAdjSchedRecomputeNow(int location_or_udp_qid, VADJ_SP_LOC_SCHED_RC_REASON recompute_reason, int is_udp_qid) throws OException
```

This function does one of two possible location adjustment updates. It can (default) recompute deferred location adjustment updates (to database table gas_phys_val_adj_sched) for Locations due to Rate/User Defined Path (UDP) changes as seen in the entries for locations in database table vadj_sp_loc_sched_recompute. Or it can recompute location adjustments for UDPs (to database table value_adjustment_udp). For this second option, it is necessary to first call scheduleRecomputeLocationValueAdjustments so that entries are inserted to the recompute table. NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for updates to database table gas_phys_val_adj_sched. When changing a Rate or UDP (User Defined Path), it is possible to defer updates to this table, which will cause insertions to database table vadj_sp_loc_sched_recompute. Supply a query ID for a set of locations that need recomputing (as seen in the recompute table) here. Alternatively, supply a query ID for a set of UDPs to have their location adjustments updated (based on current nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. For this option it is first necessary to schedule updates for UDPs (inserting entries to vadj_sp_loc_sched_recompute) via a call to scheduleRecomputeLocationValueAdjustments. If the default (-1) is used, all (possibly filtered by recompute_reason) locations (or UDPs if is_udp_qid = 1) that are in the recompute table will be recomputed.
- recompute_reason - If set to a value other than the default (-1), the only location adjustments that will be recomputed will be those that needed to be recomputed for the reason given. (e.g. VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE will only recompute the location adjustments that are out-of-date because a rate changed)
- is_udp_qid - Indicates if the recompute is for Locations (updates to database table gas_phys_val_adj) which is the default (0) or if the recompute (1) is for UDPs (User Defined Path - updates to database table value_adjustment_udp). Also indicates, therefore, if a query ID supplied for location_or_udp_qid corresponds to a set of Locations or a set of UDPs.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED on success, an error code such as OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - OException may be thrown, usually in the case of a database error.

**AvsFunction:** value_adj_sched_recompute_now

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, schedPathQid = 0, isUdpQid, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table locationTbl, schedPathTable; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously when a rate was changed. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, // VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE = 0 "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0 and recompute_reason = 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); // User wants to recompute only locations affected by a rate change. recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE; isUdpQid = 0; Rate.valueAdjSchedRecomputeNow(locationQid, recomputeReason, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } try { // User wants to recompute the location adjustments for a set of UDPs. schedPathTable = Table.tableNew("UDPs to Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_ANY; isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid, recomputeReason); Rate.valueAdjSchedRecomputeNow(schedPathQid, recomputeReason, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class RecomputeSample

### `getUdpRates`

```java
public static Table getUdpRates(int sched_path_id, int start_jd, int end_jd) throws OException
```

This function will generate UDP rate detail by segment

**Parameters**
- sched_path_id - The unique identifier associated to a User Defined Path.
- start_jd - The start date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the Start Date passed in the API is before the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the Start Date is specified as a date after the first of a calendar / production month, the API will treat it as being the first day of the month specified.
- end_jd - The end date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the End Date passed in the API is after the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the End Date is specified as a date before the last day of a calendar / production month, the API will treat it as being the last day of the month specified.

**Returns:** A table containing UDP rate detail by segment

**Throws**
- OException - OException will be thrown under any error condition.

**AvsFunction:** RATE_GetUdpRates

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }

### `getUdpRates`

```java
public static Table getUdpRates(int sched_path_id, int start_jd, int end_jd, int sched_path_seq_id) throws OException
```

This function will generate UDP rate detail by segment

**Parameters**
- sched_path_id - The unique identifier associated to a User Defined Path.
- start_jd - The start date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the Start Date passed in the API is before the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the Start Date is specified as a date after the first of a calendar / production month, the API will treat it as being the first day of the month specified.
- end_jd - The end date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the End Date passed in the API is after the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the End Date is specified as a date before the last day of a calendar / production month, the API will treat it as being the last day of the month specified.
- sched_path_seq_id - Optional value needed to specify a specific segment in the path.

**Returns:** A table containing UDP rate detail by segment

**Throws**
- OException - OException will be thrown under any error condition.

**AvsFunction:** RATE_GetUdpRates

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }

### `getUdpRates`

```java
public static Table getUdpRates(int sched_path_id, int start_jd, int end_jd, int sched_path_seq_id, int sched_path_segment_num) throws OException
```

This function will generate UDP rate detail by segment

**Parameters**
- sched_path_id - The unique identifier associated to a User Defined Path.
- start_jd - The start date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the Start Date passed in the API is before the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the Start Date is specified as a date after the first of a calendar / production month, the API will treat it as being the first day of the month specified.
- end_jd - The end date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the End Date passed in the API is after the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the End Date is specified as a date before the last day of a calendar / production month, the API will treat it as being the last day of the month specified.
- sched_path_seq_id - Optional value needed to specify a specific segment in the path.
- sched_path_segment_num - The segment number for the Path ID. This is optional to allow the user to return all or a specific segment of the UDP.

**Returns:** A table containing UDP rate detail by segment

**Throws**
- OException - OException will be thrown under any error condition.

**AvsFunction:** RATE_GetUdpRates

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; int sched_path_segment_num = 0; // 0-based index rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id, sched_path_segment_num); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }

### `getUdpRates`

```java
public static Table getUdpRates(int sched_path_id, int start_jd, int end_jd, int sched_path_seq_id, int sched_path_segment_num, int receipt_location_id) throws OException
```

This function will generate UDP rate detail by segment MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- sched_path_id - The unique identifier associated to a User Defined Path.
- start_jd - The start date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the Start Date passed in the API is before the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the Start Date is specified as a date after the first of a calendar / production month, the API will treat it as being the first day of the month specified.
- end_jd - The end date for which we want to return rate data. The data that is returned should be governed by the UDP effective dates. If the End Date passed in the API is after the UDP effective date, no data should be returned for the month(s) outside of the effective range. If the End Date is specified as a date before the last day of a calendar / production month, the API will treat it as being the last day of the month specified.
- sched_path_seq_id - Optional value needed to specify a specific segment in the path.
- sched_path_segment_num - The segment number for the Path ID. This is optional to allow the user to return all or a specific segment of the UDP.
- receipt_location_id - Optional, except when the UDP starts with a location group rather than at a specific location. In this case, the receipt location for the first segment would be ambiguous, and must be specified.

**Returns:** A table containing UDP rate detail by segment

**Throws**
- OException - OException will be thrown under any error condition.

**AvsFunction:** RATE_GetUdpRates

**Example:** package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; int sched_path_segment_num = 0; // 0-based index int receipt_location_id = 40003; // only necessary when UDP starts at a location group rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id, sched_path_segment_num, receipt_location_id); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }

### `updateTransportPricingComponentsForDeals`

```java
public static int updateTransportPricingComponentsForDeals(int rate_schedule, ODateTime start_date, ODateTime end_date) throws OException
```

The function updates deals that have transport pricing components with the same rate schedule as the first paramater. Pricing records that overlap the start and end date are updated. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- rate_schedule - Rate schedule ID
- start_date - Start Date
- end_date - End Date

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. Other integer value on failure.

**Throws**
- OException

**AvsFunction:** RATE_UpdateTransportPricingComponentsForDeals

**Example:** int rateSchedule = 20009; ODateTime startDT = ODateTime.dtNew(); ODateTime endDT = ODateTime.dtNew(); startDT.setDate( ODateTime.strDateTimeToDate("01-Jan-2009") ); endDT.setDate( ODateTime.strDateTimeToDate("31-Jan-2009") ); int retval = Rate.updateTransportPricingComponentsForDeals(rateSchedule, startDT, endDT); startDT.destroy(); endDT.destroy();

### `getVadjUpdatedRates`

```java
public static Table getVadjUpdatedRates( Table location_table) throws OException
```

This function will check if any of the locations that are passed in have location adjustments that changed. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- location_table - Table of location ids.

**Returns:** A table containing the changed location adjustments will be returned on success. On failure, a null table will be returned.

**Throws**
- OException

**AvsFunction:** RATE_GetVadjUpdatedRates

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { Table locationTbl = null; Table results = null; try { // Get changed location adjustments for any location with a udp locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select location_id from gas_phys_location where loc_adj_udp != 0"); results = Rate.getVadjUpdatedRates(locationTbl); if ( null != results ) results.viewTable(); } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { if ( null != results ) results.destroy(); locationTbl.destroy(); } } }

### `scheduleRecomputeLocationValueAdjustments`

```java
public static OLF_RETURN_CODE scheduleRecomputeLocationValueAdjustments(int location_or_udp_qid) throws OException
```

This will insert entries to the database table vadj_sp_loc_sched_recompute for either Location IDs (database table gas_phys_val_adj_sched) or UDP (User Defined Path) IDs (database table value_adjustment_udp) so that value adjustment updates can later be done via a call to valueAdjSchedRecomputeNow. If there are tiered rates, as nomination quantities change on pipelines, the tier to fall into can change, causing a need to update value adjustments which can be done by scheduling updates (and then recomputing via valueAdjSchedRecomputeNow). NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for eventual updates to database table gas_phys_val_adj_sched. This schedules a recompute by inserting to database table vadj_sp_loc_sched_recompute. Alternatively, supply a query ID for a set of UDPs (User Defined Path) to have their location adjustments eventually updated (based on later nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. The insertions to vadj_sp_loc_sched_recompute in this case will have a sched_path_id and zero for location_id.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED if successful, otherwise an error code such as OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException may be thrown, usually in the case of a database error. Another possibility is if is_udp_qid is 1 and the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is off. Or if location_or_udp_qid is <= 0.

**AvsFunction:** RATE_ScheduleRecomputeLocationValueAdjustments

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; Table locIDTable; try { locIDTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(locIDTable, "select distinct location_id from gas_phys_location"); numRows = locIDTable.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locIDTable, 1); Rate.scheduleRecomputeLocationValueAdjustments(locationQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locIDTable.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class ScheduleRecomputeSample

### `scheduleRecomputeLocationValueAdjustments`

```java
public static OLF_RETURN_CODE scheduleRecomputeLocationValueAdjustments(int location_or_udp_qid, int is_udp_qid) throws OException
```

This will insert entries to the database table vadj_sp_loc_sched_recompute for either Location IDs (database table gas_phys_val_adj_sched) or UDP (User Defined Path) IDs (database table value_adjustment_udp) so that value adjustment updates can later be done via a call to valueAdjSchedRecomputeNow. If there are tiered rates, as nomination quantities change on pipelines, the tier to fall into can change, causing a need to update value adjustments which can be done by scheduling updates (and then recomputing via valueAdjSchedRecomputeNow). NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for eventual updates to database table gas_phys_val_adj_sched. This schedules a recompute by inserting to database table vadj_sp_loc_sched_recompute. Alternatively, supply a query ID for a set of UDPs (User Defined Path) to have their location adjustments eventually updated (based on later nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. The insertions to vadj_sp_loc_sched_recompute in this case will have a sched_path_id and zero for location_id.
- is_udp_qid - Specifies if the query ID supplied for location_udp_or_qid is for UDP IDs. By default, this is zero, indicating that the query ID is for Location IDs.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED if successful, otherwise an error code such as OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException may be thrown, usually in the case of a database error. Another possibility is if is_udp_qid is 1 and the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is off. Or if location_or_udp_qid is <= 0.

**AvsFunction:** RATE_ScheduleRecomputeLocationValueAdjustments

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int schedPathQid = 0, isUdpQid, numRows; Table schedPathTable; try { schedPathTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class ScheduleRecomputeSample

### `scheduleRecomputeLocationValueAdjustments`

```java
public static OLF_RETURN_CODE scheduleRecomputeLocationValueAdjustments(int location_or_udp_qid, int is_udp_qid, VADJ_SP_LOC_SCHED_RC_REASON recompute_reason) throws OException
```

This will insert entries to the database table vadj_sp_loc_sched_recompute for either Location IDs (database table gas_phys_val_adj_sched) or UDP (User Defined Path) IDs (database table value_adjustment_udp) so that value adjustment updates can later be done via a call to valueAdjSchedRecomputeNow. If there are tiered rates, as nomination quantities change on pipelines, the tier to fall into can change, causing a need to update value adjustments which can be done by scheduling updates (and then recomputing via valueAdjSchedRecomputeNow). NOTE: For UDPs, this function is only relevant if the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is on (True). If it's not on, the call will fail if is_udp_qid = 1. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No.

**Parameters**
- location_or_udp_qid - Query ID for a set of either Location IDs or UDP (User Defined Path) IDs. Locations are for eventual updates to database table gas_phys_val_adj_sched. This schedules a recompute by inserting to database table vadj_sp_loc_sched_recompute. Alternatively, supply a query ID for a set of UDPs (User Defined Path) to have their location adjustments eventually updated (based on later nomination quantities on pipelines which affect tiered rates) in database table value_adjustment_udp. The insertions to vadj_sp_loc_sched_recompute in this case will have a sched_path_id and zero for location_id.
- is_udp_qid - Specifies if the query ID supplied for location_udp_or_qid is for UDP IDs. By default, this is zero, indicating that the query ID is for Location IDs.
- recompute_reason - If set to a value other than the default (-1 corresponding to VADJ_SP_LOC_SCHED_RC_REASON_ANY), specifices the reason for scheduling the recompute, 0 for VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE or 1 for VADJ_SP_LOC_SCHED_RC_REASON_UDP_CHANGE.

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED if successful, otherwise an error code such as OLF_RETURN_APP_FAILURE.

**Throws**
- OException - OException may be thrown, usually in the case of a database error. Another possibility is if is_udp_qid is 1 and the environment variable AB_USE_NON_OPERATIONAL_UDP_FOR_LOCATION_ADJUSTMENT is off. Or if location_or_udp_qid is <= 0.

**AvsFunction:** RATE_ScheduleRecomputeLocationValueAdjustments

**Example:** package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int schedPathQid = 0, isUdpQid, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table schedPathTable; try { schedPathTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_ANY; isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid, recomputeReason); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class ScheduleRecomputeSample

### `energyRepriceDeals`

```java
public static OLF_RETURN_CODE energyRepriceDeals() throws OException
```

Reprice deals with the reason: AB_DEAL_REPRICING_REASON_ENERGY_CONVERSION ASSOCIATED_GUI_PROCESS: Energy Conversion window Menu: File / Update Pending Trans MINIMUM_SYSTEM_VERSION: V14

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED if successful, otherwise an error code such as OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** RATE_EnergyRepriceDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Rate.energyRepriceDeals(); } }

### `scheduleEnergyReprice`

```java
public static OLF_RETURN_CODE scheduleEnergyReprice(int query_id, ODateTime earliest_dt, ODateTime latest_dt) throws OException
```

This will insert the tran_num associated with the given query_id into the ab_reprice_deal_detail table and the ab_reprice_deal table. These deals will be repriced when energyRepriceDeals is called MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - the id in the query result table whose results are the tran_nums to store
- earliest_dt - earliest date range
- latest_dt - latest date range

**Returns:** An OLF_RETURN_CODE, OLF_RETURN_SUCCEED if successful, otherwise an error code such as OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** RATE_ScheduleEnergyReprice

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id = 0; ODateTime start_date, end_date; Table t_query_id = null; int tran_num = 27007; start_date = ODateTime.strToDateTime("08/01/2011"); end_date = ODateTime.dtNew(); end_date.setDate(0); end_date.setTime(0); t_query_id = Table.tableNew(); t_query_id.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t_query_id.addRow(); t_query_id.setInt(1, 1, tran_num); query_id = Query.tableQueryInsert(t_query_id, 1); Rate.scheduleEnergyReprice(query_id, start_date, end_date); EnergyReprice(); start_date.destroy(); end_date.destroy(); if (query_id != 0) Query.clear(query_id); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime first_dt, last_dt; int query_id, ret; first_dt = ODateTime.strToDateTime("01/01/03"); last_dt = ODateTime.strToDateTime("04/01/03"); query_id = Query.run("your_query_name_here"); ret = Rate.checkPPA(query_id, first_dt, last_dt); if (ret <= 0){ OConsole.oprint("\nError\n"); } first_dt.destroy(); last_dt.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Rate.exportRateData("D:/RateDef.csv") == 1){ OConsole.oprint("\nSuccessful Export of Rate Data"); } else { OConsole.oprint("\nNot able to export rate data"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Rate.exportStaticData("D:/RateDefStatic.csv") == 1){ OConsole.oprint("\nSuccessful Export of Static Data"); } else { OConsole.oprint("\nNot able to export static data"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table rateSchTbl; String errMsg; rateSchTbl = Rate.exportRateScheduleDataToTable(); if (rateSchTbl == Util.NULL_TABLE){ errMsg = DBUserTable.dbRetrieveErrorInfo(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Exporting> Rate Schedule Data"); //error(errMsg); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblTemp; int retval; tblTemp = Table.tableNew(); retval = Rate.importRateData("D:/RateDefinitions.csv",tblTemp); tblTemp.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblTemp; int retval; tblTemp = Table.tableNew(); retval = Rate.importStaticData("D:/RateDefinitionsStatic.csv",tblTemp); tblTemp.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table prepRateSchTbl; int ret, row = 1; String errMsg, currCellValue = ""; //Creates a "rate_schedule" table which has the same columns on the system prepRateSchTbl = Table.tableNew("rate_schedules"); prepRateSchTbl.addCol("rate_schedule_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("sched_name", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("sched_description", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("pipeline_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("service_type_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("charge_basis_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("currency_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("effective_start_date", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("effective_end_date", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("personnel_id", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("last_update", COL_TYPE_ENUM.COL_STRING); prepRateSchTbl.addCol("version_num", COL_TYPE_ENUM.COL_STRING); //Add 1 row prepRateSchTbl.addRow(); //NOTE: The "rate_schedule_id" and "last_update" column are not set. This is because the // system will automatically assign appropriate values to these fields. The // "sched_name" and "sched_description" are required field prepRateSchTbl.setString("sched_name", row, "Test_Rate1"); prepRateSchTbl.setString("sched_description", row, "Testing rate imports"); //For the referential columns below the actual id or name could be used prepRateSchTbl.setString("pipeline_id", row, "pipeline1"); // pipline name prepRateSchTbl.setString("service_type_id", row, "testService1"); //service name prepRateSchTbl.setString("charge_basis_id", row, "testCharge1"); //charge basis name prepRateSchTbl.setString("personnel_id", row, "1002"); //actual personnel id //--End of referential columns prepRateSchTbl.setString("effective_start_date", row, currCellValue); prepRateSchTbl.setString("effective_end_date", row, currCellValue); prepRateSchTbl.setString("version_num", row, currCellValue); //Import Rate Schedule data ret = Rate.importRateScheduleDataFromTable(prepRateSchTbl); if (ret == OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ prepRateSchTbl.destroy(); errMsg = DBUserTable.dbRetrieveErrorInfo(OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(), "Importing> Rate Schedule Data"); //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } else if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ prepRateSchTbl.destroy(); errMsg = "Importing> Rate Schedule Data: Unknown error -> " + ret; //error_proc(errMsg, OC_REQUEST_STATUS_ENUM.OC_STATUS_FAILURE_CANNOT_PROCESS_METHOD); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRepricing(qid, start_date, end_date, 0); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); qid = Query.run("My Query"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); qid = Query.run("My Query"); Rate.scheduleRepricing(qid, start_date, end_date); // do stuff Rate.repriceScheduledDeals (qid,2); start_date.destroy(); end_date.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid = 0; ODateTime start_date, end_date; start_date = ODateTime.strToDateTime ("-1fom"); end_date = ODateTime.strToDateTime ("1lom"); Rate.scheduleRecomputeFuel(qid, start_date, end_date); // do stuff Rate.recomputeFuelScheduledDeals (qid); start_date.destroy(); end_date.destroy(); } }
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int numRows; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { Rate.valueAdjSchedRecomputeNow(); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); } } } // end execute } // end class RecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); Rate.valueAdjSchedRecomputeNow(locationQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class RecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table locationTbl; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously when a rate was changed. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, // VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE = 0 "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0 and recompute_reason = 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); // User wants to recompute only locations affected by a rate change. recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE; Rate.valueAdjSchedRecomputeNow(locationQid, recomputeReason); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class RecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, schedPathQid = 0, isUdpQid, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table locationTbl, schedPathTable; try { // User wants to recompute a set of locations that have had their location adjustments updates deferred previously when a rate was changed. locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, // VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE = 0 "select distinct location_id from vadj_sp_loc_sched_recompute where location_id > 0 and recompute_reason = 0"); numRows = locationTbl.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locationTbl, 1); // User wants to recompute only locations affected by a rate change. recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_RATE_CHANGE; isUdpQid = 0; Rate.valueAdjSchedRecomputeNow(locationQid, recomputeReason, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locationTbl.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } try { // User wants to recompute the location adjustments for a set of UDPs. schedPathTable = Table.tableNew("UDPs to Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_ANY; isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid, recomputeReason); Rate.valueAdjSchedRecomputeNow(schedPathQid, recomputeReason, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class RecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }
```

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }
```

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; int sched_path_segment_num = 0; // 0-based index rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id, sched_path_segment_num); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }
```

```java
package com.customer.samples; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Rate; import com.olf.openjvs.Table; public class GetUdpRatesSample implements IScript { public void execute(IContainerContext context) throws OException { Table rateTable = null; try { int sched_path_id = 20010; int start_jd = OCalendar.parseString("01-Jan-07"); int end_jd = OCalendar.parseString("01-Feb-12"); int sched_path_seq_id = 20011; int sched_path_segment_num = 0; // 0-based index int receipt_location_id = 40003; // only necessary when UDP starts at a location group rateTable = Rate.getUdpRates(sched_path_id, start_jd, end_jd, sched_path_seq_id, sched_path_segment_num, receipt_location_id); if (null != rateTable) rateTable.viewTable(); } catch (OException e) { OConsole.oprint("\n" + e.getMessage() + "\n"); } finally { if (null != rateTable) rateTable.destroy(); } } }
```

```java
int rateSchedule = 20009; ODateTime startDT = ODateTime.dtNew(); ODateTime endDT = ODateTime.dtNew(); startDT.setDate( ODateTime.strDateTimeToDate("01-Jan-2009") ); endDT.setDate( ODateTime.strDateTimeToDate("31-Jan-2009") ); int retval = Rate.updateTransportPricingComponentsForDeals(rateSchedule, startDT, endDT); startDT.destroy(); endDT.destroy();
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; public class RecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { Table locationTbl = null; Table results = null; try { // Get changed location adjustments for any location with a udp locationTbl = Table.tableNew("Locations to Recompute"); DBaseTable.execISql(locationTbl, "select location_id from gas_phys_location where loc_adj_udp != 0"); results = Rate.getVadjUpdatedRates(locationTbl); if ( null != results ) results.viewTable(); } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { if ( null != results ) results.destroy(); locationTbl.destroy(); } } }
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int locationQid = 0, numRows; Table locIDTable; try { locIDTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(locIDTable, "select distinct location_id from gas_phys_location"); numRows = locIDTable.getNumRows(); if (numRows > 0) { locationQid = Query.tableQueryInsert(locIDTable, 1); Rate.scheduleRecomputeLocationValueAdjustments(locationQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { locIDTable.destroy(); if (locationQid > 0) { Query.clear(locationQid); } } } // end execute } // end class ScheduleRecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int schedPathQid = 0, isUdpQid, numRows; Table schedPathTable; try { schedPathTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class ScheduleRecomputeSample
```

```java
package com.customer.samples; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Rate; import com.olf.openjvs.enums.VADJ_SP_LOC_SCHED_RC_REASON; public class ScheduleRecomputeSample implements IScript { public void execute(IContainerContext context) throws OException { int schedPathQid = 0, isUdpQid, numRows; VADJ_SP_LOC_SCHED_RC_REASON recomputeReason; Table schedPathTable; try { schedPathTable = Table.tableNew("UDPs to Schedule Recompute"); DBaseTable.execISql(schedPathTable, "select distinct sched_path_id from sched_path"); numRows = schedPathTable.getNumRows(); if (numRows > 0) { schedPathQid = Query.tableQueryInsert(schedPathTable, 1); recomputeReason = VADJ_SP_LOC_SCHED_RC_REASON.VADJ_SP_LOC_SCHED_RC_REASON_ANY; isUdpQid = 1; Rate.scheduleRecomputeLocationValueAdjustments(schedPathQid, isUdpQid, recomputeReason); } } catch (OException e) { OConsole.oprint(e.getMessage()); } finally { schedPathTable.destroy(); if (schedPathQid > 0) { Query.clear(schedPathQid); } } } // end execute } // end class ScheduleRecomputeSample
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Rate.energyRepriceDeals(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id = 0; ODateTime start_date, end_date; Table t_query_id = null; int tran_num = 27007; start_date = ODateTime.strToDateTime("08/01/2011"); end_date = ODateTime.dtNew(); end_date.setDate(0); end_date.setTime(0); t_query_id = Table.tableNew(); t_query_id.addCol("tran_num", COL_TYPE_ENUM.COL_INT); t_query_id.addRow(); t_query_id.setInt(1, 1, tran_num); query_id = Query.tableQueryInsert(t_query_id, 1); Rate.scheduleEnergyReprice(query_id, start_date, end_date); EnergyReprice(); start_date.destroy(); end_date.destroy(); if (query_id != 0) Query.clear(query_id); } }
```

## Provenance

Embedded pages: `Rate.html`, `Rate_1.html`
