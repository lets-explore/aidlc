# OpService

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class OpService extends java.lang.Object`

This class contains methods for the Operations Services functionality in Endur/Findur.

## Constructors

### `OpService`

```java
public OpService()
```

No description documented.

## Methods

### `retrieveNumTrans`

```java
public static int retrieveNumTrans() throws OException
```

Used in pre-processing scripts run from the Operations Services Manager. Retrieves the number of transactions ready to be processed by the script. To be used only in pre-processing scripts executed via the Operations Services Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** Retrieve_Num_Trans

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Pre-process script to suppress view and OConsole.oprint tickets Transaction tran; int retval, numTrans; //Retrieve number of tran waiting to be processed numTrans = OpService.retrieveNumTrans(); // Loop through the number of transactions ready to be processed. // Suppress print and view tickets for (int i = 1; i <= numTrans; i++) { tran = OpService.retrieveOriginalTran(i); retval = tran.suppressPrintTicket(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuppress #" + i + " Print Ticket Successful"); } else { OConsole.oprint("\nSuppress #" + i + " Print Ticket Failed"); } retval = tran.suppressViewTicket(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuppress #" + i + " View Ticket Successful"); } else { OConsole.oprint("\nSuppress #" + i + " View Ticket Failed"); } tran.destroy(); } } }

### `retrieveTran`

```java
public static Transaction retrieveTran(int i) throws OException
```

Used in Credit, Risk and/or Pre-Process scripts. Returns a pointer to the memory location of the specified transaction. NOTE: The pointer returned is to a copy of the transaction being processed. To modify a deal in a pre-process script, the function retrieveOriginalTran () should be used. In addition, fields related to the holding instrument may not be accessible from the transaction pointer returned by retrieveTran (). In this case, the retrieveOriginalTran () function should also be used. NOTE: The pointer returned is to a copy of the transaction being processed. To modify a deal in a pre-process script, the function retrieveOriginalTran () should be used. The pointer retrieved by this function should not be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - Index into a Transaction Array.

**Throws**
- OException

**AvsFunction:** Retrieve_Tran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //$Header: /cvs/master/olf/otk/otk_jf/OpService.doc.xml,v 1.18.4.3 2015/03/02 16:40:11 nkurland Exp $ // Pre-Processing Script // This script will block transactions currently being processed if // previously ran Post-Processing script has not succeeded for these transactions Table log_detail, tran_table; int num_trans; Transaction tran; num_trans = OpService.retrieveNumTrans(); if (num_trans < 1){ Util.exitFail(); } tran_table = Table.tableNew("trans"); tran_table.addCol("item_num", COL_TYPE_ENUM.COL_INT); // get all the transactions being processed for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); tran_table.setInt(1, tran_table.addRow(), tran.getTranNum()); } // if any of the transactions exist in the op_services_log_detail table // then previous Post Processing run has not succeeded for these transactions log_detail = Table.tableNew("log_detail"); DBaseTable.loadFromDbWithWhatWhere(log_detail, "op_services_log_detail", tran_table, "*", "defn_id > 0"); if (log_detail.getNumRows() > 0){ OpService.serviceFail("Unable to modify the deal(s) - previous Post Processing Script has not succeeded", 0); } tran_table.destroy(); log_detail.destroy(); } }

### `retrieveOriginalTran`

```java
public static Transaction retrieveOriginalTran(int i) throws OException
```

This function is typically used in Operation Service pre-process script that need to modify a transaction before it is booked. Returns a pointer to the memory location of the specified transaction. This function should only be used in operation services when the pre-process script needs to modify the transaction in memory before it is processed. Pre-process scripts that perform validation only should use the retrieveTran () function. In addition, the function may be used in a credit or risk deal script to obtain certain fields off of a holding instrument that are not accessible from the transaction pointer returned by retrieveTran (). The transaction should not be modified in a credit or risk deal script. To be used only in pre-processing scripts executed via the Operations Services Manager. The pointer retrieved by this function should not be destroyed. Note (in V53 (and earlier versions): When attempting to change deals with this function (as demonstrated in the example script below), it is necessary to set the AB_PREPROCESS_DEAL_MODIFY environment variable to true (in the runscript). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - The transaction id of the transaction pointer needed.

**Throws**
- OException

**AvsFunction:** Retrieve_Original_Tran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_count; Transaction tran_ptr; Instrument ins_ptr; Table tran_table; int ins_sub_type; Table reset_table; int row; int rfis_date; tran_count = OpService.retrieveNumTrans(); for (int i = 1; i <= tran_count; i++){ tran_ptr = OpService.retrieveOriginalTran(i); ins_ptr = tran_ptr.getInsFromTran(); tran_table = ins_ptr.tranToTable(); ins_sub_type = tran_table.getInt("ins_sub_type", 1); if (ins_sub_type == INS_SUB_TYPE.ltp_efp.toInt()){ reset_table = ins_ptr.resetToTable(); row = reset_table.findInt("param_seq_num", 1, SEARCH_ENUM.FIRST_IN_GROUP); if (row > 0){ rfis_date = reset_table.getInt("ristart_date", row); reset_table.setInt("reset_date", row, rfis_date); Instrument.tableToReset(reset_table, ins_ptr); } reset_table.destroy(); } } } }

### `startMonitoring`

```java
public static int startMonitoring(java.lang.String exposure_definition_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name -

**Throws**
- OException

**AvsFunction:** OPSERVICE_StartMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop operation service monitoring during eod processing OpService.stopMonitoring("TradeLogging"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Restart operation service monitoring after eod processing OpService.startMonitoring("TradeLogging"); } }

