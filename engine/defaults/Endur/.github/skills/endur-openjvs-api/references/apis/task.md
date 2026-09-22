# Task

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Task extends java.lang.Object`

This class provides functions to execute an OpenLink Plugin Task.

## Constructors

### `Task`

```java
public Task()
```

No description documented.

## Methods

### `TaskRun`

```java
public static Table TaskRun(java.lang.String task_name, Table argt) throws OException
```

This toolkit function executes an OpenLink task by name. The function accepts a table of arguments (argt) and returns the returnt table from the task. In V80R2+, Argument Tables may now be modified in parameter scripts & main scripts. When the Task is completed, the argument table in the calling Toolkit application remains unchanged (e.g. if rows are added to the argument table in a parameter script, the added rows will be present in the argument table in the main script but will not be present after the task has completed and returned back to the calling Toolkit application). Also in V80R2+, Return Tables should only be modified in the Main Script and not in the Param Script.

**Parameters**
- task_name - The name of the task to execute
- argt - A Table of data to pass to the Task

**Returns:** This function returns the Table (long) that is returned from the Task.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TASK_Run

**Example:** Toolkit function. No example.

### `TaskRun`

```java
public static Table TaskRun(int avs_task_id, Table argt) throws OException
```

This toolkit function executes an OpenLink task by id. The function accepts a table of arguments (argt) and returns the returnt table from the task. The Task Id is created when saving a Task, through the Trading Manager.

**Parameters**
- avs_task_id - The Id of the Task to execute
- argt - A Table of data to pass to the Task

**Returns:** returns the Table (long) that is returned from the Task.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TASK_RunById

**Example:** Toolkit function. No example.

### `TaskRunToFile`

```java
public static int TaskRunToFile(java.lang.String task_name, java.lang.String export_file_name) throws OException
```

This toolkit function executes an OpenLink task by name. The function creates an argt table with a column named 'ExportFileName' of type COL_STRING. The function is intended to be used to pass export file names to tasks.

**Parameters**
- task_name - The name of the task to execute
- export_file_name - The Export File Name to pass to the Plugins via the argt table.

**Returns:** This function returns 1 on success or 0 otherwise.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_TASK_RunToFile

**Example:** Toolkit function. No example.

### `runPlugin`

```java
public static Table runPlugin(int plugin_id) throws OException
```

Given plugin id run a plugin in a worker engine via the Task mechanism. PREREQUISITES: getScriptId must be used to obtain script id.

**Parameters**
- plugin_id - Plugin Id

**Returns:** Return table.

**Throws**
- OException - Throws OException

**AvsFunction:** TK_TASK_RunPluginById

**Example:** package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by id\n"); int script = Task.getPluginId("test.taskrunscripttest.TaskRunScriptByName"); Task.runPlugin(script); } }

### `runPlugin`

```java
public static Table runPlugin(int plugin_id, Table argt) throws OException
```

Given plugin id run a plugin in a worker engine via the Task mechanism. PREREQUISITES: getScriptId must be used to obtain script id. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- plugin_id - Plugin Id
- argt - Arguments table or null

**Returns:** Return table.

**Throws**
- OException - Throws OException

**AvsFunction:** TK_TASK_RunPluginById

**Example:** package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by id\n"); int script = Task.getPluginId("test.taskrunscripttest.TaskRunScriptByName"); Table argt = Table.tableNew("argt"); Task.runPlugin(script, argt); } }

### `runPlugin`

```java
public static Table runPlugin(java.lang.String plugin_name) throws OException
```

Given plugin name run a plugin in a worker engine via the Task mechanism.

**Parameters**
- plugin_name - Plugin name

**Returns:** Return table (returnt).

**Throws**
- OException - Throws OException

**AvsFunction:** TK_TASK_RunPluginByName

**Example:** package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by name\n"); Task.runPlugin("test.taskrunscripttest.TaskRunScriptByName"); } }

### `runPlugin`

```java
public static Table runPlugin(java.lang.String plugin_name, Table argt) throws OException
```

Given plugin name run a plugin in a worker engine via the Task mechanism.

**Parameters**
- plugin_name - Plugin name
- argt - Optional arguments table

**Returns:** Return table (returnt).

**Throws**
- OException - Throws OException

**AvsFunction:** TK_TASK_RunPluginByName

**Example:** package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by name\n"); Table argt = Table.tableNew("argt"); Task.runPlugin("test.taskrunscripttest.TaskRunScriptByName", argt); } }

### `getPluginId`

```java
public static int getPluginId(java.lang.String plugin_name) throws OException
```

No description documented.

**Parameters**
- plugin_name -

**Throws**
- OException

**AvsFunction:** TK_TASK_GetPluginId

### `GetRunningJobsCount`

```java
public static int GetRunningJobsCount() throws OException
```

Returns a count of running jobs. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A count of running jobs.

**Throws**
- OException

**AvsFunction:** TK_TASK_GetRunningJobsCount

**Example:** import com.olf.openjvs.*; public class Test_Task_GetRunningJobsCountScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Getting a count of running jobs..\n"); int numRunningJobs = Task.GetRunningJobsCount(); OConsole.oprint("Number of running jobs: " + numRunningJobs); } }

### `GetRunningJobs`

```java
public static Table GetRunningJobs() throws OException
```

Returns a table of running jobs. MINIMUM_SYSTEM_VERSION: V11

**Returns:** A table of running jobs.

**Throws**
- OException

**AvsFunction:** TK_TASK_GetRunningJobs

**Example:** import com.olf.openjvs.*; public class Test_Task_GetRunningJobsScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Getting table of running jobs...\n"); Table runningJobsTable = Task.GetRunningJobs(); runningJobsTable.viewTable(); runningJobsTable.destroy(); } }

### `TaskAbortByJobId`

```java
public static int TaskAbortByJobId(int job_id) throws OException
```

If the provided jobid is valid, and it represents a running task on an engine or in the grid, and script logging is enabled, this function will cause the task to abort immediately. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- job_id - Job id of running task

**Returns:** Returns OLF_RETURN_SUCCEED when jobid was valid and script was aborted. On failure throws OException.

**Throws**
- OException - OException is thrown if jobid was not found.

**AvsFunction:** TK_TASK_AbortByJobId

**Example:** package com.customer.testtasks; import com.olf.openjvs.DBase; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.Task; public class Interruptor implements IScript { @Override public void execute(IContainerContext context) throws OException { // TODO Auto-generated method stub int jobid =99999; try { Table jobs =Task.GetRunningJobs(); jobs.setTableName("Tasks"); int cnt = jobs.getNumRows(); if( cnt > 1 ) { jobs.viewTable(); jobid = jobs.getInt("job_id", cnt); OConsole.oprint("Found jobid=" + jobid +"\n"); } else { Table t = Table.tableNew("job_running tasks"); DBase.runSql("select * from job_running where task_log_id != 0 order by start_time desc"); DBase.createTableOfQueryResults( t ); t.viewTable(); if( t.getNumRows() > 0 ) jobid = t.getInt( "task_log_id", 1) ; t.dispose(); } // throws OException in case of errors in aborting Task.TaskAbortByJobId(jobid); } catch (OException e) { OConsole.oprint("Abort by jobid had exception:" + e.toString() ) ; // TODO Auto-generated catch block e.printStackTrace(); } } }

### `TaskGetJobStatusString`

```java
public static java.lang.String TaskGetJobStatusString( TASK_JOB_STATUS status) throws OException
```

A string representation of the TASK_JOB_STATUS passed in. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- status - The status for which to get a string description.

**Returns:** A string representation of the TASK_JOB_STATUS passed in.

**Throws**
- OException

**AvsFunction:** TK_TASK_GetJobStatusString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestTask implements IScript { public void execute(IContainerContext context) throws OException { Table jobStatus = Task.TaskGetJobStatusByJobId(27964); int jobStatusInt = jobStatus.getInt("job_status", 1); String jobStatusString = Task.TaskGetJobStatusString(TASK_JOB_STATUS.fromInt(jobStatusInt)); OConsole.print(jobStatusString); } }

### `TaskGetJobStatusByJobId`

```java
public static Table TaskGetJobStatusByJobId(int job_id) throws OException
```

Status of the supplied job id. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- job_id -

**Returns:** Status of supplied job id.

**Throws**
- OException

**AvsFunction:** TK_TASK_GetJobStatusByJobId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestTask implements IScript { public void execute(IContainerContext context) throws OException { Table jobStatus = Task.TaskGetJobStatusByJobId(27964); int jobStatusInt = jobStatus.getInt("job_status", 1); String jobStatusString = Task.TaskGetJobStatusString(TASK_JOB_STATUS.fromInt(jobStatusInt)); OConsole.print(jobStatusString); } }

## Source examples

```java
Toolkit function. No example.
```

```java
package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by id\n"); int script = Task.getPluginId("test.taskrunscripttest.TaskRunScriptByName"); Task.runPlugin(script); } }
```

```java
package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by id\n"); int script = Task.getPluginId("test.taskrunscripttest.TaskRunScriptByName"); Table argt = Table.tableNew("argt"); Task.runPlugin(script, argt); } }
```

```java
package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by name\n"); Task.runPlugin("test.taskrunscripttest.TaskRunScriptByName"); } }
```

```java
package test.taskrunscripttest; import com.olf.openjvs.*; public class TaskRunScriptTestScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("run script by name\n"); Table argt = Table.tableNew("argt"); Task.runPlugin("test.taskrunscripttest.TaskRunScriptByName", argt); } }
```

```java
import com.olf.openjvs.*; public class Test_Task_GetRunningJobsCountScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Getting a count of running jobs..\n"); int numRunningJobs = Task.GetRunningJobsCount(); OConsole.oprint("Number of running jobs: " + numRunningJobs); } }
```

```java
import com.olf.openjvs.*; public class Test_Task_GetRunningJobsScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Getting table of running jobs...\n"); Table runningJobsTable = Task.GetRunningJobs(); runningJobsTable.viewTable(); runningJobsTable.destroy(); } }
```

```java
package com.customer.testtasks; import com.olf.openjvs.DBase; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Table; import com.olf.openjvs.Task; public class Interruptor implements IScript { @Override public void execute(IContainerContext context) throws OException { // TODO Auto-generated method stub int jobid =99999; try { Table jobs =Task.GetRunningJobs(); jobs.setTableName("Tasks"); int cnt = jobs.getNumRows(); if( cnt > 1 ) { jobs.viewTable(); jobid = jobs.getInt("job_id", cnt); OConsole.oprint("Found jobid=" + jobid +"\n"); } else { Table t = Table.tableNew("job_running tasks"); DBase.runSql("select * from job_running where task_log_id != 0 order by start_time desc"); DBase.createTableOfQueryResults( t ); t.viewTable(); if( t.getNumRows() > 0 ) jobid = t.getInt( "task_log_id", 1) ; t.dispose(); } // throws OException in case of errors in aborting Task.TaskAbortByJobId(jobid); } catch (OException e) { OConsole.oprint("Abort by jobid had exception:" + e.toString() ) ; // TODO Auto-generated catch block e.printStackTrace(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestTask implements IScript { public void execute(IContainerContext context) throws OException { Table jobStatus = Task.TaskGetJobStatusByJobId(27964); int jobStatusInt = jobStatus.getInt("job_status", 1); String jobStatusString = Task.TaskGetJobStatusString(TASK_JOB_STATUS.fromInt(jobStatusInt)); OConsole.print(jobStatusString); } }
```

## Provenance

Embedded pages: `Task.html`, `Task_1.html`
