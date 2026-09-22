# ServicesBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class ServicesBase extends java.lang.Object`

This class provides different service functionality such as real time position, pre/post operation services and credit and risk definitions

## Constructors

### `ServicesBase`

```java
public ServicesBase()
```

No description documented.

## Methods

### `subscribeCreateTable`

```java
public static Table subscribeCreateTable() throws OException
```

Creates a subscription table. This function creates a table that is used contain subscription subjects for the page viewer. This table should not be populated directly. Subscription subjects should be added with the subscribeAdd () function.

**Returns:** Returns an empty subscription table.

**Throws**
- OException

**AvsFunction:** SUBSCRIBE_CreateTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table position_table; // page view for Real-Time Position Table position_table = ServicesBase.subscribeCreateTable(); // Subscriptions - All RTPE pages ServicesBase.subscribeAdd(position_table, "RTPE.>", ECOM_SCOPE.EXTERNAL_MSG.toInt()); Positions.pageViewerStart(position_table, "RTP Display - ALL PAGES"); } }

### `subscribeAdd`

```java
public static void subscribeAdd( Table table, java.lang.String subject, int scope) throws OException
```

This function adds a subscription entry to a subscription table that was created using the subscribeCreateTable () function. The subscription table is used as an argument to pageViewerStart (), which starts the page viewer. In versions 4.1 and below, it is possible to use RTPE.MyPage.> In 5.0 and above use RTPE.> //gets all pages RTPE.Definition Name.> // gets all pages for a RTP definition RTPE.Definition.Name.MyPage.> Gets a selected page or pages for the referenced definition.

**Parameters**
- table - the subscription table
- subject - string representing the subscription subject
- scope - represents the scope of the subscription subject : 1 - local message, 0 - external message. Note: External messages go out onto the network, while local messages do not.

**Throws**
- OException

**AvsFunction:** SUBSCRIBE_Add

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table position_table; // page view for Real-Time Position Table position_table = ServicesBase.subscribeCreateTable(); // Subscriptions - All RTPE pages ServicesBase.subscribeAdd(position_table, "RTPE.>", ECOM_SCOPE.EXTERNAL_MSG.toInt()); Positions.pageViewerStart(position_table, "RTP Display - ALL PAGES"); } }

### `publishLocal`

```java
public static void publishLocal( Table table, java.lang.String subject) throws OException
```

This function allows the user to publish a message containing a Table object via OpenLink's messaging layer, ECOM, to all listeners on this machine, This method prepends the following string to the subject "_LOCAL.<user_name>.<machine_name>.<process_id>.USER_SCRIPT." . By default, the formatting information for a Table is not kept when published. This is controlled by the full flag on the Table object. See setFull and setLite for details on setting a table's full flag. The user can see the message being transmitted by starting the Console Viewer and enabling ECOM messages in the Debug Settings. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - The table of data to be published.
- subject - The text to be used as the message subject.

**Throws**
- OException

**AvsFunction:** PUBLISH_Local

**Example:** package com.custom; import com.olf.openjvs.*; public class samplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { Table messageData; String subject; messageData = Table.tableNew(); DBaseTable.execISql(messageData, "select * from ab_tran where tran_status = 3"); subject = "transaction_info"; Services.publishLocal(messageData, subject); messageData.destroy(); return; } }

### `publishGlobal`

```java
public static void publishGlobal( Table table, java.lang.String subject) throws OException
```

This function allows the user to publish a message containing a Table object via OpenLink's messaging layer, ECOM, to all listeners on the network, This method prepends the following string to the subject "<db name>.<server name>.USER_SCRIPT." . By default, the formatting information for a Table is not kept when published. This is controlled by the full flag on the Table object. See setFull and setLite for details on setting a table's full flag. The user can see the message being transmitted by starting the Console Viewer and enabling ECOM messages in the Debug Settings. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - The table of data to be published.
- subject - The text to be used as the message subject.

**Throws**
- OException

**AvsFunction:** PUBLISH_Global

**Example:** package com.custom; import com.olf.openjvs.*; public class samplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { Table messageData; String subject; messageData = Table.tableNew(); DBaseTable.execISql(messageData, "select * from ab_tran where tran_status = 3"); subject = "transaction_info"; Services.publishGlobal(messageData, subject); messageData.destroy(); return; } }

### `serviceMethodScript`

```java
public static void serviceMethodScript() throws OException
```

This function is called from task code and serves as an interface to execution of internal service methods. This function is designed for internal use only. This function is called when running internal service method workflows from the service manager. DO NOT CALL THIS FUNCTION FROM OpenJVS SCRIPTS. This function is designed for internal use only.

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SERVICE_MethodScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_argt; Table method_returnt; Table params; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTableN("method_params", 1, script_argt); Table.setIntN(params, "script_id", 1, 20642); retval = ServicesBase.serviceMethodScript(); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table method_returnt; Table regtbl; int retval; script_argt.addCol("date", COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.createSplitTable("CustomSplit"); regtbl.addNumRows(2); regtbl.setIntN("script_id", 1, 20642); regtbl.setTableN("argt", 1, script_argt.copyTable()); regtbl.setIntN("script_id", 2, 20642); regtbl.setTableN("argt", 2, script_argt.copyTable()); params.setTableN("method_params", 1, reqtbl); retval = ServicesBase.runMethod("Custom", "SplitProcess", params, method_returnt); regtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_returnt; Table method_params; Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTableN( "method_params", 1, reval_table ); ServicesBase.serviceMethodScript(); Util.exitSucceed(); } }

### `serviceMethod`

```java
public static int serviceMethod( Table argt, Table returnt) throws OException
```

This function is for internal use only. It serves as a internal script function to determine the correct service method callback, and runs as part of the Services Layer. For internal use only.

**Parameters**
- argt - service method argument table
- returnt - service method return table

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** SERVICE_Method

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_argt; Table method_returnt; Table params; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTableN("method_params", 1, script_argt); params.setIntN("script_id", 1, 20642); retval = ServicesBase.serviceMethod(params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table method_returnt; Table regtbl; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.createSplitTable("CustomSplit"); regtbl.addNumRows(2); regtbl.setIntN("script_id", 1, 20642); regtbl.setTableN("argt", 1, script_argt.copyTable()); regtbl.setIntN("script_id", 2, 20642); regtbl.setTableN("argt", 2, script_argt.copyTable()); params.setTableN("method_params", 1, reqtbl); retval = ServicesBase.runMethod("Custom", "SplitProcess", params, method_returnt); regtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_returnt; Table method_params; Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTableN( "method_params", 1, reval_table ); ServicesBase.serviceMethod(method_params, method_returnt); Util.exitSucceed(); } }

### `serviceDispatcherScript`

```java
public static int serviceDispatcherScript( Table task_argt, Table method_returnt) throws OException
```

THIS FUNCTION IS FOR INTERNAL OPENLINK USE ONLY This function is for internal use only. It is used by internal application service methods to execute distribution routines either locally or as a remote task.

**Parameters**
- task_argt - Service method argument table.
- method_returnt - Service method return table.

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** SERVICE_DispatcherScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int split_query; int query_id; int execution_mode; int query_id1; int new_query_id; int row; int retval; int num_engines; String service_name; String sim_name; Table script_argt; Table params; Table reqtbl; Table method_returnt; Table argt; execution_mode = argt.getInt( "execution_mode", 1); if(execution_mode == APM_SCRIPT_EXECUTION_MODE.BATCH_PROCESS) { OConsole.oprint("\n======== Batch Process Started =======\n"); service_name = argt.getString( "service_name", 1); sim_name = argt.getString( "simulation_name", 1); query_id1 = argt.getInt( "query_id", 1); // Split the query into multiple smaller queries and send to grid engines via cluster request argt script_argt = Table.tableNew(); script_argt.addCol( "simulation_name", COL_TYPE_ENUM.COL_STRING); script_argt.addCol( "execution_mode", COL_TYPE_ENUM.COL_INT); script_argt.addCol( "query_id", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setString( "simulation_name", 1, sim_name); script_argt.setInt( "execution_mode", 1, APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS); script_argt.setInt( "query_id", 1, query_id1); params = ServicesBase.serviceCreateMethodParamsTable(); retval = ServicesBase.serviceDispatcherScript(script_argt, method_returnt); num_engines = ServicesBase.serviceGetNumberSplitEngines(service_name, "SplitProcess"); reqtbl.addNumRows( num_engines); for(row = 1; row <= reqtbl.getNumRows(); row++) { new_query_id = split_query(query_id1); script_argt.setInt( "query_id", 1, new_query_id); reqtbl.setString( "job_name", row, "Query-" + new_query_id); // Required. Job name will be shown on a grid monitor and request log. reqtbl.setString( "script_name", row, "CustomSplitProcess");// Required reqtbl.setTable( "argt", row, script_argt.copyTable());// Required reqtbl.setInt( "seq_num", row, row); // Optional sequence number reqtbl.setInt( "delay_factor", row, 0); // Optional delay between the jobs reqtbl.setInt( "what_next", row, 0); // Optional tells scheduler what to do next in case of engine or job failure reqtbl.setInt( "retry_counter", row, 0);// Optional number of retries in case of job failure } script_argt.destroy(); params.setInt( "mktd_cache", 1, 1); // Set to 1 if split process will run simulation. This will make sure that same index data is used by each engine params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); // doesn't mean much for SplitProcess method since each engine will set its returnt into request table retval = ServicesBase.serviceRunMethod(service_name, "SplitProcess", params, method_returnt); reqtbl.viewTable(); params.destroy(); method_returnt.destroy(); } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS) { OConsole.oprint("\n======== Split Process Started =======\n"); argt.viewTable(); query_id1 = argt.getInt( "query_id", 1); // Run simulation here } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.DEAL_PROCESS) { OConsole.oprint("\n======== Deal Process Started =======\n"); argt.viewTable(); } else { OConsole.oprint("\n======== Invalid Execution Mode =======\n"); Util.exitFail(); } Util.exitSucceed(); } }

### `clusterGetName`

```java
public static java.lang.String clusterGetName(int cluster_id) throws OException
```

This function retrieves the grid name given the grid id. Designed for use with service method scripts, but can be used in any OpenJVS script.

**Parameters**
- cluster_id - grid id for the grid engine group

**Returns:** grid name for the grid engine group

**Throws**
- OException

**AvsFunction:** CLUSTER_GetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int grid_id = 20001; String grid_name = ServicesBase.clusterGetName(grid_id); ServicesBase.clusterStart(grid_name); } }