### `startMonitoring`

```java
public static int startMonitoring(java.lang.String exposure_definition_name, int seq_num) throws OException
```

This function starts monitoring the given operation service definition. This function would typically be used to restart monitoring a definition that may have been stopped (with stopMonitoring ()) during end-of-day processing. Monitoring can be started from the Operations Manager -> Services -> Operation Services screen. This function behaves differently, depending on whether it is pre- or post-V60. Versions V53R2 and below: This function RESTARTs monitoring: 1. STOP the exposure definition currently monitored 2. START monitoring the exposure definition Versions V60 and above: There is no restart; monitoring is continuous. As such, it will not stop monitoring an already monitored exposure definition. To explicitly restart monitoring of an exposure definition, stopMonitoring and startMonitoring should be used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - OPSERVICE definition to start monitoring.
- seq_num - sequence number representing the order that operation services will be run.

**Throws**
- OException

**AvsFunction:** OPSERVICE_StartMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int seq_num = 0; // Stop operation service monitoring during eod processing OpService.stopMonitoring("TradeLogging"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Restart operation service monitoring after eod processing OpService.startMonitoring("TradeLogging", seq_num); } }

### `stopMonitoring`

```java
public static int stopMonitoring(java.lang.String exposure_definition_name) throws OException
```

This function stops monitoring the given operation service definition. This function would typically be used to stop monitoring a definition during end-of-day processing, as monitoring services may hinder performance. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - operation service definition to stop monitoring.

**Throws**
- OException

**AvsFunction:** OPSERVICE_StopMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop operation service monitoring during eod processing OpService.stopMonitoring("TradeLogging"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Restart operation service monitoring after eod processing OpService.startMonitoring("TradeLogging"); } }

### `suspendMonitoring`

```java
public static int suspendMonitoring() throws OException
```

This function temporarily suspends all operation service monitoring for the current script execution. Monitoring will be resumed when either resumeMonitoring () is called or the script terminates. This function would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. Security Privilege 983 is required. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** OPSERVICE_SuspendMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend operation services during deal import OpService.suspendMonitoring(); // Call Deal Import Script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume operation services after deal import OpService.resumeMonitoring(); } }

### `resumeMonitoring`

```java
public static void resumeMonitoring() throws OException
```

This function resumes all operation service monitoring for the current script execution. Monitoring may have been suspended with the suspendMonitoring () call, which would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. If monitoring is suspended throughout the execution of the script, then this call is optional, as the monitoring will automatically be resumed upon the execution of the next script. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** OPSERVICE_ResumeMonitoring

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend operation service monitoring during deal import OpService.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume operation service monitoring after deal import OpService.resumeMonitoring(); } }

### `setIncomplete`

```java
public static int setIncomplete(int item_num) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. This function allows the Post Processing script to set the log status of an item (or group of items) to Incomplete instead of the default status of Completed. Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- item_num - specifies an item number that needs to be set with an Incomplete status. If set to 0, all the items currently being processed by the Post Process script will be saved to the databese with a status of Incomplete.

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetIncomplete

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; int ret; tran_num = 24556; ret = OpService.setIncomplete(tran_num); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `setComplete`

```java
public static int setComplete(java.lang.String log_id) throws OException
```

During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. This function allows an outside script (after Post Processing was completed) to set the log status of an item (or group of items) to the status of Completed. Must have an entry in op_services_log_detail DB table which is an indication that the item(s) does not have a Completed status. GUI: V53 and above only: Status can be set for any item(s) in op_services_log_detail DB table from the Operation Services Log Viewer. (OpsMgr->Operation Services->Misc SubMenu->Op Services Log Viewer) Use Set Log Status push button to enable. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_id - should be in the "run_id[.defn_id][.item_num]" format where run_id, defn_id, item_num should correspond to the fields in a op_services_log_detail table. defn_id and item_num are optional and will restrict the number of items processed.

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetComplete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 , -97 // user_data2 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }

### `getLogId`

```java
public static java.lang.String getLogId(int item_num) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows the user to obtain a log_id string (in "run_id.defn_id[.item_num]" format) of an item (or group of items) during a Post Process run in order to access it later after Post Processing is done. Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- item_num - specifies an item number which the log_id needs. If set to 0, get the log_id for all items in this defn_id.

**Throws**
- OException

**AvsFunction:** OPSERVICE_GetLogId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str = OpService.getLogId(24438); OConsole.oprint("\nLogId = " + str + "\n"); } }

### `setUserFieldsByItem`

