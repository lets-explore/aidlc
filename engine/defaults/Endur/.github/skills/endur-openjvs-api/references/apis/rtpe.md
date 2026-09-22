# Rtpe

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Rtpe extends java.lang.Object`

This class cotnains methods for interfacing with the RTPE.

## Constructors

### `Rtpe`

```java
public Rtpe()
```

No description documented.

## Methods

### `dataServerBatchInit`

```java
public static int dataServerBatchInit() throws OException
```

This function is meant to be used in the batch script being run for the new Data Server RTP pages. It initializes some data and query's for deals meeting the RTP Exposure Defintions criteria. Modifies the argt table by setting the resultant query id in the QueryId column. If the column does not exist, one is created. Prerequisites: Should only be called from a RTP Data Server Batch Script Context: Part of an RTP script (Data Server page type). MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** 1 on complete

**Throws**
- OException - Exposed to OpenJVS only. If called from a toolkit application, an exception will throw.

**AvsFunction:** RTP_DataServer_Batch_Init

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exposure_def_table, argt; int rtp_defn_id, scriptIsBatch, query_id; argt = context.getArgumentsTable(); exposure_def_table = argt.getTable("rtpe_definition", 1); rtp_defn_id = exposure_def_table.getInt("exp_defn_id", 1); if (rtp_defn_id > 0){ // Determine if Script was as an RTPE deal script or not. if (argt.getInt("incremental", 1) <= 0){ OConsole.oprint("\n--->Script is a batch script.\n"); scriptIsBatch = 1; Rtpe.dataServerBatchInit(); query_id = argt.getInt("QueryId", 1); } } } }

### `dataServerCreateArgTable`

```java
public static int dataServerCreateArgTable( Table argt, int rtp_defn_id) throws OException
```

Creates the argument table required to run a RTP Script. This function is intended to be used with the new Data Server RTP Page Scripts in V90R1 and up. This functions normal use would most likely be in a param script to create the argument table required by the RTP Script. Intended to be used in param scripts to set up the argument table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - Table , The argument table that will be populated.
- rtp_defn_id - int , The Real Time Position definition id to create the argument table off of.

**Returns:** 1 for success -12 for failure

**Throws**
- OException

**AvsFunction:** RTP_DataServer_CreateArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); Rtpe.dataServerCreateArgTable(argt, 21105); } }

### `script`

```java
public static void script() throws OException
```

Function Not Supported. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. This function is typically used in advanced RTPE scripts. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RTPE_Script

**Example:** This function is for internal use only.

### `isRunning`

```java
public static int isRunning(int rtpe_defn_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtpe_defn_id - RTPE definition ID.

**Throws**
- OException

**AvsFunction:** RTPE_IsRunning

**Example:** This function is for internal use only.

### `isRunning`

```java
public static int isRunning(int rtpe_defn_id, int timeout_secs) throws OException
```

This function determines if the RTPE engine associated with the indicated RTPE definition is currently running. If the RTPE engine does not respond within the given timeout period, it is considered not running. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. This function is typically used in advanced RTPE scripts. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtpe_defn_id - RTPE definition ID.
- timeout_secs - Number of seconds to wait before timing out while attempting to contact the RTPE engine. Any value less than 1 second results in a timeout of 1 second.

**Returns:** TRUE if the engine is currently running. FALSE otherwise.

**Throws**
- OException

**AvsFunction:** RTPE_IsRunning

**Example:** This function is for internal use only.

### `sendIncrementalDeals`

```java
public static int sendIncrementalDeals(int qid) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid -

**Throws**
- OException

**AvsFunction:** RTPE_SendIncrementalDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_info, engine_list; int row, qid; script_info = Positions.rtpeCreateIncrementalScriptInfoTable(); engine_list = script_info.getTable("engine_list", 1); row = engine_list.addRow(); engine_list.setInt("engine_id", row, 10000); qid = Query.run("IncrTest"); script_info.setInt("bypass_reval_service", 1, 1); Rtpe.sendIncrementalDeals(qid); } }

### `sendIncrementalDeals`

```java
public static int sendIncrementalDeals(int qid, Table script_info) throws OException
```

This function runs and RTPE incremental process for a given query id. The process will be run only by RTPE engines specified in a provided engine list table stored in script info table This function should only be called from an OpenJVS script MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qid - int , valid transaction query id
- script_info - Table , table container holding list of RTPE engines where incremental updates will run and the flag to bypass Reval Service bypass_reval_service flag is set to 'False' if RTPE script running simulation is desired to run on the grid is set to TRUE if it doesn' need to run on the grid

**Returns:** returns 1 on success and 0 on failure

**Throws**
- OException

**AvsFunction:** RTPE_SendIncrementalDeals

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_info, engine_list; int row, qid; script_info = Positions.rtpeCreateIncrementalScriptInfoTable(); engine_list = script_info.getTable("engine_list", 1); row = engine_list.addRow(); engine_list.setInt("engine_id", row, 10000); qid = Query.run("IncrTest"); script_info.setInt("bypass_reval_service", 1, 1); Rtpe.sendIncrementalDeals(qid, script_info); } }

### `startMonitoring`

```java
public static int startMonitoring(java.lang.String rtpe_definition_name) throws OException
```

This function starts monitoring the given RTPE definition. This function would typically be used to restart monitoring a RTPE definition that may have been stopped (with stopMonitoring ()) during end-of-day processing. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. Security Privilege 3420 is required. Monitoring can be started from the Operations Manager -> Services -> Real Time Position screen. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. This function behaves differently, depending on whether it is pre- or post-V60. Versions V53R2 and below: This function RESTARTs monitoring: 1. STOP the exposure definition currently monitored 2. START monitoring the exposure definition Versions V60 and above: There is no restart; monitoring is continuous. As such, it will not stop monitoring an already monitored exposure definition. To explicitly restart monitoring of an exposure definition, stopMonitoring and startMonitoring should be used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtpe_definition_name - RTPE definition to start monitoring.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** RTPE_StartMonitoring

**Example:** This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Stop RTPE monitoring during eod processing Rtpe.stopMonitoring("Monthly Power Position"); // Call eod processing script Util.runScript("EodProcessingScript", argt, returnt); // Restart RTPE monitoring after eod processing Rtpe.startMonitoring("Monthly Power Position"); } }

### `stopMonitoring`

```java
public static int stopMonitoring(java.lang.String rtpe_definition_name) throws OException
```

This function stops monitoring the given rtpe definition. This function would typically be used to stop monitoring a definition during end-of-day processing, as monitoring services may hinder performance. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. Security Privilege 3420 is required. Monitoring can be stopped from the Operations Manager > Services > Real Time Position screen. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtpe_definition_name - RTPE definition to start monitoring.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** RTPE_StopMonitoring

**Example:** This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Stop RTPE monitoring during eod processing Rtpe.stopMonitoring("Monthly Power Position"); // Call eod processing script Util.runScript("EodProcessingScript", argt, returnt); // Restart RTPE monitoring after eod processing Rtpe.startMonitoring("Monthly Power Position"); } }

### `runBatchTask`

```java
public static int runBatchTask(java.lang.String exposure_definition_name) throws OException
```

This function will restart the batch task on an RTPE Engine server for the given RTPE definition. The batch task is started while the definition remains online. This function could be used in a script job defined in a services manager workflow to schedule the rebatching of RTPE definitions. In V7.0R1 and above the RTPE can ignore the TASK_JOB_STATUS.JOB_ABORTED task status. The only way this status can come in is if either the definition is turned offline, or the runBatchTask function is called while the definition is repeating and waiting. The RTPE definition can be turned offline if executing the OpenJVS function runBatchTask () from another script. Prerequisites: This function will only restart a definition that is online. It will not start monitoring the definition if it is offline. Security: Security privilege 3420 is required. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exposure_definition_name - the name of the online RTPE definition.

**Returns:** 1 - Success 0 - Failure

**Throws**
- OException

**AvsFunction:** RTPE_RunBatchTask

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Rtpe.runBatchTask("GasPosition"); } }

### `suspendMonitoring`

```java
public static int suspendMonitoring() throws OException
```

This function temporarily suspends all real-time position monitoring for the current script execution. Monitoring will be resumed when either resumeMonitoring () is called or the script terminates. This function would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. Security Privilege 3440 is required. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** 1 - success 0 - failure

**Throws**
- OException

**AvsFunction:** RTPE_SuspendMonitoring

**Example:** This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Suspend RTPE monitoring during deal import Rtpe.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, returnt); // Resume RTPE monitoring after deal import Rtpe.resumeMonitoring(); } }

### `resumeMonitoring`

```java
public static void resumeMonitoring() throws OException
```

This function resumes all RTPE monitoring for the current script execution. Monitoring may have been suspended with the suspendMonitoring () call, which would typically be used during end-of-day processing or deal imports, where the execution of these scripts may hinder performance. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. If monitoring is suspended throughout the execution of the script, then this call is optional, as the monitoring will automatically be resumed upon the execution of the next script. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** RTPE_ResumeMonitoring

**Example:** This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Suspend RTPE monitoring during deal import Rtpe.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, returnt); // Resume RTPE monitoring after deal import Rtpe.resumeMonitoring(); } }

### `restartBatch`

```java
public static int restartBatch(java.lang.String defn_name, int force_restart) throws OException
```

This function is for internal use only. This function is not supported. Function restarts a batch for a given RTPE definition that is currently online. If the batch is currently running, then the batch will be restarted only if the force_restart flag is set. This function is for internal use only. Customers should not use it. It is not supported for customers writing their own scripts. Because RTP involves a high degree of coordination and is more complex than typical reports, Open Link does not support clients writing their own RTP scripts or creating their own RTP implementations. Open Link can create new custom RTP reports for clients as an out of scope service. Standard RTP reports are available with each version of Open Link system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- defn_name -
- force_restart -

**Returns:** Function Not Supported.

**Throws**
- OException

**AvsFunction:** RTPE_RestartBatch

**Example:** This function is for internal use only.

### `retrieveMsglogById`

```java
public static Table retrieveMsglogById(int id) throws OException
```

Retrieve the RTPE Message Log given a message id. This would allow the caller to drill down and find the deals associated with a given message id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- id - int , This represents a valid id from the RTPE Message Log in the table named rtpe_message_log

**Returns:** Table - A table pointer with the associated message log for the given message id.

**Throws**
- OException

**AvsFunction:** RTPE_RetrieveMsglogById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table myTable1; myTable1 = Rtpe.retrieveMsglogById(20021); myTable1.viewTable(); } }

### `retrieveMsglogByDateRange`

```java
public static Table retrieveMsglogByDateRange( ODateTime start_dateTime, ODateTime end_dateTime) throws OException
```

Retrieve the RTPE Message Log given a date range. This would allow the called to drill down and find the deals associated with a given date range GUI: Associated RTPE Message Log Viewer Operations Manager -> Services {Tab} -> Real Time Position ->Misc {Menu} -> View RTPE Message Log MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- start_dateTime - ODateTime* , This represents the start date for the range
- end_dateTime - ODateTime* , This represents the end date for the range

**Returns:** Table - A table pointer with the associated message log for the given date range

**Throws**
- OException

**AvsFunction:** RTPE_RetrieveMsglogByDateRange

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table myTable; ODateTime startDT, endDT; startDT = ODateTime.dtNew(); endDT = ODateTime.dtNew(); startDT = ODateTime.strToDateTime("01/11/08 2.00.00pm"); endDT = ODateTime.strToDateTime("01/11/08 6.00.00pm"); myTable = Rtpe.retrieveMsglogByDateRange(startDT,endDT); myTable.viewTable(); } }

### `configUpdate`

```java
public static int configUpdate( Table update_table, Table configs_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- update_table -
- configs_table -

**Throws**
- OException

**AvsFunction:** SCRIPT_RTPE_Update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs); } }