### `clusterGetId`

```java
public static int clusterGetId(java.lang.String cluster_name) throws OException
```

This function retrieves a grid id given the grid name. Designed for use with service method scripts, but can be used in any OpenJVS script.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** grid id for the grid engine group

**Throws**
- OException

**AvsFunction:** CLUSTER_GetId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "STP_Grid"; int grid_id = ServicesBase.clusterGetId(grid_name); ServicesBase.clusterStart(ServicesBase.clusterGetName(grid_id)); } }

### `clusterStart`

```java
public static int clusterStart(java.lang.String cluster_name) throws OException
```

This function launches a group of grid engines given the grid name.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** TRUE on success, FALSE on failure

**Throws**
- OException

**AvsFunction:** CLUSTER_Start

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterStart(grid_name); } }

### `clusterRestart`

```java
public static int clusterRestart(java.lang.String cluster_name) throws OException
```

This function terminates and restarts a group of grid engines given the grid name.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** TRUE on success, FALSE on failure

**Throws**
- OException

**AvsFunction:** CLUSTER_Restart

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterRestart(grid_name); } }

### `clusterStop`

```java
public static int clusterStop(java.lang.String cluster_name) throws OException
```

This function terminates a group of grid engines given the grid name.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** TRUE on success, FALSE on failure

**Throws**
- OException

**AvsFunction:** CLUSTER_Stop

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterStop(grid_name); } }

### `clusterGetStatus`

```java
public static Table clusterGetStatus(java.lang.String cluster_name) throws OException
```

This function returns a table with the grid status information for each of the engines in the group.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** A Table with the following columns: int cluster_id - grid engine group id string cluster_name - grid engine group name int runsite_id - grid engine run site id int engine_num - grid engine number int status - grid engine execution status int process_id - grid engine process id date_time last_started - last restart date and time int job_run_id - engine job run id for the currently running job int running job - TRUE/FALSE flag. Indicates if engine is currently running a job string status_str - String representation of the status column

**Throws**
- OException

**AvsFunction:** CLUSTER_GetStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table status_table; String grid_name = "STP_Grid"; status_table = ServicesBase.clusterGetStatus(grid_name); } }

### `clusterRetrieveConfiguration`

```java
public static Table clusterRetrieveConfiguration(java.lang.String cluster_name) throws OException
```

This function returns a table with the grid definition information for the group of grid engines.

**Parameters**
- cluster_name - grid name for the grid engine group

**Returns:** A Table with the following columns: int cluster_id - grid engine group id string cluster_name - grid engine group name int runsite_id - grid engine run site id int engine_num - grid engine number The Table must be destroyed after use.

**Throws**
- OException

**AvsFunction:** CLUSTER_RetrieveConfiguration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table config_table; String grid_name = "STP_Grid"; config_table = ServicesBase.clusterRetrieveConfiguration(grid_name); config_table.viewTable(); config_table.destroy(); } }

### `clusterRetrieveConfigurationAll`

```java
public static Table clusterRetrieveConfigurationAll() throws OException
```

This function returns a table with the grid definition information for all the grid groups defined in the system.

**Returns:** A Table with the following columns: int cluster_id - grid engine group id string cluster_name - grid engine group name int runsite_id - grid engine run site id int engine_num - grid engine number Table must be destroyed after use.

**Throws**
- OException

**AvsFunction:** CLUSTER_RetrieveConfigurationAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table config_table; config_table = ServicesBase.clusterRetrieveConfigurationAll(); config_table.viewTable(); config_table.destroy(); } }

### `runsiteRetrieveRunsiteTable`

```java
public static Table runsiteRetrieveRunsiteTable() throws OException
```

Returns the runsite status table, which contains information about the currently defined run sites.

**Returns:** Returns a (freeable) table.

**Throws**
- OException

**AvsFunction:** RUNSITE_RetrieveRunsiteTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int i, site; Table u; Table t = ServicesBase.runsiteRetrieveRunsiteTable(); for (i=1; i <= t.getNumRows(); i++) { site = t.getInt( "id", i); if(ServicesBase.runsiteIsRunning(site) != 0) { u = ServicesBase.runsiteGetUtilization(site); } } } }

### `runsiteGetRunsiteId`

```java
public static int runsiteGetRunsiteId(java.lang.String runsite_name) throws OException
```

Returns the runsite id number, given the name of the runsite

**Parameters**
- runsite_name - the name of the runsite (as defined in the services manager)

**Returns:** This functioin returns an integer id the identifies the runsite.

**Throws**
- OException

**AvsFunction:** RUNSITE_GetRunsiteId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int id; Table t; id = ServicesBase.runsiteGetRunsiteId("Default"); t = ServicesBase.runsiteGetProfile(id); t.viewTable(); } }

### `runsiteIsRunning`

```java
public static int runsiteIsRunning(int runsite_id) throws OException
```

Returns a flag indicating if the specified runsite is running or down.

**Parameters**
- runsite_id - integer id of the runsite

**Returns:** Returns a flag indicating if the specified runsite is up (1) or down (0)

**Throws**
- OException

**AvsFunction:** RUNSITE_IsRunning

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int i, site; Table u; Table t = ServicesBase.runsiteRetrieveRunsiteTable(); for (i=1; i <= t.getNumRows(); i++) { site = t.getInt( "id", i); if(ServicesBase.runsiteIsRunning(site) != 0) { u = ServicesBase.runsiteGetUtilization(site); } } } }

### `runsiteGetStatusAll`

```java
public static Table runsiteGetStatusAll() throws OException
```

Returns a table containing status information for all runsites. The table returned by runsiteGetStatusAll () includes the runsite name, server and login name, status, cluster flags, server profile (number and type of CPU, Operating System, etc.) and server utilization (cpu, memory, and virtual memory). Requires security privilege ACCESS SEERVIER MANAGEMENT TAB (26150).

**Returns:** Returns a table containing status information, or a NULL table on failure.

**Throws**
- OException

**AvsFunction:** RUNSITE_GetStatusAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ServicesBase.runsiteGetStatusAll(); t.viewTable(); } }

### `runsiteGetUtilization`

```java
public static Table runsiteGetUtilization(int runsite_id) throws OException
```

Returns a table containing utilization information for the specified runsite(s).

**Parameters**
- runsite_id - integer id of the runsite. If runsite_id <= 0 (zero), information is returned for all runsites

**Returns:** Returns a table containing utilization data for runsites (e.g., percent CPU in use, free memory, etc.)

**Throws**
- OException

**AvsFunction:** RUNSITE_GetUtilization

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int i, site; Table u; Table t = ServicesBase.runsiteRetrieveRunsiteTable(); for (i=1; i <= t.getNumRows(); i++) { site = t.getInt( "id", i); if(ServicesBase.runsiteIsRunning(site) != 0) { u = ServicesBase.runsiteGetUtilization(site); } } }

### `runsiteGetProfile`

```java
public static Table runsiteGetProfile(int runsite_id) throws OException
```

Returns a table containing a hardware profile of the specified runsite(s). This includes values such as number of processors, total memory (RAM), processor clock frequency, etc.

**Parameters**
- runsite_id - runsite_id (int) - the runsite ID for the profile to be retrieved. If 0, then retrieve profile for all runsites.

**Returns:** Returns a table containing the runsite profile information.

**Throws**
- OException