```java
public static int setUserFieldsByItem(int item_num, int user_data1, int user_data2) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows Post Processing script to set the user data fields for an item (or group of items). Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- item_num - specify an item number that needs the user fields to be set. If set to 0, all the items currently being processed by the Post Process script will be saved to the database with the specified user fields.
- user_data1 - user specified integer data
- user_data2 - user specified integer data

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetUserFieldsByItem

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; int ret; tran_num = 24556; ret = OpService.setUserFieldsByItem(tran_num, 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `setUserFieldsByLogId`

```java
public static int setUserFieldsByLogId(java.lang.String log_id, int user_data1, int user_data2) throws OException
```

During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows an outside script (after Post Processing was completed) to set the user fields of an item (or group of items). Must have an entry in op_services_log_detail DB table which is an indication that the item(s) do not have Completed status. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_id - should be in the "run_id[.defn_id][.item_num]" format where run_id, defn_id, item_num should correspond to the fields in a op_services_log_detail table. defn_id and item_num are optional and will restrict the number of items processed.
- user_data1 - user specified integer data
- user_data2 - user specified integer data

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetUserFieldsByLogId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = OpService.setUserFieldsByLogId("20198.20129", 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `setUserFieldByLogId`

```java
public static int setUserFieldByLogId(java.lang.String log_id, int user_data_field_num, int user_data) throws OException
```

During Post Processing, all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows an outside script (after Post Processing was completed) to set a SINGLE user field (as opposed to setUserFieldByLogId for ALL user fields) of an item (or group of items). Must have an entry in op_services_log_detail DB table which is an indication that the item(s) do not have Completed status. Context: Should be used Operation Services Post Process scripts only MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_id - should be in the "run_id[.defn_id][.item_num]" format where run_id, defn_id, item_num should correspond to the fields in a op_services_log_detail table. defn_id and item_num are optional and will restrict the number of items processed.
- user_data_field_num - which one of the user field is being set
- user_data - user specified integer data

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetUserFieldByLogId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = OpService.setUserFieldByLogId("20198.20129", 1, 100); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `getLogFields`

```java
public static int getLogFields(java.lang.String log_id, Table return_data) throws OException
```

During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows an outside script (after Post Processing was completed) to retrieve fields from a DB table op_services_log_detail for an item (or group of items). The return_data table will be populated with the DB fields. Must have an entry in op_services_log_detail DB table which is an indication that the item(s) do not have Completed status. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_id - should be in the "run_id[.defn_id][.item_num]" format where run_id, defn_id, item_num should correspond to the fields in a op_services_log_detail table. defn_id and item_num are optional and will restrict the number of items processed.
- return_data - valid empty table

**Throws**
- OException

**AvsFunction:** OPSERVICE_GetLogFields

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_data; int ret; user_data = Table.tableNew(); ret = OpService.getLogFields("20198.20012.20345", user_data); user_data.viewTable(); } }

### `loadPostProcessingLog`

```java
public static int loadPostProcessingLog( Table log_table, Table param_table) throws OException
```

All current op_services_log_detail entries (this table doesn't contain any successfully completed post-processing entries) can be loaded by using this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_table - empty valid table
- param_table - a one row table with the list of parameters

**Throws**
- OException

**AvsFunction:** OPSERVICE_LoadPostProcessingLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use this script to process unprocessed Operation Services entries - one re-run per item // The script should be used when entries for a given definition DO NOT HAVE THE SAME log status // THIS IS A TEMPLATE SCRIPT; Needs to be modified, DO NOT USE AS IS // ***Specify initial parameters *** // time in Math.min (3 days = 4320) which represents entries that are too old for processing int stale_event_time = 4320; // time in Math.min (5 Math.min minimum) which represents minimum time between an item having a status // of Needs to Run and a request for Running int min_process_time = 5; // Number of requests (items) to process at a given run (oldest first), if set to 0 - process all int chunk_size = 3; // Service Type int op_service_type = 0; // ********************************* int ret, row, num_rows, status; Table all = Table.tableNew("ALL"); // used for TABLE_Destroy() on exit Table param_table; Table log_table; all.addCol("t", COL_TYPE_ENUM.COL_TABLE); // Put initial parameters in the parameter table param_table = create_table("Param", 0, all); param_table.addCol("op_service_type", COL_TYPE_ENUM.COL_INT); param_table.addCol("stale_event_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("min_process_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("chunk_size", COL_TYPE_ENUM.COL_INT); param_table.addCol("by_defn", COL_TYPE_ENUM.COL_INT); // 0 for this script row = param_table.addRow(); param_table.setInt("op_service_type", row, op_service_type); param_table.setInt("stale_event_time", row, stale_event_time); param_table.setInt("min_process_time", row, min_process_time); param_table.setInt("chunk_size", row, chunk_size); // Load all unprocessed entries for a given op_service_type based on initial parameters // The number of rows in this table will be equal to chunk_size log_table = create_table("PostProcessLog", 0, all); ret = OpService.loadPostProcessingLog(log_table, param_table); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ cleanup_and_exit(all, ret); } // Process entries based on status num_rows = log_table.getNumRows(); for (row = 1; row <= num_rows; row++){ status = log_table.getInt("log_status", row); if (status == 1){ // Needs To Run ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 2){ // Running // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 4){ // Failed // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } } cleanup_and_exit(all, ret); } Table create_table(String name, int sub_table, Table all) throws OException { Table new_table; // sub_table flag will be set when the table created will be part of another table (besides all) new_table = Table.tableNew(name); if (sub_table == 0){ all.setTable(1, all.addRow(), new_table); } return new_table; } void cleanup_and_exit(Table all, int ret) throws OException { all.destroy(); if (ret!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `runPostProcess`

```java
public static int runPostProcess(int op_service_type, Table log_table, int row, Table table) throws OException
```

Use this function to process unprocessed Operation Services entries located in op_services_log_detail DB table. Use loadPostProcessingLog to load log_detail table. GUI Counterpart: for V53 and above only: Post Processing can be re-run for any item(s) in op_services_log_detail DB table from the Operation Services Log Viewer. (OpsMgr->Operation Services->Misc SubMenu->Op Services Log Viewer). Use Run Post Process pushbutton to do it. Table of items needed to be processed MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- op_service_type - Operation Services Type
- log_table -
- row - Row number from log_detail table - function is called for each row in log_detail table
- table - script dependent, See Standard operation services scripts - OPS_PostProcessMonitor.mls or OPS_PostProcessMonitorByDefn.mls for more information

**Throws**
- OException

**AvsFunction:** OPSERVICE_RunPostProcess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use this script to process unprocessed Operation Services entries - one re-run per item // The script should be used when entries for a given definition DO NOT HAVE THE SAME log status // THIS IS A TEMPLATE SCRIPT; Needs to be modified, DO NOT USE AS IS // ***Specify initial parameters *** // time in Math.min (3 days = 4320) which represents entries that are too old for processing int stale_event_time = 4320; // time in Math.min (5 Math.min minimum) which represents minimum time between an item having a status // of Needs to Run and a request for Running int min_process_time = 5; // Number of requests (items) to process at a given run (oldest first), if set to 0 - process all int chunk_size = 3; // Service Type int op_service_type = 0; // ********************************* int ret, row, num_rows, status; Table all = Table.tableNew("ALL"); // used for TABLE_Destroy() on exit Table param_table; Table log_table; all.addCol("t", COL_TYPE_ENUM.COL_TABLE); // Put initial parameters in the parameter table param_table = create_table("Param", 0, all); param_table.addCol("op_service_type", COL_TYPE_ENUM.COL_INT); param_table.addCol("stale_event_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("min_process_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("chunk_size", COL_TYPE_ENUM.COL_INT); param_table.addCol("by_defn", COL_TYPE_ENUM.COL_INT); // 0 for this script row = param_table.addRow(); param_table.setInt("op_service_type", row, op_service_type); param_table.setInt("stale_event_time", row, stale_event_time); param_table.setInt("min_process_time", row, min_process_time); param_table.setInt("chunk_size", row, chunk_size); // Load all unprocessed entries for a given op_service_type based on initial parameters // The number of rows in this table will be equal to chunk_size log_table = create_table("PostProcessLog", 0, all); ret = OpService.loadPostProcessingLog(log_table, param_table); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ cleanup_and_exit(all, ret); } // Process entries based on status num_rows = log_table.getNumRows(); for (row = 1; row <= num_rows; row++){ status = log_table.getInt("log_status", row); if (status == 1){ // Needs To Run ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 2){ // Running // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 4){ // Failed // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } } cleanup_and_exit(all, ret); } Table create_table(String name, int sub_table, Table all) throws OException { Table new_table; // sub_table flag will be set when the table created will be part of another table (besides all) new_table = Table.tableNew(name); if (sub_table == 0){ all.setTable(1, all.addRow(), new_table); } return new_table; } void cleanup_and_exit(Table all, int ret) throws OException { all.destroy(); if (ret!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `postProcessWait`

```java
public static void postProcessWait(int service_type, int timeout) throws OException
```

This function will return when either all post-process operation service scripts have run for a given service type, or the specified timeout elapses. The SHM_USR_TABLES_ENUM.OPS_SERVICE_TYPE_TABLE reference table contains all valid service types. This function would be used, for example, if an OpenJVS script was booking deals that would force "trading type" operation service scripts to run, and script couldn't continue until the post-process scripts have run. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_type - operation service type
- timeout - maximum time to wait (in seconds)

**Throws**
- OException

**AvsFunction:** OPSERVICE_PostProcessWait

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int tran_num; Transaction tran; int service_type; int timeout; tran_num = argt.getInt("tran_num", 1); // tran num set in param script try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); tran.destroy(); Util.exitFail(); } service_type = 0; // trading service type timeout = 5; // wait for maximum of 5 seconds OpService.postProcessWait(service_type, timeout); // Continue with script ... } }

### `addCustomLogEntry`

```java
public static int addCustomLogEntry( Table argt_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt_table -

**Throws**
- OException

**AvsFunction:** OPSERVICE_AddCustomLogEntry

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }

