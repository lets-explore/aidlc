# Workflow

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Workflow extends java.lang.Object`

This class provides functionality for workflow management.

## Constructors

### `Workflow`

```java
public Workflow()
```

No description documented.

## Methods

### `startWorkflow`

```java
public static int startWorkflow(java.lang.String workflow_name, int first_seqno) throws OException
```

startWorkflow will start a Workflow previously configured in the Services Manager. Recommended: Ensure that the configuration name that is passed to the function is available in the Workflow Definitions of the Services Manager. Prerequisites: A workflow must be previously configured from the "Services Manager" Workflow Definitions Tab. Security: 3061 is required to start and stop Workflows GUI: Services Manager(Module)->Workflow Definitions(Tab)->Run(Menu)->Run Workflow Now(Menu Item) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- workflow_name - is the configuration name of a workflow in Services Manager.
- first_seqno - this number determines the job the workflow will start at. (0 to start from the first job)

**Throws**
- OException

**AvsFunction:** WFLOW_StartWorkflow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This will start and then stop a workflow defined in Services Manager as "Op's ANE". String wflow_name; wflow_name = "Op's ANE"; try { Workflow.startWorkflow(wflow_name, 0); } catch (OException oerr) { OConsole.oprint("Unable to start workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } finally { Debug.sleep(20000); } try { Workflow.stopWorkflow(wflow_name); } catch (OException oerr) { OConsole.oprint("Unable to stop workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }

### `stopWorkflow`

```java
public static int stopWorkflow(java.lang.String workflow_name) throws OException
```

stopWorkflow will stop a Workflow previously configured in the Services Manager Recommended: En sure that the configuration name that is passed to the function is available in the Workflow Definitions of the Services Manager Prerequisites: The configuration name must exist in the Services Manager Workflow Definitions Security: 3061 is required to start and stop Workflows GUI: Services Manager(Module)->Running Workflows(Tab)->File(Menu)->Abort Workflow(Menu Item) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- workflow_name - is the configuration name of a workflow in Services Manager.

**Throws**
- OException

**AvsFunction:** WFLOW_StopWorkflow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This will start and then stop a workflow defined in Services Manager as "Op's ANE". String wflow_name; wflow_name = "Op's ANE"; try { Workflow.startWorkflow(wflow_name, 0); } catch (OException oerr) { OConsole.oprint("Unable to start workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } finally { Debug.sleep(20000); } try { Workflow.stopWorkflow(wflow_name); } catch (OException oerr) { OConsole.oprint("Unable to stop workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }

### `getStatus`

```java
public static Table getStatus(java.lang.String workflow_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- workflow_name -

**Throws**
- OException

**AvsFunction:** WFLOW_GetStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, seq; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatus("My EOD I"); num_rows=tmp_table.getNumRows(); for (int row=1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); if (tmp_table.getInt("type", row) == WFLOW_TYPE.WF_WFLOW.toInt()){ wflow_name = tmp_table.getString("name", row); OConsole.oprint("WORKFLOW: " + wflow_name + " status: " + status_test + "\n"); } else { job_name = tmp_table.getString("job_name", row); seq = tmp_table.getInt("sequence", row); OConsole.oprint(" job:" + seq + ": " + job_name + "--status: " + status_test + "\n"); } } } }

### `getStatus`

```java
public static Table getStatus(java.lang.String workflow_name, int timeout) throws OException
```

This function returns a table that represents a snap shot of the Services Manager workflow and job running statuses. Prerequisites: The workflow specified in the wflow_cfg_name argument must exist in the Workflow Definitions The returned table is sorted by "wflow_id" and then "sequence". A Workflow row will always have a "sequence" of 0 and thus will always start the job grouping. A job will never have a "sequence" of 0 A Workflow row will have a "type" of WFLOW_TYPE.WF_WFLOW. A Workflow row does not have the "job_name" column filled in. A Workflow row("type" WFLOW_TYPE.WF_WFLOW) "curr_seq" column represents the current job(s) "sequence" that is running in this workflow. "curr_seq" is not used for job rows. The returned table will only display the "name", "job_name", "type_txt", "status_txt" columns. There are many more columns previously described. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- workflow_name - is the configuration name of a workflow in Services Manager.
- timeout -

**Throws**
- OException