**AvsFunction:** RUNSITE_GetProfile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ServicesBase.runsiteGetProfile(0); t.viewTable(); } }

### `runsiteGetAvailableEngines`

```java
public static Table runsiteGetAvailableEngines(int runsite_id) throws OException
```

Returns the number of reserve Connex and cluster engines that are available on the specified run site.

**Parameters**
- runsite_id - int , the runsite id number for the site to be queried; or 0 to get all available runsites.

**Returns:** Returns a table containing the number of reserve engines available at the runsite (columns runsite_id, avail_oc_engines, and avail_cluster_engines).

**Throws**
- OException

**AvsFunction:** RUNSITE_GetAvailableEngines

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); Table t; t = ServicesBase.runsiteGetAvailableEngines(0); t.viewTable(); } }

### `serviceSetRunServiceMethodLocally`

```java
public static void serviceSetRunServiceMethodLocally() throws OException
```

FOR INTERNAL USE ONLY This function sets the run locally flag which will allow an OpenJVS function to execute in a script engine. This is required for certain service method script functions, (ex: run ()), to determine whether to call distribution logic or the actual function code. This function is added to support standalone service method framework. FOR INTERNAL USE ONLY

**Throws**
- OException

**AvsFunction:** SERVICE_SetRunServiceMethodLocally

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table reval_table; ServicesBase.serviceSetRunServiceMethodLocally(); // allows Sim.run() to execute in script engine instead of the cluster engine // If run locally flag is set, then simulation code is executed, otherwise service method routine is invoked, which runs the cluster distribution script and makes cluster request. When Sim.run is called from the cluster engine this flag is always set to 1. However, there are certain cases where we want to force the simulation code to run in script engine. In this case the run locally flag should be cleared after the function is finished retval = Sim.run(reval_table, retunt); ServicesBase.serviceClearRunServiceMethodLocally(); // clears the run locally flag } }

### `serviceClearRunServiceMethodLocally`

```java
public static void serviceClearRunServiceMethodLocally() throws OException
```

FOR INTERNAL USE ONLY This function clears the run locally flag which will prevent an OpenJVS function to execute in a script engine. This is required for certain service method script functions, (ex: run ()), to determine whether to call distribution logic or the actual function code. This function is added to support standalone service method framework. For Internal Use Only.

**Throws**
- OException

**AvsFunction:** SERVICE_ClearRunServiceMethodLocally

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table reval_table; ServicesBase.serviceSetRunServiceMethodLocally(); // allows Sim.run() to execute in script engine instead of the cluster engine // If this flag is set, then simulation code is executed, otherwise service method routine is invoked, which runs the cluster distribution script and makes cluster request. When Sim.run is called from the cluster engine this flag is always set to 1. However, there are certain cases where we want to force the simulation code to run in script engine. In this case the run locally flag should be cleared after the function is finished retval = Sim.run(reval_table, retunt); ServicesBase.serviceClearRunServiceMethodLocally(); // clears the run locally flag } }

### `serviceIsServiceRunning`

```java
public static int serviceIsServiceRunning(int service_id) throws OException
```

No description documented.

**Parameters**
- service_id -

**Throws**
- OException

**AvsFunction:** SERVICE_IsServiceRunning

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int group_id = 24 ; OConsole.oprint ("Group id = " + group_id + " corresponds to the service group type name = " + ServicesBase.serviceIsServiceRunning ( group_id ) ) ; } }

### `isServiceRunningByName`

```java
public static int isServiceRunningByName(java.lang.String service_name) throws OException
```

No description documented.

**Parameters**
- service_name -

**Throws**
- OException

**AvsFunction:** SERVICE_IsServiceRunningByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running String service_name = null; ; ServicesBase.isServiceRunningByName ( service_name ); } }

### `serviceRunMethod`

```java
public static int serviceRunMethod(java.lang.String service_name, java.lang.String method_name, Table method_params, Table method_returnt) throws OException
```

This function is a generic call to execute any existing service methods (ex. RevalServcice, EodBatchSim) from a client. It takes in a generic parameter table created by serviceCreateMethodParamsTable (). serviceRunMethod () function was modified to be able to run Custom service methods. This is now a generic call to execute any existing service methods (ex. RevalServcice, EodBatchSim) from a client. It takes in a generic parameter table created by serviceCreateMethodParamsTable () (see description for details)

**Parameters**
- service_name - The name of the service group to run
- method_name - The name of the service method defined for the above service group
- method_params - parameters table defined for the service method
- method_returnt - an empty table which will be populated by the service method

**Returns:** 1 on success 0 on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_RunMethod

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // custom service 'RunProcess' method { Table script_argt; Table params; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTable( "method_params", 1, script_argt); params.setInt( "script_id", 1, 20642); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "RunProcess", params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table params; Table reqtbl; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable("CustomSplit"); reqtbl.addNumRows( 2); reqtbl.setInt( "script_id", 1, 20642); reqtbl.setTable( "argt", 1, script_argt.copyTable()); reqtbl.setInt( "script_id", 2, 20642); reqtbl.setTable( "argt", 2, script_argt.copyTable()); params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "SplitProcess", params, method_returnt); reqtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_params; Table method_returnt; reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTable( "method_params", 1, reval_table); method_returnt = Table.tableNew(); ServicesBase.serviceRunMethod("Reval", "RevalService", method_params, method_returnt); Util.exitSucceed(); } } }

### `serviceGetNumberSplitEngines`

```java
public static int serviceGetNumberSplitEngines(java.lang.String service_name, java.lang.String method_name) throws OException
```

This function gives the number of running split engines that a particular service method will run on. If the service method will run on a cluster it gives the number of online engines of that cluster otherwise if it will run on the dispatcher it returns 1 or 0 depending on if the dispatcher is currently online or not. The function will fail if an invalid service_name or method_name are given as arguments. It will also fail if the method given is not a grid enabled method (which is necessary for splitting), or finally it can fail for an internal error in retrieving the information. If it does fail it will set the error info appropriately. Check console or log for more info. The function will return 0 in the case where the given service method is not ready, or in the case where service method is configured to run on a dispatcher or a cluster that is not online. Otherwise the function will return a positive integer indicating the number of split engines currently online that the method is configured for.

**Parameters**
- service_name - is a string that identifies the name of a domain service.
- method_name - is a string that identifies the name of a grid enabled method of the given service.

**Returns:** On success the function returns n >= 0 . On failure the function returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE. Check console/Error Log for more info.

**Throws**
- OException

**AvsFunction:** SERVICE_GetNumberSplitEngines

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int number_engines; number_engines = ServicesBase.serviceGetNumberSplitEngines("Reval 1","RevalService"); if (number_engines == OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()) { OConsole.oprint("Error getting the number of engines for this service and method.\n"); } else { OConsole.oprint("There are currently " + number_engines + " running engine(s) to run this service method\n"); } } }

### `serviceCreateSplitTable`

```java
public static Table serviceCreateSplitTable() throws OException
```

Function is used to create a table structure

**Throws**
- OException