### `addCustomLogEntry`

```java
public static int addCustomLogEntry( Table argt_table, int user_data1) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt_table -
- user_data1 -

**Throws**
- OException

**AvsFunction:** OPSERVICE_AddCustomLogEntry

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }

### `addCustomLogEntry`

```java
public static int addCustomLogEntry( Table argt_table, int user_data1, int user_data2) throws OException
```

This function is used to add an entry in the Operation Services Log File as an OPS_SERVICE_TYPE_CUSTOM entry. The argument table and user data fields are saved as part of the record. The argument table is saved as a blob. This function allows any script to log an entry in log table and use other available OPSEERVICE functions to guarantee the run of the Operation Service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt_table - This is a table that is saved and can be later retrieved to provide data required to re-run a Operation Service pre or post process. user_data1 and user_data2 are integer values that can be set to any integer value to mark the entry uniquely.
- user_data1 -
- user_data2 -

**Throws**
- OException

**AvsFunction:** OPSERVICE_AddCustomLogEntry

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 , -97 // user_data2 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }

### `retrieveCustomLogEntryArgTable`

```java
public static Table retrieveCustomLogEntryArgTable(int op_services_run_id) throws OException
```

This function is used to retrieve a table of data from an entry in the Operation Services Log File (op_service_log and op_service_log_detail tables) that were saved with an OPS_SERVICE_TYPE_CUSTOM_RUN service_type (-2). This function allows any script to retrieve an entry in log table and re-run a custom Operation Service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- op_services_run_id - The unique id (run_id column of the op_service_log tables) that was returned by the addCustomLogEntry when the entry was saved to the database or any entry that was saved to the log tables with an OPS_SERVICE_TYPE_CUSTOM_RUN (-2) in the service_type column of the op_service_detail table.

**Throws**
- OException

**AvsFunction:** OPSERVICE_RetrieveCustomLogEntryArgTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 , -97 // user_data2 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }

### `createAllTranProcessTable`

```java
public static Table createAllTranProcessTable() throws OException
```

This function is used to retrieve a list of tran arrays to be processed. This function is needed by the Validation process of the Power Scheduling module. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** OPSERVICE_CreateAllTranProcessTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows; Table all_tran_process_table = OpService.createAllTranProcessTable(); all_tran_process_table = OpService.createAllTranProcessTable(); num_rows = all_tran_process_table.getNumRows(); } }

### `loadServicesInfo`

```java
public static Table loadServicesInfo(int op_services_run_id) throws OException
```

Retrieves Operation Services info blob from a database and converts into a table that holds all pre-process, post-process, credit, risk, rtpe defs executed. NONE MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- op_services_run_id - int , unique id from op_services_log database table

**Throws**
- OException

**AvsFunction:** OPSERVICE_LoadServicesInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table log_blob_table; int op_services_run_id = 20213; log_blob_table = OpService.loadServicesInfo(op_services_run_id); log_blob_table.viewTable(); log_blob_table.destroy(); } }

### `serviceFail`

```java
public static void serviceFail(java.lang.String msg, int allow_override) throws OException
```

This function is used to fail an operation services pre-process script. The message parameter is prompted to the user and if the allow_override flag is set, the user will have the option to continue processing, overriding the failure. If the 'Allow Override' box is checked on the Operation Service Definition screen and 'Follow Rule Settings' selected in the 'Advanced Options' column then the allow_override flag parameter of this method will be ignored. MINIMUM_SYSTEM_VERSION: V82R1 SPECIFIC_CONTEXT: Function can only be used in Operation Services pre-processing scripts.

**Parameters**
- msg - The message to be displayed in the pop-up window
- allow_override - 0=Cannot override failure. 1=Can override failure (for looping)

**Throws**
- OException

**AvsFunction:** OPS_Service_Fail

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Pre-Process script that checks if reference field is set //before booking deal. Fails if not set. Transaction tran; Instrument ins; int num_trans; num_trans = OpService.retrieveNumTrans(); for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); ins = tran.getInsFromTran(); if (Str.isEmpty(ins.getReference()) == 1){ OpService.serviceFail("Transaction reference field is not set.\n", 0); break; } } } }

### `serviceFailCheckAll`

```java
public static void serviceFailCheckAll(java.lang.String msg, int allow_override) throws OException
```

This function is used to fail an operation services pre-process script, but allow any other operation services pre-process scripts to run so the user can know all operation service definitions that would have failed. A given message is prompted and if the allow_override flag is set, the user will have the option to continue processing, overriding the failure. This function can only be used in Operation Services pre-processing scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- msg - The message to be displayed in the pop-up window
- allow_override - 0=Cannot override failure. 1=Can override failure (for looping)

**Throws**
- OException

**AvsFunction:** OPS_Service_FailCheckAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_trans; Transaction tran; Instrument ins; // Pre-Process script that checks if reference field is set before booking deal. Fails if not set. num_trans = OpService.retrieveNumTrans(); for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); ins = tran.getInsFromTran(); if (Str.isEmpty(ins.getReference()) == 1){ OpService.serviceFailCheckAll("Transaction reference field is not set.\n", 0); break; } } } }

### `tranQuickPreProcessCheck`

```java
public static Table tranQuickPreProcessCheck( Transaction tran) throws OException
```

Performs a pre process check on the transaction and returns a table with the names of the op services that executed. NOTE: Holding or perpetual instruments are not supported. ASSOCIATED_GUI_PROCESS: Quick pre-process checks can also be performed by clicking on the "Pre-Process" button in the deal entry screen (button must be configured to appear in window) or the "Pre-Process" button in the toolbar (toolbar must be configured to show button). MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- tran - A pointer to the transaction in memory for which a quick pre-process check will be performed.

**Returns:** The function returns a table with one row and the following columns: "deal_num" - COL_INT - deal num of transaction "results"- COL_TABLE - results table, present if at least one op service pre-process script was executed. The results table will contain a row for each ops service that executed, and the following columns: "id" - COL_INT - Tran Number "defn_subtype" - COL_INT - Op Service Definition Type "defn_name" - COL_STRING - Op Service Definition Name "status" - COL_STRING - Result of pre-process script: "Pass" or "Fail" "message" - COL_STRING - Error message returned by script. "allow_override" - COL_INT - Flag indicating if override is allowed: 1 or 0.

**Throws**
- OException - OException if failure.

**AvsFunction:** TRAN_QuickPreProcessCheck

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; Transaction tran = Util.NULL_TRAN; int tran_num = 25993; // retrieve a tran pointer to transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } try { results = OpService.tranQuickPreProcessCheck(tran); results.viewTable(); results.destroy(); } catch (OException e){ OConsole.oprint("Failed to run pre-process check on tran " + tran_num + ":\n" + e.getMessage()); tran.destroy(); Util.exitFail(); } tran.destroy(); } }

### `setSuppressProcessing`

```java
public static void setSuppressProcessing(boolean suppress_processing) throws OException
```

setSuppressProcessing: This function is used in Operation Services Pre-Process scripts to instruct the OpenLink service to suppress the processing of the operation. Example: When the function is called in the "View Transaction Input" Operation Service pre-process plugin, it will indicate to the OpenLink service that opening the standard Transaction input GUI should be suppressed because the operation was handled by the pre-process plugin. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- suppress_processing - TRUE (1) or FALSE (0). If TRUE, it instructs the OpenLink service to suppress the processing of current Op Service Operation

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetSuppressProcessing

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OpService.setSuppressProcessing(true); Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); argt.viewTable(); returnt.viewTable(); } }

### `setIncomplete2`

```java
public static int setIncomplete2(long item_num) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. This function allows the Post Processing script to set the log status of an item (or group of items) to Incomplete instead of the default status of Completed. Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- item_num - specifies an item number that needs to be set with an Incomplete status.

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetIncomplete2

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long event_num; int ret; event_num = 2455666554; ret = OpService.setIncomplete(event_num); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `getLogId`