### `configUpdate`

```java
public static int configUpdate( Table update_table, Table configs_table, java.lang.String log_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- update_table -
- configs_table -
- log_file -

**Throws**
- OException

**AvsFunction:** SCRIPT_RTPE_Update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file); } }

### `configUpdate`

```java
public static int configUpdate( Table update_table, Table configs_table, java.lang.String log_file, int full_pathname) throws OException
```

Updates exisiting RTPE configurations, macros and pivots for supported database changes This function is designed for use within the script STD_Upgrade_RTPE_Config and is not supported for use otherwise. Prerequisites: It is recomended, but not required to run Rtpe.requiresConfigUpdate first to elimiate entries in config that will not be effected by update_table Context: The only changes supported by this function are for enabeling existing RTPE scripts that are updated to or across V80(R2) to continue to function as before. Security: Security Privilege 4009 (Save Full Path AFS File) is required to use the option where full_path_flag=1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- update_table - Table , the table containing the changes to be applied; The following columns are required: COL_TYPE_ENUM.COL_STRING "page_name" '*' is a wildcard for all, any other value must be an exact match COL_TYPE_ENUM.COL_INT "sequence_num" for changes of the same pages. COL_TYPE_ENUM.COL_INT "change_type" only RTPE_UPDATE_CHANGE_TYPES.RTPE_UPDATE_COL_NAME_CHANGE, RTPE_UPDATE_CHANGE_TYPES.RTPE_UPDATE_COL_TABLE_CHANGE are supported COL_TYPE_ENUM.COL_STRING "old_table" COL_TYPE_ENUM.COL_STRING "old_column" COL_TYPE_ENUM.COL_STRING "new_table" COL_TYPE_ENUM.COL_STRING "new_column" COL_TYPE_ENUM.COL_INT "table_flags" only RTPE_UPDATE_TABLE_FLAGS.RTPE_UPDATE_TABLE_FLAG_UNCHANGED is supported COL_TYPE_ENUM.COL_INT "change_script" TRUE to alter the OpenJVS script file for the RTPE configuration automatically. Permissions for user to write the OpenJVS script file required. Table configs_table the table containg the configurations to be; COL_TYPE_ENUM.COL_STRING "filename" the full path name to the RTPE configuration, macro or pivot file COL_TYPE_ENUM.COL_INT table_type the type of file at filename. One of: RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE, RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_PIVOT_TABLE or RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_MACRO_TABLE log_file; optional, defaults to STD_Update_RTPE_Configs.log. The name of the AFS file where the log table is stored. NULL_string will cause the log table to not be used.
- configs_table -
- log_file -
- full_pathname - int , 0. For use with log_file see retrieveTable and saveTable , for definition and security requirements.

**Returns:** total number of changes made

**Throws**
- OException

**AvsFunction:** SCRIPT_RTPE_Update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file, 0); } }

### `requiresConfigUpdate`

```java
public static int requiresConfigUpdate( Table update_table, java.lang.String filename, java.lang.String script_name) throws OException
```

Determines if a configuration will be updated by configUpdate This function is designed for use within the script STD_Upgrade_RTPE_Config and is not supported for use otherwise MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- update_table - as defined for configUpdate
- filename - filename the full path to the RTPE Configuration AFS file
- script_name - the name of the RTPE OpenJVS script associated with the configuration

**Returns:** returns FALSE if there are no updates to be performed all other return values indicated an update is to be performed

**Throws**
- OException

**AvsFunction:** SCRIPT_RTPE_RequiresUpdate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); for (int i = configs.getNumRows(); i > 0 ; i--){ if (Rtpe.requiresConfigUpdate(update_table, configs.getString("filename", i), "*") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ configs.delRow(i); } } configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file); } }

### `requestEngineStatus`

```java
public static int requestEngineStatus(int engine_id, IRTP_RequestEngineStatusCallback cb) throws OException
```

Request the current status of a RTP Engine. Arguments: @int engine_id - RTP Engine ID to query. NTK_RTP_REQUEST_ENGINE_STATUS_CALLBACK_FUNC cb - Callback to receive engine status data. Returns 0 on failure, 1 on success. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- engine_id -
- cb -

**Throws**
- OException

**AvsFunction:** RTP_RequestEngineStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int engine_id; IRTP_RequestEngineStatusCallback cb = null; engine_id = 20001; if (Rtpe.requestEngineStatus(engine_id, cb) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ //Failure } } }

### `rtpeSaveSnapshot`

```java
public static int rtpeSaveSnapshot(int rtp_defn_id) throws OException
```

This method will save current RTPE data details to AFS given rtpe definition id. For internal use only MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtp_defn_id -

**Throws**
- OException - throws OException on failure

**AvsFunction:** RTPE_SaveSnapshot

**Example:** This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.toolkit.*; public class RTPE_SaveSnapshot implements IScript { public void execute(IContainerContext context) throws OException { int retval = 1; int rtp_defn_id = 20021; retval = Rtpe.rtpeSaveSnapshot(rtp_defn_id); } }

### `rtpeRetrieveSnapshot`

```java
public static int rtpeRetrieveSnapshot(int rtp_defn_id, Table snapshot_table) throws OException
```

This method will retrieve RTPE data snapshot from AFS given rtpe definition id. For internal use only MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- rtp_defn_id -
- snapshot_table -

**Throws**
- OException - throws OException on failure

**AvsFunction:** RTPE_RetrieveSnapshot

**Example:** This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_RetrieveSnapshot { public void execute(IContainerContext context) throws OException { Table before_snapshot; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); } }

### `rtpeReplayUpdates`

```java
public static int rtpeReplayUpdates( Table before_snapshot, Table after_snapshot, Table return_table) throws OException
```

This method will replay RTPE updates given before and after snapshots and store results in return_table. If no after snapshot is passed, then current RTPE snapshot will be taken and diffed agains before snapshot For internal use only MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- before_snapshot -
- after_snapshot -
- return_table -

**Throws**
- OException - throws OException on failure

**AvsFunction:** RTPE_ReplayUpdates

**Example:** This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_ReplayUpdates { public void execute(IContainerContext context) throws OException { Table before_snapshot, page_diff; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); if (before_snapshot.getNumRows ()== 0){ throw new OException("Unable retrieve RTPE snapshot."); } // This will diff before_snapshot and after_snapshot and will return a diff table. // if no after_snapshot is passed, then current RTPE data snapshot will be taken and diffed against before_snapshot page_diff = Table.tableNew(); Rtpe.rtpeReplayUpdates(before_snapshot, null, page_diff); if (page_diff.getNumRows()== 0){ throw new OException("Unable diff RTPE snapshots."); } page_diff.viewTable(); } }

### `rtpeReplayUpdatesForMessageRange`

```java
public static int rtpeReplayUpdatesForMessageRange( Table before_snapshot, int rtp_defn_id, int start_message_id, int end_message_id) throws OException
```

This method will replay RTPE logic given rtpe definition id, before snapshot and a message range. Updates will be applied to before snapshot. For internal use only MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- before_snapshot -
- rtp_defn_id -
- start_message_id -
- end_message_id -

**Throws**
- OException - throws OException on failure

**AvsFunction:** RTPE_ReplayUpdatesForMessageRange

**Example:** This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_ReplayUpdatesForMessageRange { public void execute(IContainerContext context) throws OException { Table before_snapshot; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); if (before_snapshot.getNumRows() == 0){ throw new OException("Unable retrieve RTPE snapshot."); } Rtpe.rtpeReplayUpdatesForMessageRange(before_snapshot, rtp_defn_id, 1000000, 1000100); before_snapshot.viewTable(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table exposure_def_table, argt; int rtp_defn_id, scriptIsBatch, query_id; argt = context.getArgumentsTable(); exposure_def_table = argt.getTable("rtpe_definition", 1); rtp_defn_id = exposure_def_table.getInt("exp_defn_id", 1); if (rtp_defn_id > 0){ // Determine if Script was as an RTPE deal script or not. if (argt.getInt("incremental", 1) <= 0){ OConsole.oprint("\n--->Script is a batch script.\n"); scriptIsBatch = 1; Rtpe.dataServerBatchInit(); query_id = argt.getInt("QueryId", 1); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; argt = context.getArgumentsTable(); Rtpe.dataServerCreateArgTable(argt, 21105); } }
```