**AvsFunction:** SERVICE_CreateSplitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int split_query(int query_id); int execution_mode; int query_id; int new_query_id; int row; int retval; int num_engines; String service_name; String sim_name; Table script_argt; Table params; Table reqtbl; Table method_returnt; execution_mode = argt.getInt( "execution_mode", 1); if(execution_mode == APM_SCRIPT_EXECUTION_MODE.BATCH_PROCESS) { OConsole.oprint("\n======== Batch Process Started =======\n"); service_name = argt.getString( "service_name", 1); sim_name = argt.getString( "simulation_name", 1); query_id = argt.getInt( "query_id", 1); // Split the query into multiple smaller queries and send to grid engines via cluster request argt script_argt = Table.tableNew(); script_argt.addCol( "simulation_name", COL_TYPE_ENUM.COL_STRING); script_argt.addCol( "execution_mode", COL_TYPE_ENUM.COL_INT); script_argt.addCol( "query_id", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setString( "simulation_name", 1, sim_name); script_argt.setInt( "execution_mode", 1, APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS); script_argt.setInt( "query_id", 1, query_id); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable(); num_engines = ServicesBase.serviceGetNumberSplitEngines(service_name, "SplitProcess"); reqtbl.addNumRows( num_engines); for(row = 1; row <= reqtbl.getNumRows(); row++) { new_query_id = split_query(query_id); script_argt.setInt( "query_id", 1, new_query_id); reqtbl.setString( "job_name", row, "Query-" + new_query_id); // Required. Job name will be shown on a grid monitor and request log. reqtbl.setString( "script_name", row, "CustomSplitProcess");// Required reqtbl.setTable( "argt", row, script_argt.copyTable());// Required reqtbl.setInt( "seq_num", row, row); // Optional sequence number reqtbl.setInt( "delay_factor", row, 0); // Optionlal delay between the jobs reqtbl.setInt( "what_next", row, 0); // Optional tells scheduler what to do next in case of engine or job failure reqtbl.setInt( "retry_counter", row, 0);// Optional number of retries in case of job failure } script_argt.destroy(); params.setInt( "mktd_cache", 1, 1); // Set to 1 if split process will run simulation. This will make sure that same index data is used by each engine params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); // doesn't mean much for SplitProcess method since each engine will set its returnt into request table retval = ServicesBase.serviceRunMethod(service_name, "SplitProcess", params, method_returnt); reqtbl.viewTable(); params.destroy(); method_returnt.destroy(); } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS) { OConsole.oprint("\n======== Split Process Started =======\n"); argt.viewTable(); query_id = argt.getInt( "query_id", 1); // Run simulation here } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.DEAL_PROCESS) { OConsole.oprint("\n======== Deal Process Started =======\n"); argt.viewTable(); } else { OConsole.oprint("\n======== Invalid Execution Mode =======\n"); Util.exitFail(); } Util.exitSucceed(); } int split_query(int query_id) { // Split your query here } }

### `serviceCreateMethodParamsTable`

```java
public static Table serviceCreateMethodParamsTable() throws OException
```

This function will be used to create a generic parameter table for running service methods from any client via serviceRunMethod ().

**Returns:** Returns a table with the following columns: script_id - script id of the script which will be executed on a dispatcher runsite. (Will only be used only by Custom service 'RunProcess' method) script_name - script name or toolkit/java application path. (Will only be used only by Custom service 'RunProcess' method) method_params - client argt. (If called within Custom service 'SplitProcess' this table should be a cluster request table created by serviceCreateSplitTable () mktd_cache - when TRUE, inform the cluster engines that they need to be market data aware when they execute the script on the dispatcher run site. The cached market data on the cluster engines will be kept in sync with any cached market data loaded into this process. invoked_by_script - An ability to indicate that the Service Method was invoked from a plugin. Utilized by the APM Service. user_pfield_table - For the APM Service only. Overriding property table.

**Throws**
- OException

**AvsFunction:** SERVICE_CreateMethodParamsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // custom service 'RunProcess' method Table script_argt; Table params; Table regbtl; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTable( "method_params", 1, script_argt); params.setInt( "script_id", 1, 20642); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "RunProcess", params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table params; Table regbtl; Table method_returnt; Table reqtbl; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable(); reqtbl.addNumRows( 2); reqtbl.setInt( "script_id", 1, 20642); reqtbl.setTable( "argt", 1, script_argt.copyTable()); reqtbl.setInt( "script_id", 2, 20642); reqtbl.setTable( "argt", 2, script_argt.copyTable()); params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "SplitProcess", params, method_returnt); reqtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_params; Table method_returnt; reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTable( "method_params", 1, reval_table); method_returnt = Table.tableNew(); ServicesBase.serviceRunMethod("Reval", "RevalService", method_params, method_returnt); } }

### `serviceAddSplitJobDescriptionField`

```java
public static void serviceAddSplitJobDescriptionField( Table req_tbl, int row, java.lang.String field, java.lang.String value) throws OException
```

This funtion is used to add a split job description to a split table for better monitoring capability of the jobs distributed to a Grid. Use this function to add a single row of detail information about the job to a grid request table

**Parameters**
- req_tbl - Table , grid request table
- row - int , split table row
- field - string *, detail field name
- value - string *, detail value

**Throws**
- OException

**AvsFunction:** SERVICE_AddSplitJobDescriptionField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This function fills in split job details for distributed batch simulation // Void add_split_job_description(Table batch_sim_list, Table req_tbl, int req_row); String query; String value_buf; String field_buf; int i; for(i = 1; i <= batch_sim_list.getNumRows(); i++) { query = batch_sim_list.getString( "reference", i); field_buf = "QueryName"; value_buf = query; ServicesBase.serviceAddSplitJobDescriptionField(req_tbl, req_row, field_buf, value_buf); } return; } }

### `systemGetOsServicesList`

```java
public static Table systemGetOsServicesList() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** SYSTEM_GetOsServicesList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Display a table of openlink services installed on the local host Table t = ServicesBase.systemGetOsServicesList("OpenLink"); t.viewTable(); } }

### `systemGetOsServicesList`

```java
public static Table systemGetOsServicesList(int runsite_id) throws OException
```

Returns a table containing information on operating system services installed on the specified runsite host. Currently implemented for WINDOWS only. GUI: Used in Services Manager/Server Management tab and System Monitor/Diagnostics/Sessions tab. a character string (optional). If supplied, the return table is filtered so that in contains only services whose name includes the specified string.

**Parameters**
- runsite_id - the integer id specifying a specific runsite (server node). A value of zero specifies the current (local) host.

**Returns:** Returns a table containing the service name(s) and current state(s).

**Throws**
- OException

**AvsFunction:** SYSTEM_GetOsServicesList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Display a table of openlink services installed on the local host Table t = ServicesBase.systemGetOsServicesList(0, "OpenLink"); t.viewTable(); } }

### `systemStartOsService`

```java
public static int systemStartOsService(java.lang.String service_name) throws OException
```

No description documented.

**Parameters**
- service_name -

**Throws**
- OException

**AvsFunction:** SYSTEM_StartOsService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStartOsService("OpenLink Endur"); } }

### `systemStartOsService`

```java
public static int systemStartOsService(java.lang.String service_name, int runsite_id) throws OException
```

Attempts to start the named service on the specified runsite host. Currently implemented for WINDOWS only GUI: Used in Services Manager/Server Management tab and System Monitor/Diagnostics/Sessions tab.

**Parameters**
- service_name - the name of the service to be started. This is the name as defined to the host operating system (i.e., not the display name)
- runsite_id - the integer id specifying a specific runsite (server node). A value of zero specifies the current (local) host.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE. A call to retrieve_error_info() can be used to get the specific error message.

**Throws**
- OException

**AvsFunction:** SYSTEM_StartOsService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStartOsService("OpenLink Endur", 0); } }

### `serviceGetUserDefaultServices`

```java
public static Table serviceGetUserDefaultServices() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** SERVICE_GetUserDefaultServices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // < br> // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices() ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable() ; db_table.destroy() ; } }

### `serviceGetUserDefaultServices`

```java
public static Table serviceGetUserDefaultServices(int personnel_id) throws OException
```

creates an in-memory table, sets columns titles and data types and populates it with the default services from the DB The function is responsible for creating, structuring in-memory tables and their population from the DB Security: a user needs to have at least reading privileges from the DB and writing privileges for saving changes made by him ur sumebody else, GUI: Script Editor

**Parameters**
- personnel_id - Is used for getting from the DB default services, associated with the personnel_id

**Returns:** returns Table to the in-memory table if succeeds and NULL otherwise

**Throws**
- OException

**AvsFunction:** SERVICE_GetUserDefaultServices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // < br> // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable() ; db_table.destroy() ; } }

### `serviceGetServiceId`

```java
public static int serviceGetServiceId(java.lang.String service_name) throws OException
```

This function is used to get domain service id given service name This function should only be used to derive domain service id given configured domain service name

**Parameters**
- service_name - domain service name

**Returns:** int service_id - domain service_id

**Throws**
- OException

**AvsFunction:** SERVICE_GetServiceId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int service_id; int exceptions; service_id = ServicesBase.serviceGetServiceId("Reval"); exceptions = Sim.runBatchSim(batch_sim_list, 0, 0, 0, service_id); } }

### `serviceGetServiceName`

```java
public static java.lang.String serviceGetServiceName(int service_id) throws OException
```

returns a service name, corresponding to a service_id service_id should be kept in the DB Prerequisites: Should exist a service_id in DB Security: user should have privileges to obtain data from the DB GUI: Script Editor

**Parameters**
- service_id - The function accepts an input parameter (service_id) and returns service name associated with the service id

**Returns:** if function is successful, it returns a service name, otherwise it returns NULL

**Throws**
- OException

**AvsFunction:** SERVICE_GetServiceName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " is named = " + ServicesBase.serviceGetServiceName(service_id)) ; } }

### `serviceGetServiceGroupType`

```java
public static int serviceGetServiceGroupType(int service_id) throws OException
```

Accepts a service_id and returns the corresponding service group type service_id should exist in theDB Prerequisites: service id should exist in the DB Security: user should have enough privilleges for obtaining data from the DB GUI: Script Editor

**Parameters**
- service_id - contains a service id, corresponding to service group type

**Returns:** if everything is OK, there is returned OLF_RETURN_CODE.OLF_RETURN_SUCCEED, otherwise is returned failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetServiceGroupType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " has the name = " + ServicesBase.serviceGetServiceGroupType ( service_id ) ) ; } }

### `serviceSetUserServices`

```java
public static int serviceSetUserServices( Table tbl, int group_id, int service_id) throws OException
```

If there does not exist a row with the group_id , service_id pair, then the function inserts it, else if service_id = 0, then it marks the row for deleting, else it updates the row Tthe function is used for making changes in an in-memory table and prepares them for Database modifications by the function serviceSaveUserDefaultServices Security: user should have enough privileges for obtaining data from the DB GUI: Script Editor