```java
public static java.lang.String getLogId(long item_num) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows the user to obtain a log_id string (in "run_id.defn_id[.item_num]" format) of an item (or group of items) during a Post Process run in order to access it later after Post Processing is done. Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- item_num - specifies an item number which the log_id needs. If set to 0, get the log_id for all items in this defn_id.

**Throws**
- OException

**AvsFunction:** OPSERVICE_GetLogId2

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str = OpService.getLogId(24438); OConsole.oprint("\nLogId = " + str + "\n"); } }

### `setUserFieldsByItem`

```java
public static int setUserFieldsByItem(long item_num, int user_data1, int user_data2) throws OException
```

Only to be used in Op Services Post Process scripts. During Post Processing all items being processed (tran_nums, indexes, personnel, etc.) are logged into the database. The function allows Post Processing script to set the user data fields for an item (or group of items). Only to be used in Op Services Post Process scripts. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- item_num - specify an item number that needs the user fields to be set. If set to 0, all the items currently being processed by the Post Process script will be saved to the database with the specified user fields.
- user_data1 - user specified integer data
- user_data2 - user specified integer data

**Throws**
- OException

**AvsFunction:** OPSERVICE_SetUserFieldsByItem2

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long event_num; int ret; event_num = 24556; ret = OpService.setUserFieldsByItem(event_num, 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }

### `isMonitoringOn`

```java
public static boolean isMonitoringOn(java.lang.String exposure_definition_name) throws OException
```

This method returns whether monitoring is online for the specified Operation Service Definition. ASSOCIATED_GUI_PROCESS: This method corresponds to the Online column in the Operation Services window. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- exposure_definition_name - Operation Service Definiton Name

**Returns:** true is returned if the Operation Service Definition is Online and false otherwise.

**Throws**
- OException - An Exception will be thrown if the specified Operation Service Definition is not valid.

**AvsFunction:** OPSERVICE_IsMonitoringOnByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String opServiceName = "TestOpService"; String monitoring = OpService.isMonitoringOn(opServiceName) ? "on" : "off"; OConsole.oprint("Monitoring for Op Service '" + opServiceName + "' is " + monitoring + ".\n"); } }

### `isMonitoringOn`

```java
public static boolean isMonitoringOn(int exposure_definition_id) throws OException
```

This method returns whether monitoring is online for the specified Operation Service Definition. ASSOCIATED_GUI_PROCESS: This method corresponds to the Online column in the Operation Services window. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- exposure_definition_id - Operation Service Definiton Id

**Returns:** true is returned if the Operation Service Definition is Online and false otherwise.

**Throws**
- OException - An Exception will be thrown if the specified Operation Service Definition is not valid.

**AvsFunction:** OPSERVICE_IsMonitoringOnById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int opServiceId = 20001; String monitoring = OpService.isMonitoringOn(opServiceId) ? "on" : "off"; OConsole.oprint("Monitoring for Op Service '" + opServiceId + "' is " + monitoring + ".\n"); } }

### `setPostProcessActivityFlag`

```java
public static int setPostProcessActivityFlag( OPS_SERVICE_TYPE_ENUM service_type, int item_id, POST_PROCESS_ACTIVITY_ENUM activity_flag) throws OException
```

No description documented.

**Throws**
- OException

### `getPostProcessActivityFlag`

```java
public static POST_PROCESS_ACTIVITY_ENUM getPostProcessActivityFlag( OPS_SERVICE_TYPE_ENUM service_type, int item_id) throws OException
```

No description documented.

**Throws**
- OException

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Pre-process script to suppress view and OConsole.oprint tickets Transaction tran; int retval, numTrans; //Retrieve number of tran waiting to be processed numTrans = OpService.retrieveNumTrans(); // Loop through the number of transactions ready to be processed. // Suppress print and view tickets for (int i = 1; i <= numTrans; i++) { tran = OpService.retrieveOriginalTran(i); retval = tran.suppressPrintTicket(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuppress #" + i + " Print Ticket Successful"); } else { OConsole.oprint("\nSuppress #" + i + " Print Ticket Failed"); } retval = tran.suppressViewTicket(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuppress #" + i + " View Ticket Successful"); } else { OConsole.oprint("\nSuppress #" + i + " View Ticket Failed"); } tran.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //$Header: /cvs/master/olf/otk/otk_jf/OpService.doc.xml,v 1.18.4.3 2015/03/02 16:40:11 nkurland Exp $ // Pre-Processing Script // This script will block transactions currently being processed if // previously ran Post-Processing script has not succeeded for these transactions Table log_detail, tran_table; int num_trans; Transaction tran; num_trans = OpService.retrieveNumTrans(); if (num_trans < 1){ Util.exitFail(); } tran_table = Table.tableNew("trans"); tran_table.addCol("item_num", COL_TYPE_ENUM.COL_INT); // get all the transactions being processed for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); tran_table.setInt(1, tran_table.addRow(), tran.getTranNum()); } // if any of the transactions exist in the op_services_log_detail table // then previous Post Processing run has not succeeded for these transactions log_detail = Table.tableNew("log_detail"); DBaseTable.loadFromDbWithWhatWhere(log_detail, "op_services_log_detail", tran_table, "*", "defn_id > 0"); if (log_detail.getNumRows() > 0){ OpService.serviceFail("Unable to modify the deal(s) - previous Post Processing Script has not succeeded", 0); } tran_table.destroy(); log_detail.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_count; Transaction tran_ptr; Instrument ins_ptr; Table tran_table; int ins_sub_type; Table reset_table; int row; int rfis_date; tran_count = OpService.retrieveNumTrans(); for (int i = 1; i <= tran_count; i++){ tran_ptr = OpService.retrieveOriginalTran(i); ins_ptr = tran_ptr.getInsFromTran(); tran_table = ins_ptr.tranToTable(); ins_sub_type = tran_table.getInt("ins_sub_type", 1); if (ins_sub_type == INS_SUB_TYPE.ltp_efp.toInt()){ reset_table = ins_ptr.resetToTable(); row = reset_table.findInt("param_seq_num", 1, SEARCH_ENUM.FIRST_IN_GROUP); if (row > 0){ rfis_date = reset_table.getInt("ristart_date", row); reset_table.setInt("reset_date", row, rfis_date); Instrument.tableToReset(reset_table, ins_ptr); } reset_table.destroy(); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Stop operation service monitoring during eod processing OpService.stopMonitoring("TradeLogging"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Restart operation service monitoring after eod processing OpService.startMonitoring("TradeLogging"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int seq_num = 0; // Stop operation service monitoring during eod processing OpService.stopMonitoring("TradeLogging"); // Call eod processing script Util.runScript("EodProcessingScript", argt, Util.NULL_TABLE); // Restart operation service monitoring after eod processing OpService.startMonitoring("TradeLogging", seq_num); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend operation services during deal import OpService.suspendMonitoring(); // Call Deal Import Script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume operation services after deal import OpService.resumeMonitoring(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; // Suspend operation service monitoring during deal import OpService.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, Util.NULL_TABLE); // Resume operation service monitoring after deal import OpService.resumeMonitoring(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; int ret; tran_num = 24556; ret = OpService.setIncomplete(tran_num); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 , -97 // user_data2 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str = OpService.getLogId(24438); OConsole.oprint("\nLogId = " + str + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; int ret; tran_num = 24556; ret = OpService.setUserFieldsByItem(tran_num, 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = OpService.setUserFieldsByLogId("20198.20129", 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = OpService.setUserFieldByLogId("20198.20129", 1, 100); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_data; int ret; user_data = Table.tableNew(); ret = OpService.getLogFields("20198.20012.20345", user_data); user_data.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Use this script to process unprocessed Operation Services entries - one re-run per item // The script should be used when entries for a given definition DO NOT HAVE THE SAME log status // THIS IS A TEMPLATE SCRIPT; Needs to be modified, DO NOT USE AS IS // ***Specify initial parameters *** // time in Math.min (3 days = 4320) which represents entries that are too old for processing int stale_event_time = 4320; // time in Math.min (5 Math.min minimum) which represents minimum time between an item having a status // of Needs to Run and a request for Running int min_process_time = 5; // Number of requests (items) to process at a given run (oldest first), if set to 0 - process all int chunk_size = 3; // Service Type int op_service_type = 0; // ********************************* int ret, row, num_rows, status; Table all = Table.tableNew("ALL"); // used for TABLE_Destroy() on exit Table param_table; Table log_table; all.addCol("t", COL_TYPE_ENUM.COL_TABLE); // Put initial parameters in the parameter table param_table = create_table("Param", 0, all); param_table.addCol("op_service_type", COL_TYPE_ENUM.COL_INT); param_table.addCol("stale_event_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("min_process_time", COL_TYPE_ENUM.COL_INT); param_table.addCol("chunk_size", COL_TYPE_ENUM.COL_INT); param_table.addCol("by_defn", COL_TYPE_ENUM.COL_INT); // 0 for this script row = param_table.addRow(); param_table.setInt("op_service_type", row, op_service_type); param_table.setInt("stale_event_time", row, stale_event_time); param_table.setInt("min_process_time", row, min_process_time); param_table.setInt("chunk_size", row, chunk_size); // Load all unprocessed entries for a given op_service_type based on initial parameters // The number of rows in this table will be equal to chunk_size log_table = create_table("PostProcessLog", 0, all); ret = OpService.loadPostProcessingLog(log_table, param_table); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ cleanup_and_exit(all, ret); } // Process entries based on status num_rows = log_table.getNumRows(); for (row = 1; row <= num_rows; row++){ status = log_table.getInt("log_status", row); if (status == 1){ // Needs To Run ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 2){ // Running // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } else if (status == 4){ // Failed // Example: set status to NEEDS_TO_RUN (1) and re-run log_table.setInt("log_status", row, 1); ret = OpService.runPostProcess(op_service_type, log_table, row, Util.NULL_TABLE); } } cleanup_and_exit(all, ret); } Table create_table(String name, int sub_table, Table all) throws OException { Table new_table; // sub_table flag will be set when the table created will be part of another table (besides all) new_table = Table.tableNew(name); if (sub_table == 0){ all.setTable(1, all.addRow(), new_table); } return new_table; } void cleanup_and_exit(Table all, int ret) throws OException { all.destroy(); if (ret!= OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; int tran_num; Transaction tran; int service_type; int timeout; tran_num = argt.getInt("tran_num", 1); // tran num set in param script try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } try { tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_NEW); } catch (OException exception){ OConsole.oprint("Insert by status failed."); tran.destroy(); Util.exitFail(); } service_type = 0; // trading service type timeout = 5; // wait for maximum of 5 seconds OpService.postProcessWait(service_type, timeout); // Continue with script ... } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, return_table; int unique_id; String error_String; SQLHandle ssql; ssql = DBMaint.ssqlNew(); table = Table.tableNew("My Table"); table.addCol("integer", COL_TYPE_ENUM.COL_INT); table.addCol("String", COL_TYPE_ENUM.COL_STRING); table.addRow(); table.setInt(1, 1, 15); table.setString(2, 1, "Test String"); // Save table to the databse in the Operation Services Log and retrieve // back the unique id that can be used to reference the entry. unique_id = OpService.addCustomLogEntry(table, -99 // user_data1 ); if (unique_id > 0){ // Retrieve the table that was saved prior and use it to re-run. The unique id // retrieves back the correct table. return_table = OpService.retrieveCustomLogEntryArgTable(unique_id); if (return_table.getInt(1, 1) == 15){ OConsole.oprint("Success!"); return_table.destroy(); } } else { // Errors can be retrieved using the DB_RetrieveErrorInfo func. table.destroy(); error_String = DBMaint.retrieveErrorInfo(ssql, unique_id, "OpenJVS Example Custom Log Entry - "); OConsole.oprint(error_String); Util.exitFail(); } table.destroy(); // Mark the Operation Service as completed. This will move the entry from the // op_service_detail table to the op_service_detail_history and set the status // to completed. Again the unique_id is used to find the proper entry, except // that it must be converted to a String. OpService.setComplete(Str.intToStr(unique_id)); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows; Table all_tran_process_table = OpService.createAllTranProcessTable(); all_tran_process_table = OpService.createAllTranProcessTable(); num_rows = all_tran_process_table.getNumRows(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table log_blob_table; int op_services_run_id = 20213; log_blob_table = OpService.loadServicesInfo(op_services_run_id); log_blob_table.viewTable(); log_blob_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Pre-Process script that checks if reference field is set //before booking deal. Fails if not set. Transaction tran; Instrument ins; int num_trans; num_trans = OpService.retrieveNumTrans(); for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); ins = tran.getInsFromTran(); if (Str.isEmpty(ins.getReference()) == 1){ OpService.serviceFail("Transaction reference field is not set.\n", 0); break; } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_trans; Transaction tran; Instrument ins; // Pre-Process script that checks if reference field is set before booking deal. Fails if not set. num_trans = OpService.retrieveNumTrans(); for (int i = 1; i <= num_trans; i++){ tran = OpService.retrieveTran(i); ins = tran.getInsFromTran(); if (Str.isEmpty(ins.getReference()) == 1){ OpService.serviceFailCheckAll("Transaction reference field is not set.\n", 0); break; } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table results; Transaction tran = Util.NULL_TRAN; int tran_num = 25993; // retrieve a tran pointer to transaction try { tran = Transaction.retrieve(tran_num); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + tran_num); Util.exitFail(); } try { results = OpService.tranQuickPreProcessCheck(tran); results.viewTable(); results.destroy(); } catch (OException e){ OConsole.oprint("Failed to run pre-process check on tran " + tran_num + ":\n" + e.getMessage()); tran.destroy(); Util.exitFail(); } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OpService.setSuppressProcessing(true); Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); argt.viewTable(); returnt.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long event_num; int ret; event_num = 2455666554; ret = OpService.setIncomplete(event_num); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long event_num; int ret; event_num = 24556; ret = OpService.setUserFieldsByItem(event_num, 100, 200); OConsole.oprint("\nRet = " + ret + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { String opServiceName = "TestOpService"; String monitoring = OpService.isMonitoringOn(opServiceName) ? "on" : "off"; OConsole.oprint("Monitoring for Op Service '" + opServiceName + "' is " + monitoring + ".\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { int opServiceId = 20001; String monitoring = OpService.isMonitoringOn(opServiceId) ? "on" : "off"; OConsole.oprint("Monitoring for Op Service '" + opServiceId + "' is " + monitoring + ".\n"); } }
```

## Provenance

Embedded pages: `OpService.html`, `OpService_1.html`