```java
This function is for internal use only.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_info, engine_list; int row, qid; script_info = Positions.rtpeCreateIncrementalScriptInfoTable(); engine_list = script_info.getTable("engine_list", 1); row = engine_list.addRow(); engine_list.setInt("engine_id", row, 10000); qid = Query.run("IncrTest"); script_info.setInt("bypass_reval_service", 1, 1); Rtpe.sendIncrementalDeals(qid); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_info, engine_list; int row, qid; script_info = Positions.rtpeCreateIncrementalScriptInfoTable(); engine_list = script_info.getTable("engine_list", 1); row = engine_list.addRow(); engine_list.setInt("engine_id", row, 10000); qid = Query.run("IncrTest"); script_info.setInt("bypass_reval_service", 1, 1); Rtpe.sendIncrementalDeals(qid, script_info); } }
```

```java
This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Stop RTPE monitoring during eod processing Rtpe.stopMonitoring("Monthly Power Position"); // Call eod processing script Util.runScript("EodProcessingScript", argt, returnt); // Restart RTPE monitoring after eod processing Rtpe.startMonitoring("Monthly Power Position"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Rtpe.runBatchTask("GasPosition"); } }
```

```java
This function is for internal use only. import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); // Suspend RTPE monitoring during deal import Rtpe.suspendMonitoring(); // Call deal import script Util.runScript("DealImportScript", argt, returnt); // Resume RTPE monitoring after deal import Rtpe.resumeMonitoring(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table myTable1; myTable1 = Rtpe.retrieveMsglogById(20021); myTable1.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table myTable; ODateTime startDT, endDT; startDT = ODateTime.dtNew(); endDT = ODateTime.dtNew(); startDT = ODateTime.strToDateTime("01/11/08 2.00.00pm"); endDT = ODateTime.strToDateTime("01/11/08 6.00.00pm"); myTable = Rtpe.retrieveMsglogByDateRange(startDT,endDT); myTable.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String log_file, what, from, where; Table configs, update_table, argt; argt = context.getArgumentsTable(); update_table = argt.copyTable(); configs = Table.tableNew("config_table"); log_file = "Rtpe.configUpdate.log"; what = "abacus_file_system.*, 'PUBLIC' user_name"; from = "abacus_file_system"; where = "filename like 'PUBLIC/Trade_Blotter/Position_Page/%'"; DBaseTable.loadFromDbWithSQL(configs, what, from, where); for (int i = configs.getNumRows(); i > 0 ; i--){ if (Rtpe.requiresConfigUpdate(update_table, configs.getString("filename", i), "*") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ configs.delRow(i); } } configs.addCol("table_type", COL_TYPE_ENUM.COL_INT); configs.setColValInt("table_type", RTPE_UPDATE_TABLE_TYPES.RTPE_UPDATE_CONFIG_TABLE.toInt()); Rtpe.configUpdate(update_table, configs, log_file); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int engine_id; IRTP_RequestEngineStatusCallback cb = null; engine_id = 20001; if (Rtpe.requestEngineStatus(engine_id, cb) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ //Failure } } }
```