**Parameters**
- tbl - Table , in-memory table, user works with int group_id, int service_id - pair of group_id/service_id determining what operations ( INSERT, UPDATE or DELETE) should be performed
- group_id -
- service_id -

**Returns:** if everything is OK, it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED, otherwise is returned failure

**Throws**
- OException

**AvsFunction:** SERVICE_SetUserServices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id ad service_id. // Acceptable only real group_id and service_id. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; OConsole.oprint ("ServiceGroupType " + group_id + " has the name = " + SERVICEGRP_GetServiceGroupTypeName ( service_id ) ) ; // Example 1 - add a new row, if the previous step was not failed and update the DB if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) and update the DB group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and thereafter destroy the table db_table.viewTable() ; db_table.destroy() ; } }

### `serviceSaveUserDefaultServices`

```java
public static int serviceSaveUserDefaultServices( Table tbl) throws OException
```

Saves all modifications, made by serviceSetUserServices , in the DB The function makes real saving of all changes in the DB Prerequisites: should run after serviceSetUserServices Security: user should have enough privileges to insert data into DB, to delete rows from the DB and to update rows in the DB GUI: Script Editor

**Parameters**
- tbl - Table , is a pointer to an in-memory table, owned by the user and updated recently by the serviceSetUserServices

**Returns:** if everything is Ok, the function returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED, otherwise it returns failure

**Throws**
- OException

**AvsFunction:** SERVICE_SaveUserDefaultServices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id ad service_id. // Acceptable only real group_id and service_id. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; OConsole.oprint ("ServiceGroupType " + group_id + " has the name = " + ServicesBase.serviceGetServiceGroupTypeName ( service_id ) ) ; // Example 1 - add a new row, if the previous step was not failed and update the DB if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Example 2 - delete a row ( service_id = 0 ) and update the DB group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Step 3 - View the table and thereafter destroy the table db_table.viewTable() ; db_table.destroy() ; } }

### `serviceGetServiceGroupTypeName`

```java
public static java.lang.String serviceGetServiceGroupTypeName(int service_id) throws OException
```

No description documented.

**Parameters**
- service_id -

**Throws**
- OException

**AvsFunction:** SERVICE_GetServiceGroupTypeName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " has the name = " + ServicesBase.serviceGetServiceGroupTypeName ( service_id ) ) ; } }

### `servicegrpGetName`

```java
public static java.lang.String servicegrpGetName(int group_id) throws OException
```

accepts a group id and returns the corresponding service type group name for Both proper group_id and corresponding service_id should exist in the DB Prerequisites: service_id and group_id should exist in the DB Security: user should have enough privileges for obtaining data from the DB GUI: Script Editor int group_id. the parameter is used for finding the corresponding service group type name

**Parameters**
- group_id -

**Returns:** in successful case it returns a string, containing a service group type name, otherwise it returns NULL

**Throws**
- OException

**AvsFunction:** SERVICEGRP_GetName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int group_id = 24 ; OConsole.oprint ("Group id = " + group_id + " corresponds to the service group type name = " + ServicesBase.servicegrpGetName ( group_id ) ) ; } }

### `getIntValue`

```java
public static int getIntValue( Table pfield_tbl, java.lang.String field_name) throws OException
```

None None

**Parameters**
- pfield_tbl -
- field_name -

**Throws**
- OException

**AvsFunction:** PFIELD_GetIntValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int split_method; int clear_cache; int market_data_source; int num_items_per_job; int max_engines_per_request; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); split_method = ServicesBase.getPicklistId(pfield_table, "split_method"); clear_cache = ServicesBase.getPicklistId(pfield_table, "clear_cache"); market_data_source = ServicesBase.getPicklistId(pfield_table, "market_data_source"); num_items_per_job = ServicesBase.getIntValue(pfield_table, "num_items_per_job"); max_engines_per_request = ServicesBase.getIntValue(pfield_table, "max_engines_per_request"); } }

### `getStringValue`

```java
public static java.lang.String getStringValue( Table pfield_tbl, java.lang.String field_name) throws OException
```

Returns a string value for the service method property field table when given a property field table and field name. Prerequisites: Property fields must be predefined on a service manager, service method configuration screen. This function was designed for use with service method scripts.

**Parameters**
- pfield_tbl -
- field_name - service method property name.

**Returns:** Returns a string method property field.

**Throws**
- OException

**AvsFunction:** PFIELD_GetStringValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String log_file_name; pfield_table = argt.getTable( "pfield_table", 1); log_file_name = ServicesBase.getStringValue(pfield_table, "log_file_name"); } }

### `getDoubleValue`

```java
public static double getDoubleValue( Table pfield_tbl, java.lang.String field_name) throws OException
```

Returns a double value for the service method property field table when given the property field table and field name. Prerequisites: Property fields must be predefined on a service manager, service method configuration screen. This function was designed for use with service method scripts.

**Parameters**
- pfield_tbl - property field table passed via argt
- field_name - service method property name.

**Returns:** Returns a double method property field.

**Throws**
- OException

**AvsFunction:** PFIELD_GetDoubleValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int conversion_factor; pfield_table = argt.getTable( "pfield_table", 1); conversion_factor = ServicesBase.getDoubleValue(pfield_table, "conversion_factor"); } }

### `getPicklistString`

```java
public static java.lang.String getPicklistString( Table pfield_tbl, java.lang.String field_name) throws OException
```

This function is a helper function to retrieve a string pick list value from service method pick list property

**Parameters**
- pfield_tbl -
- field_name - string *, property name

**Returns:** Returns string representation of the pick list value

**Throws**
- OException

**AvsFunction:** PFIELD_GetPicklistString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String clear_cache; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); clear_cache = ServicesBase.getPicklistString(pfield_table, "clear_cache"); } }

### `getPicklistId`

```java
public static int getPicklistId( Table pfield_tbl, java.lang.String field_name) throws OException
```

This function is a helper function to retrieve integer id from service method pick list property None

**Parameters**
- pfield_tbl - Table , table containing service method properties
- field_name - string *, property name

**Returns:** Returns integer id from service method pick list property

**Throws**
- OException

**AvsFunction:** PFIELD_GetPicklistId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int split_method; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); split_method = ServicesBase.getPicklistId(pfield_table, "split_method"); } }

### `getMselPicklistString`

```java
public static java.lang.String getMselPicklistString( Table pfield_tbl, java.lang.String field_name, int use_id) throws OException
```

This function is a helper function to retrieve service method multi select pick list property values None

**Parameters**
- pfield_tbl -
- field_name - string *, property name
- use_id - int , flag to specify whether returned comma delimited string will contain id or string values

**Returns:** Returns comma delimited string containing id or string pick list values

**Throws**
- OException

**AvsFunction:** PFIELD_GetMselPicklistString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String defn_list; pfield_table = ServicesBase.getServiceMethodProperties("Post Process", "LogMonitor"); defn_list = ServicesBase.getMselPicklistString(pfield_table, "definition_list", 1); } }

### `getMselPicklistTable`

```java
public static Table getMselPicklistTable( Table pfield_tbl, java.lang.String field_name) throws OException
```

This function is a helper function to retrieve service method multi select property values in a table None

**Parameters**
- pfield_tbl - Table , table containing service method properties
- field_name - string *, property name

**Returns:** Returns table containing service method multi select pick list property values

**Throws**
- OException

**AvsFunction:** PFIELD_GetMselPicklistTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; Table defn_table; pfield_table = ServicesBase.getServiceMethodProperties("Post Process", "LogMonitor"); defn_table = ServicesBase.getMselPicklistTable(pfield_table, "definition_list"); } }

### `getServiceMethodProperties`

```java
public static Table getServiceMethodProperties(java.lang.String service_name, java.lang.String method_name) throws OException
```

None None

**Parameters**
- service_name -
- method_name -

**Throws**
- OException

**AvsFunction:** SERVICE_GetServiceMethodProperties

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int split_method; int clear_cache; int market_data_source; int num_items_per_job; int max_engines_per_request; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); split_method = ServicesBase.getPicklistId(pfield_table, "split_method"); clear_cache = ServicesBase.getPicklistId(pfield_table, "clear_cache"); market_data_source = ServicesBase.getPicklistId(pfield_table, "market_data_source"); num_items_per_job = ServicesBase.getIntValue(pfield_table, "num_items_per_job"); max_engines_per_request = ServicesBase.getIntValue(pfield_table, "max_engines_per_request"); } }

### `unsubscribe`

```java
public static void unsubscribe(int handle) throws OException
```

Unsubscribe to a message. @param handle - a subscription handle

**Parameters**
- handle -

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_NOTIFY_UnSubscribe

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; int OLF_RETURN_SUCCEED = 0; // Step 1 - Create a table Table db_table; db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if (db_table != null) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable (); db_table.destroy (); } }