**AvsFunction:** WFLOW_GetStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, seq, timeout; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatus("My EOD I", timeout); num_rows=tmp_table.getNumRows(); for (int row=1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); if (tmp_table.getInt("type", row) == WFLOW_TYPE.WF_WFLOW.toInt()){ wflow_name = tmp_table.getString("name", row); OConsole.oprint("WORKFLOW: " + wflow_name + " status: " + status_test + "\n"); } else{ job_name=tmp_table.getString("job_name", row); seq=tmp_table.getInt("sequence", row); OConsole.oprint(" job:" + seq + ": " + job_name + "--status: " + status_test + "\n"); } } } }

### `getStatusAll`

```java
public static Table getStatusAll() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** WFLOW_GetStatusAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatusAll(); tmp_table.viewTable(); num_rows = tmp_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); wflow_name = tmp_table.getString("name", row); job_name = tmp_table.getString("job_name", row); OConsole.oprint ("name: " + wflow_name + " status: " + status_test + "\n"); } } }

### `getStatusAll`

```java
public static Table getStatusAll(int timeout) throws OException
```

This function returns a table that represents a snap shot of the Services Manager workflow and job running statuses. The returned table is sorted by "wflow_id" and then "sequence". A Workflow row will always have a "sequence" of 0 and thus will always start the job grouping. A job will never have a "sequence" of 0 A Workflow row will have a "type" of WFLOW_TYPE.WF_WFLOW. A Workflow row does not have the "job_name" column filled in. A Workflow row("type" WFLOW_TYPE.WF_WFLOW) "curr_seq" column represents the current job(s) "sequence" that is running in this workflow. "curr_seq" is not used for job rows. The returned table will only display the "name", "job_name", "type_txt", "status_txt" columns. There are many more columns previously described. GUI: Service Manager(Module)->Workflow Services(Tab)->Running Workflows(Tab), Service Manager(Module)->Internal Services(Tab)->Running Services(Tab) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- timeout -

**Throws**
- OException

**AvsFunction:** WFLOW_GetStatusAll

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, timeout; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatusAll(timeout); tmp_table.viewTable(); num_rows = tmp_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); wflow_name = tmp_table.getString("name", row); job_name = tmp_table.getString("job_name", row); OConsole.oprint ("name: " + wflow_name + " status: " + status_test + "\n"); } } }

### `pingRunSite`

```java
public static int pingRunSite(java.lang.String runsite_name, int timeout) throws OException
```

This function allows a user to determine if a Services Manager run site is available. The run site name is case sensitive. Prerequisites: The run site must exist in "Runsite Management" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- runsite_name - The run site name to inquire about.
- timeout - The amount of time to wait for a response, in seconds.

**Throws**
- OException

**AvsFunction:** WFLOW_PingRunSite

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int running; String sitename; sitename = "msmith EODhost"; running = Workflow.pingRunSite(sitename, 5); if (running > 0){ OConsole.oprint(sitename + " is available\n"); } else { OConsole.oprint(sitename + " is down\n"); } } }

### `getExecutionLog`

```java
public static Table getExecutionLog(java.lang.String workflow_name, int start_date, int end_date) throws OException
```

This function retrieves task-logging information from the database based on date. If start_date=0 and end_date=0, the most recent task log created will be retrieved Prerequisites: The workflow specified in the wflow_cfg_name argument must exist in the Workflow Definitions. "status_txt" is related to enumeration WFLOW_RUN_STATUS enum if type_txt="Workflow" else it is related to WFL_JOB_STATUS enum. "status" is a hidden column that is directly related to WFLOW_RUN_STATUS and JOB_RUN_STATUS enum. This column is the integer representation of status_txt. "type" is a hidden column that is directly related to WFLOW_TYPE enum . This column is the integer representation of type_txt. If "type_txt" or "type" indicate that the current row is a Workflow, the current row starts a new Workflow run. If getExecutionLog () returns multiple runs, each run can be identified by the unique "wflow_id" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- workflow_name - The Task Name as shown in Task Listing
- start_date - The starting date to retrieve logged information for this task
- end_date - The last date to retrieve logged information for this task

**Throws**
- OException

**AvsFunction:** WFLOW_GetExecutionLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime setDateTime; String wflowCfgName, wflowStatusTxt, wflowName, jobName = "", jobStatusTxt = ""; int today, wflowStatus, numRows, jobStatus, row = 0; Table wflowLongTable; setDateTime = ODateTime.dtNew(); wflowCfgName = "EOD Workflow"; today = OCalendar.getServerDate(); setDateTime.setDate(today); OConsole.oprint("\nChecking status of " + wflowCfgName + " for"); OConsole.oprint(setDateTime); OConsole.oprint("\n"); //wflowLongTable = Workflow.getExecutionLog(wflowCfgName, today-1, today); wflowLongTable = Workflow.getExecutionLog(wflowCfgName, 0, 0); wflowLongTable.viewTable(); //see if the last running of this Workflow Succeeded or not wflowStatus = wflowLongTable.getInt("status", 1); wflowStatusTxt = wflowLongTable.getString("status_txt", 1); wflowName = wflowLongTable.getString("name", 1); OConsole.oprint("\nLast run ended");OConsole.oprint(wflowLongTable.getDateTime("last_end", 1));OConsole.oprint("\n"); if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_PENDING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_WAITING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_EXECUTING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_EXECUTING_WITH_ERRORS.toInt()){ OConsole.oprint("\n" + wflowName + " has not completed " + wflowLongTable.getString("status_txt",row) +"\n"); } if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_FAILED.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_CANCELLED.toInt()){ numRows = wflowLongTable.getNumRows(); for (row = 2; row <= numRows; row++){ //find failing job jobStatus = wflowLongTable.getInt("status",row); if ((jobStatus == WFL_JOB_STATUS.WFL_JOB_FAILED.toInt()) || (jobStatus == WFL_JOB_STATUS.WFL_JOB_CANCELLED.toInt()) || (jobStatus == WFL_JOB_STATUS.WFL_JOB_TIME_EXPIRED.toInt())){ jobName = wflowLongTable.getString("job_name",row); jobStatusTxt = wflowLongTable.getString("status_txt",row); } } OConsole.oprint("\n" + wflowName + "[" + wflowStatusTxt + "] on job " + jobName + "[" + jobStatusTxt + "]\n"); } if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_FINISHED.toInt()){ OConsole.oprint("\n" + wflowName + "[" + wflowStatusTxt + "]\n"); } } }

### `WflowStartListenStatus`

```java
public static int WflowStartListenStatus(java.lang.String wflow_cfg_name, INotifyUserMsgTableCallback callback, Table clientdata)
```

Start listening to all the events and status changes for the workflow and invoke the callback function when status changes. Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager
- callback - callback function to run when any status change happened to the workflow
- clientdata - data that is passed to the callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_WFLOW_StartListenStatus

**Example:** Not to be called from a plugin.

### `WflowStopListenStatus`

```java
public static void WflowStopListenStatus(java.lang.String wflow_cfg_name)
```

Stop listening to all the events and status changes for the workflow Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_WFLOW_StopListenStatus

**Example:** Not to be called from a plugin.

### `ServiceStartListenStatus`

```java
public static int ServiceStartListenStatus(java.lang.String wflow_cfg_name, INotifyUserMsgTableCallback callback, Table clientdata)
```

Start listening to all the events and status changes for the Domain Services workflow and invoke the callback function when status changes. Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager
- callback - callback function to run when any status change happened to the workflow
- clientdata - data that is passed to the callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SERVICE_StartListenStatus

**Example:** Not to be called from a plugin.

### `ServiceStopListenStatus`

```java
public static void ServiceStopListenStatus(java.lang.String wflow_cfg_name)
```

Stop listening to all the events and status changes for the Domain Services workflow Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SERVICE_StopListenStatus

**Example:** Not to be called from a plugin.

### `OCStartListenStatus`

```java
public static int OCStartListenStatus(java.lang.String wflow_cfg_name, INotifyUserMsgTableCallback callback, Table clientdata)
```

Start listening to all the events and status changes for the Connex workflow and invoke the callback function when status changes. Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager
- callback - callback function to run when any status change happened to the workflow
- clientdata - data that is passed to the callback function

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_OC_StartListenStatus

**Example:** Not to be called from a plugin.

### `OCStopListenStatus`

```java
public static void OCStopListenStatus(java.lang.String wflow_cfg_name)
```

Stop listening to all the events and status changes for the Connex workflow Not to be called from a plugin. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- wflow_cfg_name - configuration name of a workflow in Services Manager

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_OC_StopListenStatus

**Example:** Not to be called from a plugin.

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This will start and then stop a workflow defined in Services Manager as "Op's ANE". String wflow_name; wflow_name = "Op's ANE"; try { Workflow.startWorkflow(wflow_name, 0); } catch (OException oerr) { OConsole.oprint("Unable to start workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } finally { Debug.sleep(20000); } try { Workflow.stopWorkflow(wflow_name); } catch (OException oerr) { OConsole.oprint("Unable to stop workflow " + wflow_name + " ! " + oerr.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, seq; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatus("My EOD I"); num_rows=tmp_table.getNumRows(); for (int row=1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); if (tmp_table.getInt("type", row) == WFLOW_TYPE.WF_WFLOW.toInt()){ wflow_name = tmp_table.getString("name", row); OConsole.oprint("WORKFLOW: " + wflow_name + " status: " + status_test + "\n"); } else { job_name = tmp_table.getString("job_name", row); seq = tmp_table.getInt("sequence", row); OConsole.oprint(" job:" + seq + ": " + job_name + "--status: " + status_test + "\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, seq, timeout; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatus("My EOD I", timeout); num_rows=tmp_table.getNumRows(); for (int row=1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); if (tmp_table.getInt("type", row) == WFLOW_TYPE.WF_WFLOW.toInt()){ wflow_name = tmp_table.getString("name", row); OConsole.oprint("WORKFLOW: " + wflow_name + " status: " + status_test + "\n"); } else{ job_name=tmp_table.getString("job_name", row); seq=tmp_table.getInt("sequence", row); OConsole.oprint(" job:" + seq + ": " + job_name + "--status: " + status_test + "\n"); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatusAll(); tmp_table.viewTable(); num_rows = tmp_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); wflow_name = tmp_table.getString("name", row); job_name = tmp_table.getString("job_name", row); OConsole.oprint ("name: " + wflow_name + " status: " + status_test + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tmp_table; int num_rows, timeout; String wflow_name, status_test, job_name; tmp_table = Workflow.getStatusAll(timeout); tmp_table.viewTable(); num_rows = tmp_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status_test = tmp_table.getString("status_txt", row); wflow_name = tmp_table.getString("name", row); job_name = tmp_table.getString("job_name", row); OConsole.oprint ("name: " + wflow_name + " status: " + status_test + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int running; String sitename; sitename = "msmith EODhost"; running = Workflow.pingRunSite(sitename, 5); if (running > 0){ OConsole.oprint(sitename + " is available\n"); } else { OConsole.oprint(sitename + " is down\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime setDateTime; String wflowCfgName, wflowStatusTxt, wflowName, jobName = "", jobStatusTxt = ""; int today, wflowStatus, numRows, jobStatus, row = 0; Table wflowLongTable; setDateTime = ODateTime.dtNew(); wflowCfgName = "EOD Workflow"; today = OCalendar.getServerDate(); setDateTime.setDate(today); OConsole.oprint("\nChecking status of " + wflowCfgName + " for"); OConsole.oprint(setDateTime); OConsole.oprint("\n"); //wflowLongTable = Workflow.getExecutionLog(wflowCfgName, today-1, today); wflowLongTable = Workflow.getExecutionLog(wflowCfgName, 0, 0); wflowLongTable.viewTable(); //see if the last running of this Workflow Succeeded or not wflowStatus = wflowLongTable.getInt("status", 1); wflowStatusTxt = wflowLongTable.getString("status_txt", 1); wflowName = wflowLongTable.getString("name", 1); OConsole.oprint("\nLast run ended");OConsole.oprint(wflowLongTable.getDateTime("last_end", 1));OConsole.oprint("\n"); if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_PENDING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_WAITING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_EXECUTING.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_EXECUTING_WITH_ERRORS.toInt()){ OConsole.oprint("\n" + wflowName + " has not completed " + wflowLongTable.getString("status_txt",row) +"\n"); } if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_FAILED.toInt() || wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_CANCELLED.toInt()){ numRows = wflowLongTable.getNumRows(); for (row = 2; row <= numRows; row++){ //find failing job jobStatus = wflowLongTable.getInt("status",row); if ((jobStatus == WFL_JOB_STATUS.WFL_JOB_FAILED.toInt()) || (jobStatus == WFL_JOB_STATUS.WFL_JOB_CANCELLED.toInt()) || (jobStatus == WFL_JOB_STATUS.WFL_JOB_TIME_EXPIRED.toInt())){ jobName = wflowLongTable.getString("job_name",row); jobStatusTxt = wflowLongTable.getString("status_txt",row); } } OConsole.oprint("\n" + wflowName + "[" + wflowStatusTxt + "] on job " + jobName + "[" + jobStatusTxt + "]\n"); } if (wflowStatus == WFLOW_RUN_STATUS.WFL_STATUS_FINISHED.toInt()){ OConsole.oprint("\n" + wflowName + "[" + wflowStatusTxt + "]\n"); } } }
```

```java
Not to be called from a plugin.
```

## Provenance

Embedded pages: `Workflow.html`, `Workflow_1.html`