```java
This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.toolkit.*; public class RTPE_SaveSnapshot implements IScript { public void execute(IContainerContext context) throws OException { int retval = 1; int rtp_defn_id = 20021; retval = Rtpe.rtpeSaveSnapshot(rtp_defn_id); } }
```

```java
This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_RetrieveSnapshot { public void execute(IContainerContext context) throws OException { Table before_snapshot; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); } }
```

```java
This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_ReplayUpdates { public void execute(IContainerContext context) throws OException { Table before_snapshot, page_diff; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); if (before_snapshot.getNumRows ()== 0){ throw new OException("Unable retrieve RTPE snapshot."); } // This will diff before_snapshot and after_snapshot and will return a diff table. // if no after_snapshot is passed, then current RTPE data snapshot will be taken and diffed against before_snapshot page_diff = Table.tableNew(); Rtpe.rtpeReplayUpdates(before_snapshot, null, page_diff); if (page_diff.getNumRows()== 0){ throw new OException("Unable diff RTPE snapshots."); } page_diff.viewTable(); } }
```

```java
This function is for internal use only. package com.customer.RtpeDebugging; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class RTPE_ReplayUpdatesForMessageRange { public void execute(IContainerContext context) throws OException { Table before_snapshot; int rtp_defn_id = 20021; before_snapshot = Table.tableNew(); Rtpe.rtpeRetrieveSnapshot(rtp_defn_id, before_snapshot); if (before_snapshot.getNumRows() == 0){ throw new OException("Unable retrieve RTPE snapshot."); } Rtpe.rtpeReplayUpdatesForMessageRange(before_snapshot, rtp_defn_id, 1000000, 1000100); before_snapshot.viewTable(); } }
```

## Provenance

Embedded pages: `Rtpe.html`, `Rtpe_1.html`