### `packJobRequestByRow`

```java
public static OByteArray packJobRequestByRow( Table table, int row) throws OException
```

No description documented.

**Parameters**
- table -
- row -

**Throws**
- OException

**AvsFunction:** SERVICE_PackJobRequestByRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running Table service = null; ServicesBase.packJobRequestByRow (service, 1); } }

### `unpackJobResponse`

```java
public static Table unpackJobResponse( OByteArray ba) throws OException
```

No description documented.

**Parameters**
- ba -

**Throws**
- OException

**AvsFunction:** SERVICE_UnpackJobResponse

### `setAltCustomServiceRunsite`

```java
public static int setAltCustomServiceRunsite(int runsite_id) throws OException
```

If User Default Services has been set to a Custom Service, all tasks/scripts will run at the specified Custom Service Runsite. This function should be used only when we want to customize Tasks/scripts to run on another runsite, other than Custom Service Runsite. To run locally, pass runsite_id as 0, else runsite_id should be a Cluster

**Parameters**
- runsite_id -

**Returns:** The method will return OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success. On failure, it will return OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE and throw an OException.

**Throws**
- OException

**AvsFunction:** SERVICE_SetAltCustomServiceRunsite

**Example:** package com.customer.TR_OpenJvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); argt.viewTable(); String script_name = argt.getString("script_name", 1); if(script_name.equals("TR_RunProcessTestScript")){ ServicesBase.setAltCustomServiceRunsite(0); //Run Locally } } }

### `systemStopOsService`

```java
public static int systemStopOsService(java.lang.String service_name) throws OException
```

This method is used to stop OpenLink OS service

**Parameters**
- service_name - OpenLink OS service name

**Throws**
- OException

**AvsFunction:** SYSTEM_StopOsService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStopOsService("OpenLink Endur"); } }

### `systemStopOsService`

```java
public static int systemStopOsService(java.lang.String service_name, int runsite_id) throws OException
```

This method is used to stop OpenLink OS service

**Parameters**
- service_name - OpenLink OS service name
- runsite_id - Run site ID

**Throws**
- OException

**AvsFunction:** SYSTEM_StopOsService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStopOsService("OpenLink Endur"); } }

### `systemStopOsService`

```java
public static int systemStopOsService(java.lang.String service_name, int runsite_id, int soft_kill) throws OException
```

This method is used to stop OpenLink OS service MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- service_name - OpenLink OS service name
- runsite_id - Run site ID
- soft_kill - Flag to use soft session shutdown instead of hard kill

**Throws**
- OException

**AvsFunction:** SYSTEM_StopOsService

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStopOsService("OpenLink Endur"); } } package com.customer.mytestplugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.ServicesBase; public class ShutDownTheService implements IScript { public void execute(IContainerContext context) throws OException { retval = ServicesBase.systemStopOsService("OpenLink_V15", 20716, 1); Util.exitSucceed(); } }

### `schedulerGetStatus`

```java
public static Table schedulerGetStatus() throws OException
```

Returns the status of all grid schedulers and their engines. MINIMUM_SYSTEM_VERSION: V14

**Throws**
- OException

**AvsFunction:** SERVICE_GetSchedulerStatusAll

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table status_table; String grid_name = "GridScheduler1"; status_table = Services.schedulerGetStatus(grid_name); status_table.dispose(); } }

### `schedulerStart`

```java
public static int schedulerStart(java.lang.String scheduler_name) throws OException
```

Starts the specified grid scheduler engine (Scheduler or Scheduler_Backup). MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- scheduler_name - the name of the grid scheduler to start

**Throws**
- OException

**AvsFunction:** SERVICE_StartScheduler

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; Services.schedulerStart(grid_name); } }

### `schedulerStart`

```java
public static int schedulerStart(java.lang.String scheduler_name, java.lang.String engine_name) throws OException
```

Starts the specified grid scheduler. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- scheduler_name - the name of the grid scheduler to start
- engine_name - the engine to start (Scheduler or Scheduler_Backup)

**Throws**
- OException

**AvsFunction:** SERVICE_StartScheduler

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; String engine = "Scheduler_Backup"; // or "Scheduler" Services.schedulerStart(grid_name, engine); } }

### `schedulerStop`

```java
public static int schedulerStop(java.lang.String scheduler_name) throws OException
```

Stops the specified grid scheduler engine (Scheduler or Scheduler_Backup). MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- scheduler_name - the name of the scheduler to stop

**Throws**
- OException

**AvsFunction:** SERVICE_StopScheduler

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; Services.schedulerStop(grid_name); } }

### `schedulerStop`

```java
public static int schedulerStop(java.lang.String scheduler_name, java.lang.String engine_name) throws OException
```

Stops the specified grid scheduler. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- scheduler_name - the name of the scheduler to stop
- engine_name - the engine to stop (Scheduler or Scheduler_Backup)

**Throws**
- OException

**AvsFunction:** SERVICE_StopScheduler

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; String engine = "Scheduler_Backup"; // or "Scheduler" Services.schedulerStop(grid_name, engine); } }

### `getAppServicesConfiguredForGroupType`

```java
public static Table getAppServicesConfiguredForGroupType( SERVICE_MGR_ENGINES_ENUM service_group_type) throws OException
```

Returns a table with all of the configured services for the provided service group type PREREQUISITES: N/A MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- service_group_type - The ID for the desired service group type

**Returns:** On failure it will return null. On success, the return value will be a table with information about the configured services for that service group. If the return table is empty, there are no configured services for the given service group type.

**Throws**
- OException

**AvsFunction:** SERVICE_GetAppServicesConfiguredForGroupType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException { Table serviceTable; serviceTable = ServicesBase.getAppServicesConfiguredForGroupType(SERVICE_MGR_ENGINES_ENUM.APM_SERVICE_ID.toInt()); serviceTable.viewTable(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table position_table; // page view for Real-Time Position Table position_table = ServicesBase.subscribeCreateTable(); // Subscriptions - All RTPE pages ServicesBase.subscribeAdd(position_table, "RTPE.>", ECOM_SCOPE.EXTERNAL_MSG.toInt()); Positions.pageViewerStart(position_table, "RTP Display - ALL PAGES"); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class samplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { Table messageData; String subject; messageData = Table.tableNew(); DBaseTable.execISql(messageData, "select * from ab_tran where tran_status = 3"); subject = "transaction_info"; Services.publishLocal(messageData, subject); messageData.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class samplePlugin implements IScript { @Override public void execute(IContainerContext context) throws OException { Table messageData; String subject; messageData = Table.tableNew(); DBaseTable.execISql(messageData, "select * from ab_tran where tran_status = 3"); subject = "transaction_info"; Services.publishGlobal(messageData, subject); messageData.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_argt; Table method_returnt; Table params; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTableN("method_params", 1, script_argt); Table.setIntN(params, "script_id", 1, 20642); retval = ServicesBase.serviceMethodScript(); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table method_returnt; Table regtbl; int retval; script_argt.addCol("date", COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.createSplitTable("CustomSplit"); regtbl.addNumRows(2); regtbl.setIntN("script_id", 1, 20642); regtbl.setTableN("argt", 1, script_argt.copyTable()); regtbl.setIntN("script_id", 2, 20642); regtbl.setTableN("argt", 2, script_argt.copyTable()); params.setTableN("method_params", 1, reqtbl); retval = ServicesBase.runMethod("Custom", "SplitProcess", params, method_returnt); regtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_returnt; Table method_params; Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTableN( "method_params", 1, reval_table ); ServicesBase.serviceMethodScript(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table script_argt; Table method_returnt; Table params; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTableN("method_params", 1, script_argt); params.setIntN("script_id", 1, 20642); retval = ServicesBase.serviceMethod(params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table method_returnt; Table regtbl; int retval; script_argt.addCol("date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setIntN("date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.createSplitTable("CustomSplit"); regtbl.addNumRows(2); regtbl.setIntN("script_id", 1, 20642); regtbl.setTableN("argt", 1, script_argt.copyTable()); regtbl.setIntN("script_id", 2, 20642); regtbl.setTableN("argt", 2, script_argt.copyTable()); params.setTableN("method_params", 1, reqtbl); retval = ServicesBase.runMethod("Custom", "SplitProcess", params, method_returnt); regtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_returnt; Table method_params; Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTableN( "method_params", 1, reval_table ); ServicesBase.serviceMethod(method_params, method_returnt); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int split_query; int query_id; int execution_mode; int query_id1; int new_query_id; int row; int retval; int num_engines; String service_name; String sim_name; Table script_argt; Table params; Table reqtbl; Table method_returnt; Table argt; execution_mode = argt.getInt( "execution_mode", 1); if(execution_mode == APM_SCRIPT_EXECUTION_MODE.BATCH_PROCESS) { OConsole.oprint("\n======== Batch Process Started =======\n"); service_name = argt.getString( "service_name", 1); sim_name = argt.getString( "simulation_name", 1); query_id1 = argt.getInt( "query_id", 1); // Split the query into multiple smaller queries and send to grid engines via cluster request argt script_argt = Table.tableNew(); script_argt.addCol( "simulation_name", COL_TYPE_ENUM.COL_STRING); script_argt.addCol( "execution_mode", COL_TYPE_ENUM.COL_INT); script_argt.addCol( "query_id", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setString( "simulation_name", 1, sim_name); script_argt.setInt( "execution_mode", 1, APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS); script_argt.setInt( "query_id", 1, query_id1); params = ServicesBase.serviceCreateMethodParamsTable(); retval = ServicesBase.serviceDispatcherScript(script_argt, method_returnt); num_engines = ServicesBase.serviceGetNumberSplitEngines(service_name, "SplitProcess"); reqtbl.addNumRows( num_engines); for(row = 1; row <= reqtbl.getNumRows(); row++) { new_query_id = split_query(query_id1); script_argt.setInt( "query_id", 1, new_query_id); reqtbl.setString( "job_name", row, "Query-" + new_query_id); // Required. Job name will be shown on a grid monitor and request log. reqtbl.setString( "script_name", row, "CustomSplitProcess");// Required reqtbl.setTable( "argt", row, script_argt.copyTable());// Required reqtbl.setInt( "seq_num", row, row); // Optional sequence number reqtbl.setInt( "delay_factor", row, 0); // Optional delay between the jobs reqtbl.setInt( "what_next", row, 0); // Optional tells scheduler what to do next in case of engine or job failure reqtbl.setInt( "retry_counter", row, 0);// Optional number of retries in case of job failure } script_argt.destroy(); params.setInt( "mktd_cache", 1, 1); // Set to 1 if split process will run simulation. This will make sure that same index data is used by each engine params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); // doesn't mean much for SplitProcess method since each engine will set its returnt into request table retval = ServicesBase.serviceRunMethod(service_name, "SplitProcess", params, method_returnt); reqtbl.viewTable(); params.destroy(); method_returnt.destroy(); } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS) { OConsole.oprint("\n======== Split Process Started =======\n"); argt.viewTable(); query_id1 = argt.getInt( "query_id", 1); // Run simulation here } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.DEAL_PROCESS) { OConsole.oprint("\n======== Deal Process Started =======\n"); argt.viewTable(); } else { OConsole.oprint("\n======== Invalid Execution Mode =======\n"); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int grid_id = 20001; String grid_name = ServicesBase.clusterGetName(grid_id); ServicesBase.clusterStart(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "STP_Grid"; int grid_id = ServicesBase.clusterGetId(grid_name); ServicesBase.clusterStart(ServicesBase.clusterGetName(grid_id)); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterStart(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterRestart(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String grid_name = "STP_Grid"; retval = ServicesBase.clusterStop(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table status_table; String grid_name = "STP_Grid"; status_table = ServicesBase.clusterGetStatus(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table config_table; String grid_name = "STP_Grid"; config_table = ServicesBase.clusterRetrieveConfiguration(grid_name); config_table.viewTable(); config_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table config_table; config_table = ServicesBase.clusterRetrieveConfigurationAll(); config_table.viewTable(); config_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int i, site; Table u; Table t = ServicesBase.runsiteRetrieveRunsiteTable(); for (i=1; i <= t.getNumRows(); i++) { site = t.getInt( "id", i); if(ServicesBase.runsiteIsRunning(site) != 0) { u = ServicesBase.runsiteGetUtilization(site); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int id; Table t; id = ServicesBase.runsiteGetRunsiteId("Default"); t = ServicesBase.runsiteGetProfile(id); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ServicesBase.runsiteGetStatusAll(); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); int i, site; Table u; Table t = ServicesBase.runsiteRetrieveRunsiteTable(); for (i=1; i <= t.getNumRows(); i++) { site = t.getInt( "id", i); if(ServicesBase.runsiteIsRunning(site) != 0) { u = ServicesBase.runsiteGetUtilization(site); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = ServicesBase.runsiteGetProfile(0); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); Table t; t = ServicesBase.runsiteGetAvailableEngines(0); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table reval_table; ServicesBase.serviceSetRunServiceMethodLocally(); // allows Sim.run() to execute in script engine instead of the cluster engine // If run locally flag is set, then simulation code is executed, otherwise service method routine is invoked, which runs the cluster distribution script and makes cluster request. When Sim.run is called from the cluster engine this flag is always set to 1. However, there are certain cases where we want to force the simulation code to run in script engine. In this case the run locally flag should be cleared after the function is finished retval = Sim.run(reval_table, retunt); ServicesBase.serviceClearRunServiceMethodLocally(); // clears the run locally flag } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table reval_table; ServicesBase.serviceSetRunServiceMethodLocally(); // allows Sim.run() to execute in script engine instead of the cluster engine // If this flag is set, then simulation code is executed, otherwise service method routine is invoked, which runs the cluster distribution script and makes cluster request. When Sim.run is called from the cluster engine this flag is always set to 1. However, there are certain cases where we want to force the simulation code to run in script engine. In this case the run locally flag should be cleared after the function is finished retval = Sim.run(reval_table, retunt); ServicesBase.serviceClearRunServiceMethodLocally(); // clears the run locally flag } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int group_id = 24 ; OConsole.oprint ("Group id = " + group_id + " corresponds to the service group type name = " + ServicesBase.serviceIsServiceRunning ( group_id ) ) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running String service_name = null; ; ServicesBase.isServiceRunningByName ( service_name ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // custom service 'RunProcess' method { Table script_argt; Table params; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTable( "method_params", 1, script_argt); params.setInt( "script_id", 1, 20642); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "RunProcess", params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table params; Table reqtbl; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable("CustomSplit"); reqtbl.addNumRows( 2); reqtbl.setInt( "script_id", 1, 20642); reqtbl.setTable( "argt", 1, script_argt.copyTable()); reqtbl.setInt( "script_id", 2, 20642); reqtbl.setTable( "argt", 2, script_argt.copyTable()); params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "SplitProcess", params, method_returnt); reqtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_params; Table method_returnt; reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTable( "method_params", 1, reval_table); method_returnt = Table.tableNew(); ServicesBase.serviceRunMethod("Reval", "RevalService", method_params, method_returnt); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int number_engines; number_engines = ServicesBase.serviceGetNumberSplitEngines("Reval 1","RevalService"); if (number_engines == OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()) { OConsole.oprint("Error getting the number of engines for this service and method.\n"); } else { OConsole.oprint("There are currently " + number_engines + " running engine(s) to run this service method\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int split_query(int query_id); int execution_mode; int query_id; int new_query_id; int row; int retval; int num_engines; String service_name; String sim_name; Table script_argt; Table params; Table reqtbl; Table method_returnt; execution_mode = argt.getInt( "execution_mode", 1); if(execution_mode == APM_SCRIPT_EXECUTION_MODE.BATCH_PROCESS) { OConsole.oprint("\n======== Batch Process Started =======\n"); service_name = argt.getString( "service_name", 1); sim_name = argt.getString( "simulation_name", 1); query_id = argt.getInt( "query_id", 1); // Split the query into multiple smaller queries and send to grid engines via cluster request argt script_argt = Table.tableNew(); script_argt.addCol( "simulation_name", COL_TYPE_ENUM.COL_STRING); script_argt.addCol( "execution_mode", COL_TYPE_ENUM.COL_INT); script_argt.addCol( "query_id", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setString( "simulation_name", 1, sim_name); script_argt.setInt( "execution_mode", 1, APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS); script_argt.setInt( "query_id", 1, query_id); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable(); num_engines = ServicesBase.serviceGetNumberSplitEngines(service_name, "SplitProcess"); reqtbl.addNumRows( num_engines); for(row = 1; row <= reqtbl.getNumRows(); row++) { new_query_id = split_query(query_id); script_argt.setInt( "query_id", 1, new_query_id); reqtbl.setString( "job_name", row, "Query-" + new_query_id); // Required. Job name will be shown on a grid monitor and request log. reqtbl.setString( "script_name", row, "CustomSplitProcess");// Required reqtbl.setTable( "argt", row, script_argt.copyTable());// Required reqtbl.setInt( "seq_num", row, row); // Optional sequence number reqtbl.setInt( "delay_factor", row, 0); // Optionlal delay between the jobs reqtbl.setInt( "what_next", row, 0); // Optional tells scheduler what to do next in case of engine or job failure reqtbl.setInt( "retry_counter", row, 0);// Optional number of retries in case of job failure } script_argt.destroy(); params.setInt( "mktd_cache", 1, 1); // Set to 1 if split process will run simulation. This will make sure that same index data is used by each engine params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); // doesn't mean much for SplitProcess method since each engine will set its returnt into request table retval = ServicesBase.serviceRunMethod(service_name, "SplitProcess", params, method_returnt); reqtbl.viewTable(); params.destroy(); method_returnt.destroy(); } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.SPLIT_PROCESS) { OConsole.oprint("\n======== Split Process Started =======\n"); argt.viewTable(); query_id = argt.getInt( "query_id", 1); // Run simulation here } else if(execution_mode == APM_SCRIPT_EXECUTION_MODE.DEAL_PROCESS) { OConsole.oprint("\n======== Deal Process Started =======\n"); argt.viewTable(); } else { OConsole.oprint("\n======== Invalid Execution Mode =======\n"); Util.exitFail(); } Util.exitSucceed(); } int split_query(int query_id) { // Split your query here } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // custom service 'RunProcess' method Table script_argt; Table params; Table regbtl; Table method_returnt; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); params.setTable( "method_params", 1, script_argt); params.setInt( "script_id", 1, 20642); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "RunProcess", params, method_returnt); Util.exitSucceed(); } // custom service 'SplitProcess' method { Table script_argt; Table params; Table regbtl; Table method_returnt; Table reqtbl; int retval; script_argt = Table.tableNew(); script_argt.addCol( "date", COL_TYPE_ENUM.COL_INT); script_argt.addRow(); script_argt.setInt( "date", 1, 30909); params = ServicesBase.serviceCreateMethodParamsTable(); reqtbl = ServicesBase.serviceCreateSplitTable(); reqtbl.addNumRows( 2); reqtbl.setInt( "script_id", 1, 20642); reqtbl.setTable( "argt", 1, script_argt.copyTable()); reqtbl.setInt( "script_id", 2, 20642); reqtbl.setTable( "argt", 2, script_argt.copyTable()); params.setTable( "method_params", 1, reqtbl); method_returnt = Table.tableNew(); retval = ServicesBase.serviceRunMethod("Custom", "SplitProcess", params, method_returnt); reqtbl.viewTable(); Util.exitSucceed(); } // reval service call { Table reval_table; Table method_params; Table method_returnt; reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); // setup reval table flags method_params = ServicesBase.serviceCreateMethodParamsTable(); method_params.setTable( "method_params", 1, reval_table); method_returnt = Table.tableNew(); ServicesBase.serviceRunMethod("Reval", "RevalService", method_params, method_returnt); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This function fills in split job details for distributed batch simulation // Void add_split_job_description(Table batch_sim_list, Table req_tbl, int req_row); String query; String value_buf; String field_buf; int i; for(i = 1; i <= batch_sim_list.getNumRows(); i++) { query = batch_sim_list.getString( "reference", i); field_buf = "QueryName"; value_buf = query; ServicesBase.serviceAddSplitJobDescriptionField(req_tbl, req_row, field_buf, value_buf); } return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Display a table of openlink services installed on the local host Table t = ServicesBase.systemGetOsServicesList("OpenLink"); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Display a table of openlink services installed on the local host Table t = ServicesBase.systemGetOsServicesList(0, "OpenLink"); t.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStartOsService("OpenLink Endur"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStartOsService("OpenLink Endur", 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // < br> // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices() ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable() ; db_table.destroy() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // < br> // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable() ; db_table.destroy() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int service_id; int exceptions; service_id = ServicesBase.serviceGetServiceId("Reval"); exceptions = Sim.runBatchSim(batch_sim_list, 0, 0, 0, service_id); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " is named = " + ServicesBase.serviceGetServiceName(service_id)) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " has the name = " + ServicesBase.serviceGetServiceGroupType ( service_id ) ) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id ad service_id. // Acceptable only real group_id and service_id. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; OConsole.oprint ("ServiceGroupType " + group_id + " has the name = " + SERVICEGRP_GetServiceGroupTypeName ( service_id ) ) ; // Example 1 - add a new row, if the previous step was not failed and update the DB if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) and update the DB group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and thereafter destroy the table db_table.viewTable() ; db_table.destroy() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; // Step 1 - Create a table Table db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if(db_table != 0) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id ad service_id. // Acceptable only real group_id and service_id. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; OConsole.oprint ("ServiceGroupType " + group_id + " has the name = " + ServicesBase.serviceGetServiceGroupTypeName ( service_id ) ) ; // Example 1 - add a new row, if the previous step was not failed and update the DB if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Example 2 - delete a row ( service_id = 0 ) and update the DB group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // // Step 3 - View the table and thereafter destroy the table db_table.viewTable() ; db_table.destroy() ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int service_id = 29600 ; OConsole.oprint ("Service = " + service_id + " has the name = " + ServicesBase.serviceGetServiceGroupTypeName ( service_id ) ) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running int group_id = 24 ; OConsole.oprint ("Group id = " + group_id + " corresponds to the service group type name = " + ServicesBase.servicegrpGetName ( group_id ) ) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int split_method; int clear_cache; int market_data_source; int num_items_per_job; int max_engines_per_request; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); split_method = ServicesBase.getPicklistId(pfield_table, "split_method"); clear_cache = ServicesBase.getPicklistId(pfield_table, "clear_cache"); market_data_source = ServicesBase.getPicklistId(pfield_table, "market_data_source"); num_items_per_job = ServicesBase.getIntValue(pfield_table, "num_items_per_job"); max_engines_per_request = ServicesBase.getIntValue(pfield_table, "max_engines_per_request"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String log_file_name; pfield_table = argt.getTable( "pfield_table", 1); log_file_name = ServicesBase.getStringValue(pfield_table, "log_file_name"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int conversion_factor; pfield_table = argt.getTable( "pfield_table", 1); conversion_factor = ServicesBase.getDoubleValue(pfield_table, "conversion_factor"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String clear_cache; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); clear_cache = ServicesBase.getPicklistString(pfield_table, "clear_cache"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; int split_method; pfield_table = ServicesBase.getServiceMethodProperties("Reval", "RevalService"); split_method = ServicesBase.getPicklistId(pfield_table, "split_method"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; String defn_list; pfield_table = ServicesBase.getServiceMethodProperties("Post Process", "LogMonitor"); defn_list = ServicesBase.getMselPicklistString(pfield_table, "definition_list", 1); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfield_table; Table defn_table; pfield_table = ServicesBase.getServiceMethodProperties("Post Process", "LogMonitor"); defn_table = ServicesBase.getMselPicklistTable(pfield_table, "definition_list"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0 ; // The following data should be changed before running int personnel_id = 20020 ; int group_id = 31 ; int service_id = 29600 ; int OLF_RETURN_SUCCEED = 0; // Step 1 - Create a table Table db_table; db_table = ServicesBase.serviceGetUserDefaultServices ( personnel_id ) ; if (db_table != null) { //OK } else { OConsole.oprint ( "Create table operation failed\n") ; Util.exitFail() ; } // Step 2 - Populate the table with the given values // group_id and service_id. // Acceptable real group_id and service_id only. // The only exception - service_id can = 0, if the // row needs to be deleted from the DB retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; // Example 1 - add a new row, if the previous step was not failed if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 2 - delete a row ( service_id = 0 ) group_id = 24 ; service_id = 0 ; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices = " + retval ) ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Example 3 - incorrect service_id - this example should fail group_id = 26; service_id = 200; retval = ServicesBase.serviceSetUserServices( db_table, group_id, service_id ) ; if ( retval != OLF_RETURN_SUCCEED ) OConsole.oprint ("Error in the SetUserServices") ; else ServicesBase.serviceSaveUserDefaultServices( db_table ) ; // Step 3 - View the table and destroy the table db_table.viewTable (); db_table.destroy (); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // The following data should be changed before running Table service = null; ServicesBase.packJobRequestByRow (service, 1); } }
```

```java
package com.customer.TR_OpenJvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); argt.viewTable(); String script_name = argt.getString("script_name", 1); if(script_name.equals("TR_RunProcessTestScript")){ ServicesBase.setAltCustomServiceRunsite(0); //Run Locally } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStopOsService("OpenLink Endur"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ServicesBase.systemStopOsService("OpenLink Endur"); } } package com.customer.mytestplugins; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.ServicesBase; public class ShutDownTheService implements IScript { public void execute(IContainerContext context) throws OException { retval = ServicesBase.systemStopOsService("OpenLink_V15", 20716, 1); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table status_table; String grid_name = "GridScheduler1"; status_table = Services.schedulerGetStatus(grid_name); status_table.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; Services.schedulerStart(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; String engine = "Scheduler_Backup"; // or "Scheduler" Services.schedulerStart(grid_name, engine); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; Services.schedulerStop(grid_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String grid_name = "GridScheduler1"; String engine = "Scheduler_Backup"; // or "Scheduler" Services.schedulerStop(grid_name, engine); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript{ public void execute(IContainerContext context) throws OException { Table serviceTable; serviceTable = ServicesBase.getAppServicesConfiguredForGroupType(SERVICE_MGR_ENGINES_ENUM.APM_SERVICE_ID.toInt()); serviceTable.viewTable(); } }
```

## Provenance

Embedded pages: `ServicesBase.html`, `ServicesBase_1.html`
