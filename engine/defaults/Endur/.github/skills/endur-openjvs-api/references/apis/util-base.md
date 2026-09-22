# UtilBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class UtilBase extends java.lang.Object`

This class provides different utility functions such as lunching AFE requests, handling user files and directories, accessing the system enviroments and dealing with data warhousing.

## Constructors

### `UtilBase`

```java
public UtilBase()
```

No description documented.

## Methods

### `exitSucceed`

```java
public static final void exitSucceed()
```

This method causes the plugin to end with a return status of 'Succeeded'

**AvsFunction:** EXIT_Succeed()

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR: " + e.getMessage()); abTran.destroy(); Util.exitFail(); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitSucceed(); }

### `exitFail`

```java
public static final void exitFail()
```

This method causes the plugin to end by throwing an JvsExitException and sets the plugin return status to 'Failed'. The preferred method to 'Fail' a plugin is to throw a new OException or to not catch the existing exception.

**AvsFunction:** EXIT_Fail

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR: " + e.getMessage()); abTran.destroy(); Util.exitFail(); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitSucceed(); }

### `exitFail`

```java
public static final void exitFail(java.lang.String userMessage)
```

This method causes the plugin to end by throwing an JvsExitException and sets the plugin return status to 'Failed'. The preferred method to 'Fail' a plugin is to throw a new OException or to not catch the existing exception.

**Parameters**
- userMessage - A string to append to the message returned.

**AvsFunction:** EXIT_Fail

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { abTran.destroy(); Util.exitFail(e.getMessage()); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitSucceed(); }

### `exitTerminate`

```java
@Deprecated public static final void exitTerminate(int status)
```

Deprecated. As of release V19, this function maps to exitFail or exitSucceed without causing a process restart. It is recommended to use the appropriate parameter to set a free memory threshold to trigger restart of engines. Use exitFail or exitSucceed instead This method causes the plugin AND the script engine to stop and sets the plugin return status to 'Succeeded' or 'Failed' based on the value of status. if value is JvsExitException.FAIL_TERMINATE(3) it will terminate with a failure status if value is JvsExitException.SUCCEED_TERMINATE(2) it will terminate with a success status For backward compatibility passing JvsExitException.FAIL(0) as the status will terminate the engine and report a failure status and passing JvsExitException(1) as the status will terminate the engine and report a success status

**Parameters**
- status - The status of the plugin

**AvsFunction:** EXIT_Terminate

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR:" + e.getMessage()); abTran.destroy(); Util.exitTerminate(JvsExitException.FAIL_TERMINATE); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitTerminate(JvsExitException.SUCCEED_TERMINATE); }

### `exitSucceed`

```java
public static final void exitSucceed( Table data)
```

This method causes the plugin to exit with a status of 'Succeeded' and logs the Table parameter to the plugin log.

**Parameters**
- data - The table of data to log.

**AvsFunction:** EXIT_Succeed

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { abTran.addCol("errorMessage", COL_TYPE_ENUM.COL_STRING); abTran.addRow(); abTran.setString("errorMessage", 1, e.getMessage()); Util.exitFail(abTran); } abTran.defaultFormat(); Util.exitSucceed(abTran); }

### `exitFail`

```java
public static final void exitFail( Table data)
```

This method causes the plugin to exit with a status of 'Failed' and logs the Table parameter to the plugin log. The preferred method to 'Fail' a plugin is to throw a new OException or to not catch the existing exception.

**Parameters**
- data - The table of data to log.

**AvsFunction:** EXIT_Fail

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { abTran.addCol("errorMessage", COL_TYPE_ENUM.COL_STRING); abTran.addRow(); abTran.setString("errorMessage", 1, e.getMessage()); Util.exitFail(abTran); } abTran.defaultFormat(); Util.exitSucceed(abTran); }

### `exitTerminate`

```java
@Deprecated public static final void exitTerminate(int status, Table data)
```

Deprecated. As of release V19, this function maps to exitFail or exitSucceed without causing a process restart. It is recommended to use the appropriate parameter to set a free memory threshold to trigger restart of engines. Use exitFail or exitSucceed instead This method causes the plugin AND the script engine to stop and sets the plugin return status to 'Succeeded' or 'Failed' based on the value of status. if value is JvsExitException.FAIL_TERMINATE(3) it will terminate with a failure status if value is JvsExitException.SUCCEED_TERMINATE(2) it will terminate with a success status For backward compatibility passing JvsExitException.FAIL(0) as the status will terminate the engine and report a failure status and passing JvsExitException(1) as the status will terminate the engine and report a success status

**Parameters**
- status - The status of the plugin
- data - The table of data to log

**AvsFunction:** EXIT_Terminate

**Example:** public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR:" + e.getMessage()); abTran.destroy(); Util.exitTerminate(JvsExitException.FAIL_TERMINATE); } abTran.defaultFormat(); Util.exitTerminate(JvsExitException.SUCCEED_TERMINATE, abTran); }

### `getEnv`

```java
public static java.lang.String getEnv(java.lang.String env) throws OException
```

Gets the value of an environment variable. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- env - The name of the environment variable.

**Returns:** This method returns the value of the environment variable on success or null on a failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_GetEnv

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String envVariable; envVariable = Util.getEnv("AB_OUTDIR"); if (envVariable == null) throw new OException("Invalid environment variable specified."); if (envVariable.isEmpty()) OConsole.oprint("Environment variable is not set."); OConsole.oprint("The value of AB_OUTDIR is " + envVariable); return; } }

### `unicodeIsEnabled`

```java
public static int unicodeIsEnabled() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** UNICODE_GetEnabled

**Example:** Not to be called from a plugin

### `runScript`

```java
public static int runScript(java.lang.String scriptName, Table argt, Table returnt) throws OException
```

This function executes the scirpt by name. The calling script creates the argument table and return table for the called (sub) script. If the sub script alters the data in the argument table and return table, it will be available by the calling script. These methods are here for backwards compatibility and should not be used going forward.

**Parameters**
- scriptName - The name of the script to run.
- argt - An allocated table that will serve as the argt for the script that is being executed.
- returnt - An allocated table that will serve as the returnt for the script you are executing.

**Throws**
- OException

**AvsFunction:** CTX_SOLUTION_RunGenericByName

**Example:** package com.customer.GlossaryExample; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval; Table argt, returnt; script_name = "MyTestScript"; argt = Table.tableNew("Argument Table"); returnt = Table.tableNew("Return Table"); retval = Util.runScript(script_name, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }

### `runScript`

```java
public static int runScript(int scriptId, Table argt, Table returnt) throws OException
```

This function executes the scirpt by id. The calling script creates the argument table and return table for the called (sub) script. If the sub script alters the data in the argument table and return table, it will be available by the calling script. These methods are here for backwards compatibility and should not be used going forward.

**Parameters**
- scriptId - The unique id of the script to be run.
- argt - An allocated table that will serve as the argt for the script that is being executed.
- returnt - An allocated table that will serve as the returnt for the script that is being executed.

**Throws**
- OException

**AvsFunction:** CTX_SOLUTION_RunGenericById

**Example:** package com.customer.GlossaryExample; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval, script_id; Table argt, returnt; script_name = "MyTestScript"; script_id = Ref.getValue(SHM_USR_TABLES_ENUM.SCRIPT_TABLE, script_name); argt = Table.tableNew(); returnt = Table.tableNew("Return Table"); retval = Util.runScript(script_id, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }

### `reportGetDirForDate`

```java
public static java.lang.String reportGetDirForDate(int jd) throws OException
```

Gets the path of the Endur/Findur default report directory for the given julian date. If the directory does not already exist, this function will create it. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - The julian date for which the default report directory path is to be returned.

**Returns:** This method returns the report directory for a specific date on success amd a null on failure.

**Throws**
- OException

**AvsFunction:** REPORT_GetDirForDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the location of the (virtual) directory // containing reports for 30-Nov-2000 (julian date 36858). int dirDate; String rept_dir; dirDate = OCalendar.parseString("01-Jan-2014"); rept_dir = Util.reportGetDirForDate(dirDate); OConsole.oprint(rept_dir); } }

### `reportGetDirForToday`

```java
public static java.lang.String reportGetDirForToday() throws OException
```

Gets the path of the Endur/Findur default report directory for the Current Date. If the directory does not already exist, this function will create it. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns the report directory for the current date on success amd a null on failure.

**Throws**
- OException

**AvsFunction:** REPORT_GetDirForToday

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the location of the (virtual) directory // containing reports for today's (i.e. the current) system date. String rept_dir; rept_dir = Util.reportGetDirForToday(); OConsole.oprint(rept_dir); } }

### `importGetImportDir`

```java
public static java.lang.String importGetImportDir() throws OException
```

Gets the value of the AB_IMPORTDIR environment variable. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The value of the AB_IMPORTDIR environment variable on success. It returns null on failure.

**Throws**
- OException

**AvsFunction:** IMPORT_GetImportDir

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = null; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); input_file = argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = Import.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = Import.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag , 0); //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table=Import.getDestination(import_table, "TRAN"); side_table=Import.getDestination(import_table, "SIDE"); profile_input_table = Import.getDestination(import_table, "PROFILE"); shared_table = Import.getDestination(import_table, "SHARED"); if (Import.addObject(import_table, "name_of_object") == 0){ // error processing } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = Import.getDestination(import_table, "TRAN"); destination_table.viewTable(); Import.importDestroyTable(import_table); } }

### `errorInitLog`

```java
public static void errorInitLog(java.lang.String filename) throws OException
```

Initializes the specified file by making it an empty text file. If the file already exists, it will be overwritten as an empty text file. If it does not already exist, it will be created. If a full path is not specified, the log file is written to the report directory for the current date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The full path and filename of the file to be initialized.

**Throws**
- OException

**AvsFunction:** ERROR_InitLog

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String fileName; fileName = "TestLog.txt"; Util.errorInitLog(fileName); Util.errorLogMessage(fileName, "INFO", "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorLogMessage(fileName, "ERROR", "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorLogMessage(fileName, "INFO", "Plugin completed."); } return; } }

### `errorWriteString`

```java
public static void errorWriteString(java.lang.String filename, java.lang.String err_string) throws OException
```

Adds a row to the specified file beginning with a date/time stamp and ending with the text of err_string. For example, if err_string="No agreement in place for deal 12345," the added row would look something like this: <18 Sep 2003 08:31:21>: No agreement in place for deal 12345 If the file does not already exist, it will be created as a text file. If the file already exists as a text file, the new row will be added at the end of the file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The full path and filename of the file to which a new row will be added.
- err_string - The text string to follow the date/time stamp on the new row added to filename.

**Throws**
- OException

**AvsFunction:** ERROR_WriteString

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String logFileName; logFileName = "helloworld.log"; Util.errorInitLog(logFileName); Util.errorWriteString(logFileName, "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorWriteString(logFileName, "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorWriteString(logFileName, "Plugin completed."); } return; } }

### `scriptImport`

```java
public static int scriptImport(java.lang.String filename, java.lang.String script_name, int type) throws OException
```

Import a script source code file and save it into the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the filename including path
- script_name - The name the script receieves in the database.
- type - 0 = param script, 1 = main script, 2 = display script

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on succes and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_Import

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { // Valid scripts types are: // Param = 0 // Main = 1 // Display = 2 String filename = "imported_script.mls"; String script_name = "imported_script"; try { Util.scriptImport(filename, script_name, 1); } catch (OException e) { throw new OException(e.getMessage()); } return; } }

### `scriptDelete`

```java
@Deprecated public static int scriptDelete(int script_id) throws OException
```

Deprecated.

**Parameters**
- script_id - The unique id of the script to delete.

**Throws**
- OException

**AvsFunction:** SCRIPT_Delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int row, script_id, retval; String scriptName; Table allPlugins; scriptName = "plugin_name"; allPlugins = PluginUtil.getListBy(); allPlugins.sortCol("node_name"); if ((row = allPlugins.findString("node_name", scriptName, SEARCH_ENUM.FIRST_IN_GROUP)) > 0) { script_id = allPlugins.getInt("client_data_id", row); retval = Util.scriptDelete(script_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Unable to delete script " + scriptName); } else throw new OException("Invalid script name " + scriptName); allPlugins.destroy(); return; } }

### `taskCreate`

```java
public static int taskCreate(java.lang.String task_name) throws OException
```

This function creates a new task. If the task already exists, it will be updated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of the task to create/update.

**Returns:** This method returns a 1 on a successfull new insert and a 2 when the task is being updated. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_Create

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName; taskName = "Auto Created Task"; try { retval = Util.taskCreate(taskName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }

### `taskCreate`

```java
public static int taskCreate(java.lang.String task_name, java.lang.String param_name) throws OException
```

This function creates a new task. If the task already exists, it will be updated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of the task to create/update.
- param_name - The name of parameter plugin.

**Returns:** This method returns a 1 on a successfull new insert and a 2 when the task is being updated. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_Create

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; try { retval = Util.taskCreate(taskName, paramName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }

### `taskCreate`

```java
public static int taskCreate(java.lang.String task_name, java.lang.String param_name, java.lang.String main_name) throws OException
```

This function creates a new task. If the task already exists, it will be updated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of the task to create/update.
- param_name - The name of parameter plugin.
- main_name - The name of main plugin

**Returns:** This method returns a 1 on a successfull new insert and a 2 when the task is being updated. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_Create

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; try { retval = Util.taskCreate(taskName, paramName, mainName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }

### `taskCreate`

```java
public static int taskCreate(java.lang.String task_name, java.lang.String param_name, java.lang.String main_name, java.lang.String page_viewer_name) throws OException
```

This function creates a new task. If the task already exists, it will be updated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of the task to create/update.
- param_name - The name of parameter plugin.
- main_name - The name of main plugin
- page_viewer_name - The name of the page viewer plugin

**Returns:** This method returns a 1 on a successfull new insert and a 2 when the task is being updated. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_Create

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName, pageViewerName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; pageViewerName = ""; try { retval = Util.taskCreate(taskName, paramName, mainName, pageViewerName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }

### `taskCreate`

```java
public static int taskCreate(java.lang.String task_name, java.lang.String param_name, java.lang.String main_name, java.lang.String page_viewer_name, java.lang.String output_name) throws OException
```

This function creates a new task. If the task already exists, it will be updated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The name of the task to create/update.
- param_name - The name of parameter plugin.
- main_name - The name of main plugin
- page_viewer_name - The name of the page viewer plugin
- output_name - The name of the output plugin.

**Returns:** This method returns a 1 on a successfull new insert and a 2 when the task is being updated. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_Create

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName, pageViewerName, outputName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; pageViewerName = ""; outputName = ""; try { retval = Util.taskCreate(taskName, paramName, mainName, pageViewerName, outputName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }

### `userCanAccess`

```java
public static int userCanAccess(int i) throws OException
```

Determines if the user has the security privileges specified. The function userCanAccess is used to determine whether the current user is authorized for the security object specified by security_object_id. int , The security object id to check against. These are found in the database table names objects. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i - The unique id of the security privilege to check.

**Returns:** The method returns 1 if the user has the security privilege or 0 if they do not.

**Throws**
- OException

**AvsFunction:** SCRIPT_user_can_access

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int securityObjectId; String securityObjectName; securityObjectName = "Task Full Edit"; securityObjectId = Ref.getValue(SHM_USR_TABLES_ENUM.OBJECTS_TABLE, securityObjectName); if (Util.userCanAccess(securityObjectId) == 1) OConsole.oprint("User has '" + securityObjectName + "' enabled.\n"); else OConsole.oprint("User does not have '" + securityObjectName + "' enabled.\n"); return; } }

### `scriptPostStatus`

```java
public static int scriptPostStatus(java.lang.String status_str) throws OException
```

1) Posts the string parameter on the Script Monitor panel in System Monitor screen, under the script status column for the running job. 2) Saves the string to the op services log. This function would be used when the user wishes to indicate some information to the Script Monitor screen, and preserve the status string in the log for future reference. Context: It will save the status to the log for individually run tasks or scripts, and for post processing scripts. It will post the status on the Script Monitor screen under all circumstances. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- status_str - a null-terminated string.

**Returns:** This method returns non zero on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_PostStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int my_ref_num; Table ret_table; my_ref_num = retrieveRefNum(); OConsole.oprint("testing Util.exitFail()"); Util.scriptPostStatus("starting Util.exitFail test Reference: " + my_ref_num + "\n"); ret_table = Table.tableNew("testing"); ret_table.addCol("ref_num", COL_TYPE_ENUM.COL_INT); ret_table.setColTitle("ref_num", "Reference #"); ret_table.addRow(); ret_table.setInt("ref_num", 1, my_ref_num); Util.exitFail(ret_table); } // Retrieve the reference # public int retrieveRefNum() throws OException{ int today, day_one, num_rows, status, ref_num = 0, post_num_rows; String script_name, status_txt = "", post; Table all_log_table, script_table, script_results, result_data, posted_data; today = OCalendar.getServerDate(); day_one = OCalendar.getSOM(today); script_name = "Testing Util.exitFail"; //supporting script name //get all script runs since the begining of the current month, exercise to show date usage all_log_table = Util.scriptGetExecutionLog(script_name, day_one, today); all_log_table.viewTable(); all_log_table.destroy(); //Get Latest Script Run. A script run outside of a task, creates a temporary task. Viewing //the task status allows a user to tell if the script succeeded or not. script_table = Util.scriptGetExecutionLog(script_name, 0, 0); script_table.viewTable(); num_rows = script_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status = script_table.getInt("task_status", row); if (status == TASK_JOB_STATUS.JOB_INITIALIZING.toInt()){ status_txt = "not yet submitted"; } else if (status == TASK_JOB_STATUS.JOB_WAITING.toInt()){ status_txt = "waiting to run"; } else if (status == TASK_JOB_STATUS.JOB_READY.toInt()){ status_txt = "ready to run"; } else if (status == TASK_JOB_STATUS.JOB_BLOCKED.toInt()){ status_txt = "due to run, but awaiting resources"; } else if (status == TASK_JOB_STATUS.JOB_SUBMITTING.toInt()){ status_txt = "script engine confirmation for submitted job not yet recevied"; } else if (status == TASK_JOB_STATUS.JOB_RUNNING.toInt()){ status_txt = "a script engine is running the job"; } else if (status == TASK_JOB_STATUS.JOB_SCRENG_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_PARAM_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_DISP_COMPILE_ERR.toInt()){ status_txt = "compilation error"; } else if (status == TASK_JOB_STATUS.JOB_SUCCEEDED.toInt()){ status_txt = "job succeeded"; } else if (status == TASK_JOB_STATUS.JOB_FAILED.toInt()){ status_txt = "job failed"; } else if (status == TASK_JOB_STATUS.JOB_ABORTED.toInt()){ status_txt = "user stopped job"; } else if (status == TASK_JOB_STATUS.JOB_ORPHAN.toInt()){ status_txt = "job completed but parent has died"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_READY.toInt()){ status_txt = "The ENGINE crashed, will submit again with a new engine"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_FAIL.toInt()){ status_txt = "The engine crashed more than once. Not resubmitting"; } else if (status == TASK_JOB_STATUS.JOB_XMIT_FAIL.toInt()){ status_txt = "transmission failure to script engine"; } OConsole.oprint(script_name + "- Status: " + status_txt + "\n"); // Now get our reference # script_results = script_table.getTable("script_results", row); result_data = script_results.getTable("result_data", 1); if (Table.isTableValid(result_data) != 0){ ref_num = result_data.getInt("ref_num",1); OConsole.oprint("My reference #: " + ref_num + "\n"); } // Now OConsole.oprint out the Posted Statuses posted_data = script_results.getTable("status_data", row); post_num_rows = posted_data.getNumRows(); for (int post_row = 1; post_row <= post_num_rows; post_row++){ post = posted_data.getString("status_str", post_row); OConsole.oprint("Posted Status #" + post_row + " " + post +"\n"); } } script_table.destroy(); return ref_num; } }

### `versionCompare`

```java
public static int versionCompare(int major) throws OException
```

This function is used to compare the current version of the software to a particular version. This is used to perform tasks where the procedure may have changed between versions of the system. The current version number can be found by hitting the information button on the Endur/Findur control panel under the label "Code DB Schema". It is in the form of A.B.CCCC. Where A is the major number, B is the minor number and CCCC is the revision number. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- major - The major number of the version. This must be higher than 3.

**Returns:** If you are running an Endur version above/higher/newer then the version you are checking (the version in the method args) you will get -1 If you are running an Endur version equal to the version you are checking (the version in the method args) you will get 0. If you are running an Endur version below/lower/older then the version you are checking (the version in the method args) you will get 1

**Throws**
- OException

**AvsFunction:** SCRIPT_VERSION_Compare

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with any version of 17 while running 18.0, it will return -1 retval = Util.versionCompare(17); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.X"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.X"); } else { OConsole.oprint("The current Endur/Findur version is V17.X"); } } }

### `versionCompare`

```java
public static int versionCompare(int major, int minor) throws OException
```

This function is used to compare the current version of the software to a particular version. This is used to perform tasks where the procedure may have changed between versions of the system. The current version number can be found by hitting the information button on the Endur/Findur control panel under the label "Code DB Schema". It is in the form of A.B.CCCC. Where A is the major number, B is the minor number and CCCC is the revision number. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- major - The major number of the version. This must be higher than 3.
- minor - The minor number of the version. This can be -1 in which case only the major number is checked.

**Returns:** If you are running an Endur version above/higher/newer then the version you are checking (the version in the method args) you will get -1 If you are running an Endur version equal to the version you are checking (the version in the method args) you will get 0. If you are running an Endur version below/lower/older then the version you are checking (the version in the method args) you will get 1

**Throws**
- OException

**AvsFunction:** SCRIPT_VERSION_Compare

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with 17.0 while running 18.0, it will return -1 retval = Util.versionCompare(17, 0, 0); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.0"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.0"); } else { OConsole.oprint("The current Endur/Findur version is V17.0"); } } }

### `versionCompare`

```java
public static int versionCompare(int major, int minor, int revision) throws OException
```

This function is used to compare the current version of the software to a particular version. This is used to perform tasks where the procedure may have changed between versions of the system. The current version number can be found by hitting the information button on the Endur/Findur control panel under the label "Code DB Schema". It is in the form of A.B.CCCC. Where A is the major number, B is the minor number and CCCC is the revision number. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- major - The major number of the version. This must be higher than 3.
- minor - The minor number of the version. This can be -1 in which case only the major number is checked.
- revision - The revision number of the version. This can be -2 in which case only the major and minor numbers are checked.

**Returns:** If you are running an Endur version above/higher/newer then the version you are checking (the version in the method args) you will get -1 If you are running an Endur version equal to the version you are checking (the version in the method args) you will get 0. If you are running an Endur version below/lower/older then the version you are checking (the version in the method args) you will get 1

**Throws**
- OException

**AvsFunction:** SCRIPT_VERSION_Compare

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with 17.0 while running 18.0, it will return -1 retval = Util.versionCompare(17, 0, 0); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.0.XXXX"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.0.XXXX"); } else { OConsole.oprint("The current Endur/Findur version is V17.0.XXXX"); } } }

### `tableLoadQueryList`

```java
public static Table tableLoadQueryList(int group_id) throws OException
```

Retrieves queries that are saved in the database as private for the current user and as public for the given group id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group_id - The group id for which a query list is to be returned. The QUERY_GROUP_ID_ENUM contains the full list of query groups.

**Returns:** A table containing the list of queries.

**Throws**
- OException

**AvsFunction:** SCRIPT_QUERY_GetList

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.QUERY_GROUP_ID_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table qryList; // Load the list of queries assigned to the trading manager qryList = Util.tableLoadQueryList(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); if (qryList.getNumRows() <= 0) OConsole.oprint("No queries for that query group."); qryList.viewTable(); qryList.destroy(); return; } }

### `tableLoadTaskList`

```java
public static Table tableLoadTaskList() throws OException
```

Loads all of the OpenJVS task names and ids currently configured in the database. This function can be used by VB applications that require the display of available OpenJVS tasks for execution. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns a table containing the tasks in teh system.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_list; task_list = Util.tableLoadTaskList(); if (task_list.getNumRows() <= 0) OConsole.oprint("No tasks saved in the system."); task_list.viewTable(); task_list.destroy(); return; } }

### `tableLoadTaskList`

```java
public static Table tableLoadTaskList(int group_id) throws OException
```

Loads all of the OpenJVS task names and ids currently configured in the database. This function can be used by VB applications that require the display of available OpenJVS tasks for execution. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- group_id - This argument is unused

**Returns:** This method returns a table containing the tasks in teh system.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_list; // The argument is unused task_list = Util.tableLoadTaskList(-1); if (task_list.getNumRows() <= 0) OConsole.oprint("No tasks saved in the system."); task_list.viewTable(); task_list.destroy(); return; } }

### `tableLoadTaskListBy`

```java
public static Table tableLoadTaskListBy() throws OException
```

Loads a table in memory with a list of all tasks. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table containing the task information for the parameters listed on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList_by

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; try { task_tbl = Util.tableLoadTaskListBy(); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }

### `tableLoadTaskListBy`

```java
public static Table tableLoadTaskListBy(int dir) throws OException
```

Loads a table in memory with a list of all tasks in the specified task directory, or, if dir=0 or -1, a complete set of tasks in all directories will be loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dir - The task directory. If dir=0 or -1, a complete set of tasks from all directories will be loaded.

**Returns:** A table containing the task information for the parameters listed on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList_by

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all try { task_tbl = Util.tableLoadTaskListBy(dir); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }

### `tableLoadTaskListBy`

```java
public static Table tableLoadTaskListBy(int dir, int category) throws OException
```

Loads a table in memory with a list of all tasks in the specified task directory, or, if dir=0 or -1, a complete set of tasks in all directories will be loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dir - The task directory. If dir=0 or -1, a complete set of tasks from all directories will be loaded.
- category - The task category. This is not implemented so please use 0 or -1

**Returns:** A table containing the task information for the parameters listed on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList_by

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all int category = 0; // category is not implemented for tasks, use 0 or -1 try { task_tbl = Util.tableLoadTaskListBy(dir, category); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }

### `tableLoadTaskListBy`

```java
public static Table tableLoadTaskListBy(int dir, int category, int security_group) throws OException
```

Loads a table in memory with a list of all tasks in the specified task directory, or, if dir=0 or -1, a complete set of tasks in all directories will be loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dir - The task directory. If dir=0 or -1, a complete set of tasks from all directories will be loaded.
- category - The task category. This is not implemented so please use 0 or -1
- security_group - The security group to which each task belongs.

**Returns:** A table containing the task information for the parameters listed on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTaskList_by

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all int category = 0; // category is not implemented for tasks, use 0 or -1 int security_group=-1; security_group = Ref.getValue(SHM_USR_TABLES_ENUM.GROUPS_TABLE, "NONSECURE Task Developers"); try { task_tbl = Util.tableLoadTaskListBy(dir, category, security_group); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }

### `tableLoadBunitListForUser`

```java
public static Table tableLoadBunitListForUser(int int_ext_flag) throws OException
```

Returns a table with a list of business units (internal, external orAll) that have Authorized status. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- int_ext_flag - A flag indicating whether internal, external, or all business units are to be returned. 0=Internal,1=External, -1=All

**Throws**
- OException

**AvsFunction:** TABLE_LoadBunitListForUser

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; int int_ext; int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "Internal"); t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "External"); t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = -1; t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); return; } }

### `tableLoadLegalEntityListForUser`

```java
public static Table tableLoadLegalEntityListForUser(int int_ext_flag) throws OException
```

Returns a table with a list of legal entities (internal, external or all) that have Authorized status. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- int_ext_flag - A flag indicating whether internal or external legal entities are to be returned. 0=Internal,1=External.

**Returns:** A table containing the legal entities.

**Throws**
- OException

**AvsFunction:** TABLE_LoadLegalEntityListForUser

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; int int_ext; int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "Internal"); t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "External"); t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = -1; t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); return; } }

### `tableLoadPfolioListForBunit`

```java
public static Table tableLoadPfolioListForBunit(int bunit) throws OException
```

Returns a table with a list of portfolios associated with the given business unit. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- bunit - The id of the business unit for which a list of portfolios is to be returned.

**Returns:** A list of portfolios.

**Throws**
- OException

**AvsFunction:** TABLE_LoadPfolioListForBunit

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table tPfolio; int bunit; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "CORP TREASURY"); tPfolio = Util.tableLoadPfolioListForBunit(bunit); if (tPfolio.getNumRows() <= 0) OConsole.oprint("No portfolios assigned to the specified business unit"); tPfolio.viewTable(); tPfolio.destroy(); return; } }

### `utilRefreshCache`

```java
public static int utilRefreshCache(java.lang.String scope, java.lang.String depth) throws OException
```

This function is used to clear the cache. If the scope variable is set to "PROCESS" and the depth variable is set to "ENTIRE_CACHE", this function will not clear out any dynamic categories which are only used for the Reval Service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scope - A string value that represents which processes will refresh its cache. Possible values are: "PROCESS" - Only apply the refresh to the current process i.e. Trading Manager or Master or the Script Engine. "SESSION" - Apply the refresh to all the processes in this session. This will affect only the session that called this function. "ALL" - Apply the refresh to all sessions. This will affect all users of the system.
- depth - This value describes the type of refresh operation to perform on the cache. Possible values are: "PENDING_INVAL" - only refresh the items in the cache which may not have the same values as the database. Items in the cache may not have the same value as the database when another session changes the data. This action is only applied to the processes described in the scope parameter. "ENTIRE_CACHE" - refresh all items in the cache. This action is only applied to the processes described in the scope parameter.

**Throws**
- OException

**AvsFunction:** SCRIPT_RefreshCache

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilRefreshCache("PROCESS", "PENDING_INVAL"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshCache failed.")); } return; } }

### `utilRefreshClientPickListCache`

```java
public static int utilRefreshClientPickListCache(java.lang.String scope) throws OException
```

This function is used to manually control the refresh of the cache of client picklists. Context: This function works in any context. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scope - A string value that represents which processes will refresh its cache. Possible values are: "PROCESS" - Only apply the refresh to the current process i.e. Trading Manager or Master or the Script Engine. "SESSION" - Apply the refresh to all the processes in this session. This will affect only the session that called this function. "ALL" - Apply the refresh to all sessions. This will affect all users of the system.

**Throws**
- OException

**AvsFunction:** SCRIPT_RefreshClientPickListCache

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilRefreshClientPickListCache("SESSION"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshClientPickListCache succeeded.")); Util.exitSucceed() ; } else { OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshClientPickListCache failed.")); Util.exitFail(); } } }

### `utilRefreshSharedMemoryLocally`

```java
public static int utilRefreshSharedMemoryLocally() throws OException
```

This function exists in V8.0, but does not do anything. The scripts that use this function will continue to compile. This function does not do anything because shared memory doesn't exist any more in 8.0. It has been replaced with a cache engine. The cache engine does not require special updates the way shared memory did. Sends a message directing the system to refresh the user's local shared memory. Duplicates the behavior of pressing the Reload button on the system main control panel. The Refresh will only occur after the Script in which the " utilRefreshSharedMemoryLocally ()" function has been called and completed. utilRefreshSharedMemoryLocally will refresh historical prices (as will the Static Data Refresh button in the GUI). However, the way the function is built, it sends out a Rendezvous message asking for the data, and the return Rendezvous message is not processed/received until the current process (in this case the OpenJVS script) ends. This means that if you would like to grab the most recent historical prices in anticipation of running a portfolio revaluation, it should be done in a two step process 1) run the script to refresh data 2) run the script to kick off the simulation. In V6.0R2, this is no longer necessary as a new function utilRefreshSharedMemorySynchronously exists. This function is used in scripts that import things, like business units, that are cached in a user's local shared memory. The currency table is updated. The currencies that are being updated can be found in the currency table. The Personnel portfolio 's lists are updated. The security data is updated. Historical Prices (from idx_historical_prices table) are updated. Hourly Historical Prices (from idx_hourly_history table) are updated. TABLES updated include: accint_calc_method, accint_rounding_method, account, account_class, account_type, accounting_method, acct_criteria_view, acct_entry_type, acct_event_group_source, acct_event_ref_view, acct_event_view, acct_ext_criteria_view, acct_feed_type, acct_subledger, acct_subledger_type, activity_type, adj_function, adj_group, agreement, all_type, amount_percent, ane_update_type, annuity, asset_type, atm_spread, auth_ext_user_view, auth_int_user_view, avg_type, bar_status, barrier_in_or_out, barrier_states, barrier_type, buy_sell, calc_sign, capital_adequacy, cash_flow_offset, cash_transfer_type, cflow_type, cis_code, compounding_type, constraint_type, cor_decomp_mthd, corr_lookup_type, country, credit_class, credit_rating, credit_rating_source, credit_risk, currency, currency_zone, date_engine_seq, days_of_week, debit_credit, delivery_code, delivery_type, demand_method, dir_node_type, dir_security_permiss, doc_status, doc_type, document_view, event_source, event_type, evergreen_type, ex_coupon_treatment, expiry_cut, external_confirmation, external_systems, fee_def, fee_volume_calc_type, ftp_index_purpose, fuel_calc_method, full_reset_conv, function_type, functional_group, fx_flt, g_env_origin, gas_phys_calc_method, gas_phys_connection, gas_phys_criteria, gas_phys_deal_type, gas_phys_loc_dir, gas_phys_loc_type, gas_phys_location, gas_phys_path, gas_phys_pipelines, gas_phys_rate_schedule, gas_phys_regions, gas_phys_tran_type, gas_phys_value_pool, gas_phys_zones, geographic_zone, gpt_category, gpt_source, groups, hedge_by_type, hedge_type, hedge_with_type, hol_type, holiday_list, idx_adjustment_matrix_header, idx_class, idx_component, idx_db_status, idx_format, idx_gpt_aif_type, idx_gpt_ins_type, idx_gpt_type, idx_group, idx_hourly_adjust_type, idx_index_type, idx_interp, idx_interp, idx_market, idx_market_data_type, idx_purpose, idx_schedule_adjust_header, idx_status, idx_unit, index_location, initial_term, ins_class, ins_groups, ins_or_tran, ins_price_complex, ins_sub_type, instruments, int_threshold_period, int_transfer, internal_class, internal_confirmation, internal_external, interp_stub, isc_code, job_response, job_status, keep_whole_owner, keep_whole_type, law_type, leg_type, load_shape_header, loss_calc_method, ltp_deal_type, material_type, mdo_feed_type, measure_group, measurement_type, memo_status, message_scope, minimum_maximum, months_of_year, no_yes, non_gbd_roll, nostro_flag, notes_database, notnl_type, objects, off_on, offset_tran_type, ops_service_type, option_status_type, option_strike_field, option_strike_type, option_type, outbound_doc_status, party_class, party_note_type, party_rating, party_status, payment_conv, payment_status, personnel, personnel_license_type, personnel_status, personnel_type, pfolio_result_type, physical_valuation_method, pivot_non_gbd_rule, pivot_ref_roll, pool_asset_type, portfolio, portfolio_groups, portfolio_type, positive_negative, price_adj_level, price_input_format, pricing_apply_transport, pricing_function, pricing_idx_type, pricing_level, pricing_model, pricing_model_attr_types, pricing_model_class, primary_resell, projection_method, prov_status, prov_type, provisional_pay_freq, provisional_unit, publication, put_call, pwr_choice, pwr_control_area, pwr_increment_type, pwr_load_indicator, pwr_locations, pwr_price_band, pwr_product_header_view, pwr_product_matrix_header, pwr_regions, pwr_tran_type, pwr_transmission_paths, pymt_fmla_variable_datatype, pymt_fmla_variable_type, pymt_type, qry_groups, quarterly_class, rate_def, rec_pay, receiver_payer, ref_authorization, ref_source, repo_category, reset_calc_type, reset_conv, reset_holiday_option, reset_rate_method, reval_type, risk_checking_type, risk_class, risk_limit_type, roll_conv, roll_type, round_type, rsk_exception_type, rsk_filter_type, rsk_maturity_buckets, rsk_special_note, rsk_value_types, rtp_update_method, sched_reversal_interval, script_type, service_desc, service_type, settle_adjustment_type, settle_type, sic_code, spotpx_reset_type, states, storage_type, stp_exception_status, superceded, swing_style, time_unit, time_zones, tlink_alloc_types, tlink_flow_types, tlink_price_criterium, today_comparison, tolerance_type, toolsets, trade_maint_type, trading_mode, tran_info_data_type, tran_status_internal, trans_status, trans_type, transport_type, trigger_data_action, true_false, tseries_data_cfg_type, tseries_data_range_type, tseries_decay_factor_type, tseries_missing_data_mthd, tseries_prior_value_mthd, tseries_returns_mthd, tseries_series_sel_types, tseries_vc_calc_mthd, tsvpeer_group, unit_type, update_frequency, val_product_header_view, value_status, var_method, var_summary_group_types, vol_def_type, vol_type, volume_calc_method, volume_calc_period, volume_status, volume_type, yield_basis, yield_calc_method MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_refresh_shared_memory_locally

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Util.utilRefreshSharedMemoryLocally(); } }

### `utilRefreshSharedMemorySynchronously`

```java
public static int utilRefreshSharedMemorySynchronously() throws OException
```

This function exists in V8.0, but does not do anything. The scripts that use this function will continue to compile. This function does not do anything because shared memory doesn't exist any more in 8.0. It has been replaced with a cache engine. The cache engine does not require special updates the way shared memory did. The function updates shared memory in-line. This ensures the rest of the program (an OpenJVS script or a toolkit app) uses valid shared memory data. The function is different from utilRefreshSharedMemoryLocally in the way that it updates shared memory immediately and doesn't wait for an OpenJVS script to finish or a toolkit application to end some continuous scope of code. This function may be necessary only for lengthy script runs. Extensive use of this function may downgrade the script performance. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_refresh_shared_memory_synchronously

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, export_table = Util.NULL_TABLE; Transaction tran_data = Util.NULL_TRAN; t = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(t, "Math.min(tran_num)", "ab_tran", "tran_num > 0 and ins_class = 0 and current_flag = 1 " + " and tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and toolset = " + TOOLSET_ENUM.COM_SWAP_TOOLSET); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); t.destroy(); Util.exitFail(); } if (t.getNumRows() > 0){ Debug.sleep(60 * 1000); // Debug.sleep for a minute try { tran_data = Transaction.retrieve(t.getInt(1, 1)); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + t.getInt(1, 1)); t.destroy(); Util.exitFail(); } // if ext bunit name has changed within the last minute for this // TOOLSET_ENUM.COM_SWAP_TOOLSET transaction the export_table // would have incorrect ab_tran/AT.ext.bunit value without // the Util.utilRefreshSharedMemorySynchronously() call // even though Refresh Shared Memory button has been clicked Util.utilRefreshSharedMemorySynchronously(); export_table = tran_data.createExportTable(1); export_table.viewTable(); tran_data.destroy(); export_table.destroy(); } t.destroy(); } }

### `utilRefreshSharedMemoryGlobally`

```java
public static int utilRefreshSharedMemoryGlobally() throws OException
```

This function exists in V8.0, but does not do anything. The scripts that use this function will continue to compile. This function does not do anything because shared memory doesn't exist any more in 8.0. It has been replaced with a cache engine. The cache engine does not require special updates the way shared memory did. Sends a message directing the system to refresh the local shared memory of all current system users. Duplicates the behavior of all system users pressing the Reload button on the system main control panels. The following items get refreshed when this function gets called: Currency definitions Personnel definitions Security data All items listed in master_alias_table Used in scripts that import things, like business units, that are cached in each user's local shared memory. Security Privilege 23010 (Send Reload Shared Memory Globally) is required to run this function. System users receiving the refresh message are required to have Security privilege 23011 (Receive Reload Shared Memory Data Msg) for the refresh to take place. The currency table is updated. The currencies that are being updated can be found in the currency table. The Personnel portfolio 's lists are updated. The security data is updated. TABLES:accint_calc_method, accint_rounding_method, account, account_class, account_type, accounting_method, acct_criteria_view, acct_entry_type, acct_event_group_source, acct_event_ref_view, acct_event_view, acct_ext_criteria_view, acct_feed_type, acct_subledger, acct_subledger_type, activity_type, adj_function, adj_group, agreement, all_type, amount_percent, ane_update_type, annuity, asset_type, atm_spread, auth_ext_user_view, auth_int_user_view, avg_type, bar_status, barrier_in_or_out, barrier_states, barrier_type, buy_sell, calc_sign, capital_adequacy, cash_flow_offset, cash_transfer_type, cflow_type, cis_code, compounding_type, constraint_type, cor_decomp_mthd, corr_lookup_type, country, credit_class, credit_rating, credit_rating_source, credit_risk, currency, currency_zone, date_engine_seq, days_of_week, debit_credit, delivery_code, delivery_type, demand_method, dir_node_type, dir_security_permiss, doc_status, doc_type, document_view, event_source, event_type, evergreen_type, ex_coupon_treatment, expiry_cut, external_confirmation, external_systems, fee_def, fee_volume_calc_type, ftp_index_purpose, fuel_calc_method, full_reset_conv, function_type, functional_group, fx_flt, g_env_origin, gas_phys_calc_method, gas_phys_connection, gas_phys_criteria, gas_phys_deal_type, gas_phys_loc_dir, gas_phys_loc_type, gas_phys_location, gas_phys_path, gas_phys_pipelines, gas_phys_rate_schedule, gas_phys_regions, gas_phys_tran_type, gas_phys_value_pool, gas_phys_zones, geographic_zone, gpt_category, gpt_source, groups, hedge_by_type, hedge_type, hedge_with_type, hol_type, holiday_list, idx_adjustment_matrix_header, idx_class, idx_component, idx_db_status, idx_format, idx_gpt_aif_type, idx_gpt_ins_type, idx_gpt_type, idx_group, idx_hourly_adjust_type, idx_index_type, idx_interp, idx_interp, idx_market, idx_market_data_type, idx_purpose, idx_schedule_adjust_header, idx_status, idx_unit, index_location, initial_term, ins_class, ins_groups, ins_or_tran, ins_price_complex, ins_sub_type, instruments, int_threshold_period, int_transfer, internal_class, internal_confirmation, internal_external, interp_stub, isc_code, job_response, job_status, keep_whole_owner, keep_whole_type, law_type, leg_type, load_shape_header, loss_calc_method, ltp_deal_type, material_type, mdo_feed_type, measure_group, measurement_type, memo_status, message_scope, minimum_maximum, months_of_year, no_yes, non_gbd_roll, nostro_flag, notes_database, notnl_type, objects, off_on, offset_tran_type, ops_service_type, option_status_type, option_strike_field, option_strike_type, option_type, outbound_doc_status, party_class, party_note_type, party_rating, party_status, payment_conv, payment_status, personnel, personnel_license_type, personnel_status, personnel_type, pfolio_result_type, physical_valuation_method, pivot_non_gbd_rule, pivot_ref_roll, pool_asset_type, portfolio, portfolio_groups, portfolio_type, positive_negative, price_adj_level, price_input_format, pricing_apply_transport, pricing_function, pricing_idx_type, pricing_level, pricing_model, pricing_model_attr_types, pricing_model_class, primary_resell, projection_method, prov_status, prov_type, provisional_pay_freq, provisional_unit, publication, put_call, pwr_choice, pwr_control_area, pwr_increment_type, pwr_load_indicator, pwr_locations, pwr_price_band, pwr_product_header_view, pwr_product_matrix_header, pwr_regions, pwr_tran_type, pwr_transmission_paths, pymt_fmla_variable_datatype, pymt_fmla_variable_type, pymt_type, qry_groups, quarterly_class, rate_def, rec_pay, receiver_payer, ref_authorization, ref_source, repo_category, reset_calc_type, reset_conv, reset_holiday_option, reset_rate_method, reval_type, risk_checking_type, risk_class, risk_limit_type, roll_conv, roll_type, round_type, rsk_exception_type, rsk_filter_type, rsk_maturity_buckets, rsk_special_note, rsk_value_types, rtp_update_method, sched_reversal_interval, script_type, service_desc, service_type, settle_adjustment_type, settle_type, sic_code, spotpx_reset_type, states, storage_type, stp_exception_status, superceded, swing_style, time_unit, time_zones, tlink_alloc_types, tlink_flow_types, tlink_price_criterium, today_comparison, tolerance_type, toolsets, trade_maint_type, trading_mode, tran_info_data_type, tran_status_internal, trans_status, trans_type, transport_type, trigger_data_action, true_false, tseries_data_cfg_type, tseries_data_range_type, tseries_decay_factor_type, tseries_missing_data_mthd, tseries_prior_value_mthd, tseries_returns_mthd, tseries_series_sel_types, tseries_vc_calc_mthd, tsvpeer_group, unit_type, update_frequency, val_product_header_view, value_status, var_method, var_summary_group_types, vol_def_type, vol_type, volume_calc_method, volume_calc_period, volume_status, volume_type, yield_basis, yield_calc_method MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_refresh_shared_memory_globally

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Util.utilRefreshSharedMemoryGlobally(); } }

### `errorInitScriptErrorLog`

```java
public static java.lang.String errorInitScriptErrorLog(java.lang.String script_name) throws OException
```

Initializes the specified file by making it an empty text file with a .log file extension. If the file already exists, it will be overwritten as an empty text file. If it does not already exist, it will be created. The file is initialized in the system's default report directory. The log file will contain a note listing the time and date the file was initialized. The name of the file to be initialized excluding the .log extension.. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- script_name -

**Throws**
- OException

**AvsFunction:** ERROR_InitScriptErrorLog

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String scriptName, logFileName; scriptName = "helloworld"; logFileName = Util.errorInitScriptErrorLog(scriptName); Util.errorLogMessage(logFileName, "INFO", "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorLogMessage(logFileName, "ERROR", "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorLogMessage(logFileName, "INFO", "Plugin completed."); } return; } }

### `errorLogMessage`

```java
public static void errorLogMessage(java.lang.String log_file_name, java.lang.String info, java.lang.String mess) throws OException
```

Adds a row to the specified file beginning with a date/time stamp, followed by the error_type and error_message. For example, if error_type = "WARNING" and err_string = "No agreement in place for deal 12345," the added row would look something like this: <18 Sep 2003 08:31:21>: WARNING : -> No agreement in place for deal 12345. <- 1 If the file does not already exist, it will be created as a text file. If the file already exists as a text file, the new line will be added at the end of the file. A period will be automatically added at the end of the error message. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- log_file_name - The name of the file in which the error message is to be logged.
- info - A text string that will appear to the left of the error message in the logged entry. Typically this string is used to categorize the message to be logged, for example, as Warning, or as Fatal.
- mess - The text of the error message to be logged.

**Throws**
- OException

**AvsFunction:** ERROR_LogMessage

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String scriptName, logFileName; scriptName = "helloworld"; logFileName = Util.errorInitScriptErrorLog(scriptName); Util.errorLogMessage(logFileName, "INFO", "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorLogMessage(logFileName, "ERROR", "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorLogMessage(logFileName, "INFO", "Plugin completed."); } return; } }

### `tableListFilesInDirectory`

```java
public static Table tableListFilesInDirectory(java.lang.String dirName) throws OException
```

This retrieves the list of files and directories under the input directory name. No wildcard characters ?, * are allowed. All trailing forward or backward slashes or // are removed from the input name inside the function. Usable on MS Windows and Unix. The input directory name and all sub-directory names under it are checked for max allowable length. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dirName - the directory name

**Returns:** This method returns the table containing the file list and information about the files on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_ListFilesInDirectory

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String dirName; Table t; dirName = "c:/temp"; try { t = Util.tableListFilesInDirectory(dirName); } catch (OException e) { throw new OException("Error getting file list. Check the directory name."); } t.viewTable(); t.destroy(); return; } }

### `tableGetFileAttributes`

```java
public static Table tableGetFileAttributes(java.lang.String fileName) throws OException
```

This method retrieves the attributes of a fully pathed file name from the operating system MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fileName - Fully pathed file name

**Returns:** A table containing the file attributes on succes or an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_GetFileAttributes

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String fileName; Table t; fileName = "c:/temp/test.xml"; try { t = Util.tableGetFileAttributes(fileName); } catch (OException e) { throw new OException("Error getting file attributes. Check the file name."); } t.viewTable(); t.destroy(); return; } }

### `tableReadBinaryFile`

```java
public static Table tableReadBinaryFile(java.lang.String fileName) throws OException
```

This function reads a binary file and returns a table with the contents of the file. Various types of files can be read like simple ASCII text files, word documents with embedded pictures etc... MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fileName - Fully pathed file name which holds data.

**Returns:** A table containing the data in the file on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_ReadBinaryFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; Table t; int retval; str1 = "d:/tmp/top5.doc"; //source file str2 = "d:/tmp/copy of top5.doc"; //destination file t = Util.tableReadBinaryFile(str1); //read source file if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t, 0);//write out a copy OConsole.oprint("\n retval = " + retval); //now compare the copy with the original. It should return 1 if (retval == 1){ retval = Util.tableCompareBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } } }

### `tableWriteBinaryFile`

```java
public static int tableWriteBinaryFile(java.lang.String fileName, Table t) throws OException
```

This function saves the input data to a specified binary file. Please be careful in setting the file_size column. This is not the same as string length, even if the file is a simple text file. This is the size of the file in bytes. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fileName - Fully pathed file name to which the contents would be saved.
- t - This needs to be in a specific structure (same as the output table from tableReadBinaryFile ). This needs to have one row and 3 columns in the following order: "file_name"-COL_TYPE_ENUM.COL_STRING, "file_data"-COL_TYPE_ENUM.COL_BYTE_ARRAY, "file_size" - COL_TYPE_ENUM.COL_INT append (optional)- This is 1 or 0 to append to the specified file or Not respectively The file_name col has the name of file to which we are writing to, the file_data col has the binary data which is going to be written to the specified file, the file_size col holds the size in bytes (please see comment below)

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_WriteBinaryFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; int retval; Table t; str1 = "d:/tmp/top5.doc"; str2 = "d:/tmp/copy of top5.doc"; t = Util.tableReadBinaryFile(str1); if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } }

### `tableWriteBinaryFile`

```java
public static int tableWriteBinaryFile(java.lang.String fileName, Table t, int append) throws OException
```

This function saves the input data to a specified binary file. Please be careful in setting the file_size column. This is not the same as string length, even if the file is a simple text file. This is the size of the file in bytes. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fileName - Fully pathed file name to which the contents would be saved.
- t - This needs to be in a specific structure (same as the output table from tableReadBinaryFile ). This needs to have one row and 3 columns in the following order: "file_name"-COL_TYPE_ENUM.COL_STRING, "file_data"-COL_TYPE_ENUM.COL_BYTE_ARRAY, "file_size" - COL_TYPE_ENUM.COL_INT append (optional)- This is 1 or 0 to append to the specified file or Not respectively The file_name col has the name of file to which we are writing to, the file_data col has the binary data which is going to be written to the specified file, the file_size col holds the size in bytes (please see comment below)
- append - A flag that indicates that the data should be appended to the file or replace the current contents. 0 = overwrite and 1 = append

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_WriteBinaryFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; Table t; int retval; str1 = "d:/tmp/top5.doc"; //source file str2 = "d:/tmp/copy of top5.doc"; //destination file t = Util.tableReadBinaryFile(str1); //read source file if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t, 0);//write out a copy OConsole.oprint("\n retval = " + retval); //now compare the copy with the original. It should return 1 if (retval == 1){ retval = Util.tableCompareBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } } }

### `tableCompareBinaryFile`

```java
public static int tableCompareBinaryFile(java.lang.String fileName, Table t) throws OException
```

This functions compares the contents of a binary file and a table with a column containing binary data. Please be careful in setting the file_size column. This is not the same as string length, even if the file is a simple text file. This is the size of the file in bytes. The comparison done is a byte by byte memory comparison. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- fileName - the fully pathed file name whose contents need to be compared.
- t - The input table. This needs to be in a specific structure (same as the output table from tableReadBinaryFile ). This needs to have one row and 3 columns in the following order: "file_name"-COL_TYPE_ENUM.COL_STRING, "file_data"-COL_TYPE_ENUM.COL_BYTE_ARRAY, "file_size" - COL_TYPE_ENUM.COL_INT

**Returns:** This method returns an OLF_RETURN_CODE converted to an integer.

**Throws**
- OException

**AvsFunction:** TABLE_CompareBinaryFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; Table t; int retval; str1 = "d:/tmp/top5.doc"; //source file str2 = "d:/tmp/copy of top5.doc"; //destination file t = Util.tableReadBinaryFile(str1); //read source file if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t, 0);//write out a copy OConsole.oprint("\n retval = " + retval); //now compare the copy with the original. It should return 1 if (retval == 1){ retval = Util.tableCompareBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } } }

### `serviceStartService`

```java
public static int serviceStartService(java.lang.String service_name) throws OException
```

Starts an application service (such as CREDIT, RISK, RTPE, etc.) Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to start. This the name of the service in the Services Manager on the Applications Services tab.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, a value less than zero value if the service cannot be started and an OException for anything else.

**Throws**
- OException

**AvsFunction:** SERVICE_StartService

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "RTPE Engine"; rc = Util.serviceRestartService(serviceName); if (rc != 0) OConsole.oprint(serviceName + " has been started."); else OConsole.oprint("Unable to start " + serviceName); return; } }

### `serviceStartService`

```java
public static int serviceStartService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Starts an application service (such as CREDIT, RISK, RTPE, etc.), or a specified engine belonging to that service. Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to start. This the name of the service in the Services Manager on the Applications Services tab.
- engine_name -

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, a value less than zero value if the service cannot be started and an OException for anything else.

**Throws**
- OException

**AvsFunction:** SERVICE_StartService

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName, engineName; serviceName = "RTPE Engine"; engineName = "RTPE1"; rc = Util.serviceRestartService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been started."); else OConsole.oprint("Unable to start " + serviceName); return; } }

### `serviceStopService`

```java
public static int serviceStopService(java.lang.String service_name) throws OException
```

Stops an application service (such as CREDIT, RISK, RTPE, etc.), Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to start. This the name of the service in the Services Manager on the Applications Services tab.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_StopService

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "RTPE Engine"; rc = Util.serviceStopService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been stopped."); else OConsole.oprint("Unable to stop " + serviceName); return; } }

### `serviceStopService`

```java
public static int serviceStopService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Stops an application service (such as CREDIT, RISK, RTPE, etc.), or a specified engine belonging to that service. Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to start. This the name of the service in the Services Manager on the Applications Services tab.
- engine_name - The name of the engine assigned to the service to stop.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCEED on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_StopService

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName, engineName; serviceName = "RTPE Engine"; engineName = "RTPE1"; rc = Util.serviceStopService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been stopped."); else OConsole.oprint("Unable to stop " + serviceName); return; } }

### `serviceRestartService`

```java
public static int serviceRestartService(java.lang.String service_name) throws OException
```

Stops and then starts an application service (such as CREDIT, RISK, RTPE, etc.), or a specified engine belonging to that service. Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. name of application service as shown in the Services Manager. (optional) name of application service engine to be restarted. If omitted, all engines assigned to the service are restarted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to restart. This the name of the service in the Services Manager on the Applications Services tab.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, a value less than zero value if the service cannot be restarted and an OException for anything else.

**Throws**
- OException

**AvsFunction:** SERVICE_RestartService

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.serviceRestartService("My Credit Service"); if (rc != 0){ OConsole.oprint("My Credit Service has restarted"); } else { OConsole.oprint("Unable to restart My Credit Service"); } } }

### `serviceRestartService`

```java
public static int serviceRestartService(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Stops and then starts an application service (such as CREDIT, RISK, RTPE, etc.), or a specified engine belonging to that service. Arguments are input only. GUI: Functionality is available in Services Manager -> Application Services tab. name of application service as shown in the Services Manager. (optional) name of application service engine to be restarted. If omitted, all engines assigned to the service are restarted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of the service to restart. This the name of the service in the Services Manager on the Applications Services tab.
- engine_name - The engine name to start. If this is not specified, all engines are restarted.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, a value less than zero value if the service cannot be restarted and an OException for anything else.

**Throws**
- OException

**AvsFunction:** SERVICE_RestartService

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "My Service"; rc = Util.serviceRestartService(serviceName, "*"); if (rc != 0) OConsole.oprint(serviceName + " has restarted."); else OConsole.oprint("Unable to restart " + serviceName); return; } }

### `serviceGetStatus`

```java
public static Table serviceGetStatus(java.lang.String service_name) throws OException
```

Returns a table containing status information about the specified application service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name -

**Returns:** This method returns a table of data on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetStatus

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }

### `serviceGetStatus`

```java
public static Table serviceGetStatus(java.lang.String service_name, java.lang.String engine_name) throws OException
```

Returns a table containing status information about the specified application service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of one of the services shown in the Services Manager -> Application Services Tab
- engine_name - This argument is unused.

**Returns:** This method returns a table of data on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetStatus

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName, "N/A"); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }

### `serviceGetStatus`

```java
public static Table serviceGetStatus(java.lang.String service_name, java.lang.String engine_name, int timeout) throws OException
```

Returns a table containing status information about the specified application service. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of one of the services shown in the Services Manager -> Application Services Tab
- engine_name - This argument is unused.
- timeout - This argument is unused

**Returns:** This method returns a table of data on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetStatus

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName, "N/A", 0); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }

### `serviceGetStatusAll`

```java
public static Table serviceGetStatusAll() throws OException
```

Returns a table containing status information about all application services configured in the Services Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns a table of data on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetStatusAll

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.serviceGetStatusAll(); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for the applications services."); t.viewTable(); t.destroy(); return; } }

### `serviceGetStatusAll`

```java
public static Table serviceGetStatusAll(int timeout) throws OException
```

Returns a table containing status information about all application services configured in the Services Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- timeout - This argument is unused.

**Returns:** This method returns a table of data on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetStatusAll

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.serviceGetStatusAll(0); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for the applications services."); t.viewTable(); t.destroy(); return; } }

### `servicePingRunSite`

```java
public static int servicePingRunSite(java.lang.String runsite_name, int timeout) throws OException
```

This method determines if a run site is active or not. The run sites are found in the Services Manager on The Server Management Tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- runsite_name - The name of the run site to ping. The name of the run site can be found in the Services Manager on the Server Management Tab
- timeout - This argument is not used.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if the run site is active or 0 if the run site is inactive.

**Throws**
- OException

**AvsFunction:** SERVICE_PingRunSite

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.servicePingRunSite("jondoe@hiscomputer", 0); if (rc == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("Runsite is active\n"); else OConsole.oprint("Runsite is not active\n"); return; } }

### `serviceGetExecutionLog`

```java
public static Table serviceGetExecutionLog(java.lang.String service_name, int start_date, int end_date) throws OException
```

Returns a table containing log records for the specified service for the date range specified by start_date and end_date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- service_name - The name of application service as shown in the Services Manager.
- start_date - The first day of interest for log records.
- end_date - The last day of interest for log records.

**Returns:** This method returns a table containing the log data on success or throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_GetExecutionLog

**Example:** package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int startDate, endDate; Table tbl; startDate = OCalendar.parseString("01-Jan-2013"); endDate = OCalendar.getEOM(startDate); tbl = Util.serviceGetExecutionLog("Default", startDate, endDate); if (tbl.getNumRows() <= 0) OConsole.oprint("No log details for this service."); tbl.viewTable(); tbl.destroy(); return; } }

### `taskGetExecutionLog`

```java
public static Table taskGetExecutionLog(java.lang.String task_name, int start_date, int end_date) throws OException
```

This function retrieves task logging information from the database. based on date. If start_date=0 and end_date=0, the most recent task log created will be retrieved Prerequisites: A Script must be marked for logging from the script editor in order to generate a log. If a script is run from a Credit Engine, RTPE Engine, Post Processing, or Services Manager, scripts are automatically logged. "task_status" is related to enumeration JobStatus use scriptPostStatus () for posting to the "script_results" table associated with this log A user can determine the contents of the submitter fields by first looking at the "submitter_module_id" currently defined submitter fields: if submitter_module_id==MODULE_NAME_TAG.WFLD_MODULE "submitter_definition" Workflow job run id for this task "submitter_data" Workflow run id for this task "submitter_type" Unused if submitter_module_id==MODULE_NAME_TAG.CREDIT_ENGINE_MODULE or MODULE_NAME_TAG.RISK_ENGINE_MODULE "submitter_definition" exposure definition "submitter_data" Operation Services run id, if applicable. "submitter_type" whether this is a batch run or post processing if submitter_module_id==MODULE_NAME_TAG.RTPE_MODULE or MODULE_NAME_TAG.LOCAL_RTPE_MODULE "submitter_definition" rtpe definition "submitter_data" Unused "submitter_type" whether this is a batch run or incremental processing MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- task_name - The Task Name as shown in Task Listing
- start_date - The starting date to retrieve logged information for this task
- end_date - The last date to retrieve logged information for this task

**Returns:** This method returns a table containing the log data on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetExecutionLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, day_one, num_rows, status; Table all_log_table, cgb_table; String task_name, status_txt = ""; today = OCalendar.getServerDate(); day_one = OCalendar.getSOM(today); // get all task runs since the beginning of the current month, // exercise to show date usage all_log_table = Util.taskGetExecutionLog("CREDIT generic batch", day_one, today); all_log_table.viewTable(); all_log_table.destroy(); // Get Latest Task Run task_name = "CREDIT generic batch"; cgb_table = Util.taskGetExecutionLog(task_name, 0, 0); cgb_table.viewTable(); num_rows = cgb_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status = cgb_table.getInt("task_status", row); if (status == TASK_JOB_STATUS.JOB_INITIALIZING.toInt()){ status_txt = "not yet submitted"; } else if (status == TASK_JOB_STATUS.JOB_WAITING.toInt()){ status_txt = "waiting to run"; } else if (status == TASK_JOB_STATUS.JOB_READY.toInt()){ status_txt = "ready to run"; } else if (status == TASK_JOB_STATUS.JOB_BLOCKED.toInt()){ status_txt = "due to run, but awaiting resources"; } else if (status == TASK_JOB_STATUS.JOB_SUBMITTING.toInt()){ status_txt = "script engine confirmation for submitted job not yet recevied"; } else if (status == TASK_JOB_STATUS.JOB_RUNNING.toInt()){ status_txt = "a script engine is running the job"; } else if (status == TASK_JOB_STATUS.JOB_SCRENG_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_PARAM_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_DISP_COMPILE_ERR.toInt()){ status_txt = "compilation error"; } else if (status == TASK_JOB_STATUS.JOB_SUCCEEDED.toInt()){ status_txt = "job succeeded"; } else if (status == TASK_JOB_STATUS.JOB_FAILED.toInt()){ status_txt = "job failed"; } else if (status ==TASK_JOB_STATUS.JOB_ABORTED.toInt()){ status_txt = "user stopped job"; } else if (status ==TASK_JOB_STATUS.JOB_ORPHAN.toInt()){ status_txt = "job completed but parent has died"; } else if (status ==TASK_JOB_STATUS.JOB_CRASHED_READY.toInt()){ status_txt = "The ENGINE crashed, will submit again with a new engine"; } else if (status ==TASK_JOB_STATUS.JOB_CRASHED_FAIL.toInt()){ status_txt = "The engine crashed more than once. Not resubmitting"; } else if (status == TASK_JOB_STATUS.JOB_XMIT_FAIL.toInt()){ status_txt = "transmission failure to script engine"; } OConsole.oprint(task_name + "- Status){ " + status_txt); } cgb_table.destroy(); } }

### `scriptGetExecutionLog`

```java
public static Table scriptGetExecutionLog(java.lang.String script_name, int start_date, int end_date) throws OException
```

This function retrieves script logging information from the database. based on date. If start_date=0 and end_date=0, the most recent script log created will be retrieved "task_status" is related to enumeration JobStatus. Use scriptPostStatus () for posting to the "script_results" table associated with this log. A user can determine the contents of the submitter fields by first looking at the "submitter_module_id". currently defined submitter fields: if submitter_module_id==MODULE_NAME_TAG.WFLD_MODULE "submitter_definition" Workflow job run id for this task "submitter_data" Workflow run id for this task "submitter_type" Unused if submitter_module_id==MODULE_NAME_TAG.CREDIT_ENGINE_MODULE or MODULE_NAME_TAG.RISK_ENGINE_MODULE "submitter_definition" exposure definition "submitter_data" Operation Services run id, if applicable. "submitter_type" whether this is a batch run or post processing if submitter_module_id==MODULE_NAME_TAG.RTPE_MODULE or MODULE_NAME_TAG.LOCAL_RTPE_MODULE "submitter_definition" rtpe definition "submitter_data" Unused "submitter_type" whether this is a batch run or incremental processing Prerequisites: A Script must be marked for logging from the script editor in order to generate a log. If a script is run from a Credit Engine, RTPE Engine, Post Processing, or Services Manager, scripts are automatically logged. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- script_name - The name of the sccript.
- start_date - The starting date to retrieve logged information for this script
- end_date - The last date to retrieve logged information for this script

**Returns:** A table containing the data logged for that script on success. The method throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_GetExecutionLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int my_ref_num; Table ret_table; my_ref_num = retrieveRefNum(); OConsole.oprint("testing Util.exitFail()"); Util.scriptPostStatus("starting Util.exitFail test Reference: " + my_ref_num + "\n"); ret_table = Table.tableNew("testing"); ret_table.addCol("ref_num", COL_TYPE_ENUM.COL_INT); ret_table.setColTitle("ref_num", "Reference #"); ret_table.addRow(); ret_table.setInt("ref_num", 1, my_ref_num); Util.exitFail(ret_table); } // Retrieve the reference # public int retrieveRefNum() throws OException{ int today, day_one, num_rows, status, ref_num = 0, post_num_rows; String script_name, status_txt = "", post; Table all_log_table, script_table, script_results, result_data, posted_data; today = OCalendar.getServerDate(); day_one = OCalendar.getSOM(today); script_name = "Testing Util.exitFail"; //supporting script name //get all script runs since the begining of the current month, exercise to show date usage all_log_table = Util.scriptGetExecutionLog(script_name, day_one, today); all_log_table.viewTable(); all_log_table.destroy(); //Get Latest Script Run. A script run outside of a task, creates a temporary task. Viewing //the task status allows a user to tell if the script succeeded or not. script_table = Util.scriptGetExecutionLog(script_name, 0, 0); script_table.viewTable(); num_rows = script_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status = script_table.getInt("task_status", row); if (status == TASK_JOB_STATUS.JOB_INITIALIZING.toInt()){ status_txt = "not yet submitted"; } else if (status == TASK_JOB_STATUS.JOB_WAITING.toInt()){ status_txt = "waiting to run"; } else if (status == TASK_JOB_STATUS.JOB_READY.toInt()){ status_txt = "ready to run"; } else if (status == TASK_JOB_STATUS.JOB_BLOCKED.toInt()){ status_txt = "due to run, but awaiting resources"; } else if (status == TASK_JOB_STATUS.JOB_SUBMITTING.toInt()){ status_txt = "script engine confirmation for submitted job not yet recevied"; } else if (status == TASK_JOB_STATUS.JOB_RUNNING.toInt()){ status_txt = "a script engine is running the job"; } else if (status == TASK_JOB_STATUS.JOB_SCRENG_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_PARAM_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_DISP_COMPILE_ERR.toInt()){ status_txt = "compilation error"; } else if (status == TASK_JOB_STATUS.JOB_SUCCEEDED.toInt()){ status_txt = "job succeeded"; } else if (status == TASK_JOB_STATUS.JOB_FAILED.toInt()){ status_txt = "job failed"; } else if (status == TASK_JOB_STATUS.JOB_ABORTED.toInt()){ status_txt = "user stopped job"; } else if (status == TASK_JOB_STATUS.JOB_ORPHAN.toInt()){ status_txt = "job completed but parent has died"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_READY.toInt()){ status_txt = "The ENGINE crashed, will submit again with a new engine"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_FAIL.toInt()){ status_txt = "The engine crashed more than once. Not resubmitting"; } else if (status == TASK_JOB_STATUS.JOB_XMIT_FAIL.toInt()){ status_txt = "transmission failure to script engine"; } OConsole.oprint(script_name + "- Status: " + status_txt + "\n"); // Now get our reference # script_results = script_table.getTable("script_results", row); result_data = script_results.getTable("result_data", 1); if (Table.isTableValid(result_data) != 0){ ref_num = result_data.getInt("ref_num",1); OConsole.oprint("My reference #: " + ref_num + "\n"); } // Now OConsole.oprint out the Posted Statuses posted_data = script_results.getTable("status_data", row); post_num_rows = posted_data.getNumRows(); for (int post_row = 1; post_row <= post_num_rows; post_row++){ post = posted_data.getString("status_str", post_row); OConsole.oprint("Posted Status #" + post_row + " " + post +"\n"); } } script_table.destroy(); return ref_num; } }

### `testworkbenchAutoRun`

```java
public static int testworkbenchAutoRun() throws OException
```

Function not supported. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Function not supported.

**Throws**
- OException

**AvsFunction:** TESTWORKBENCH_AutoRun

**Example:** Function not supported.

### `taskGetListBy`

```java
public static Table taskGetListBy() throws OException
```

Creates a table containing task information on all of the tasks in the system. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table containing the list of tasks on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks Table tasks = Util.taskGetListBy(); tasks.viewTable(); tasks.destroy(); } }

### `taskGetListBy`

```java
public static Table taskGetListBy(java.lang.String permiss) throws OException
```

Creates a table containing Task information having permissions specified by permiss. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.

**Returns:** A table containing the list of tasks on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user Table tasks = Util.taskGetListBy("RX"); tasks.viewTable(); tasks.destroy(); } }

### `taskGetListBy`

```java
public static Table taskGetListBy(java.lang.String permiss, java.lang.String parent_dir) throws OException
```

Creates a table containing Task information having permissions specified by permiss. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.

**Returns:** A table containing the list of tasks on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // and reside in /OpenJvs/Site Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site"); tasks.viewTable(); tasks.destroy(); } }

### `taskGetListBy`

```java
public static Table taskGetListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search) throws OException
```

Creates a table containing Task information having permissions specified by permiss, residing in parent_dir MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.
- recursive_search - permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary. (added in 80R2)

**Returns:** A table containing the list of tasks on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // and reside in /OpenJvs/Site Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site", 0); tasks.viewTable(); tasks.destroy(); } }

### `taskGetListBy`

```java
public static Table taskGetListBy(java.lang.String permiss, java.lang.String parent_dir, int recursive_search, java.lang.String security_group) throws OException
```

Creates a table containing Task information having permissions specified by permiss, residing in parent_dir, and belonging to security_group. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.
- recursive_search - permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary. (added in 80R2)
- security_group - Specifies a security group that an item must belong to for it to be returned. Default = "ALL" (do not check security group)

**Returns:** A table containing the list of tasks on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TASK_GetListBy

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // reside in /OpenJvs/Site, and belong to the group "Task Security Group" Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site", 0, "Task Security Group"); tasks.viewTable(); tasks.destroy(); return; } }

### `queryGetListBy`

```java
public static Table queryGetListBy() throws OException
```

Creates a table containing Query information for all queries. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries Table queries = Util.queryGetListBy(); queries.viewTable(); queries.destroy(); } }

### `queryGetListBy`

```java
public static Table queryGetListBy(int qry_group_id) throws OException
```

Creates a table containing Query information with query group qry_group_id, MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qry_group_id - (optional,default=2 (tran query)) This may be any enumeration under the Enumeration Listings by Category -> Category: Group ID

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); queries.viewTable(); queries.destroy(); } }

### `queryGetListBy`

```java
public static Table queryGetListBy(int qry_group_id, java.lang.String permiss) throws OException
```

Creates a table containing Query information with query group qry_group_id, having permissions specified by permiss MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qry_group_id - (optional,default=2 (tran query)) This may be any enumeration under the Enumeration Listings by Category -> Category: Group ID
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, and are readable and executable // by current user Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX"); queries.viewTable(); queries.destroy(); } }

### `queryGetListBy`

```java
public static Table queryGetListBy(int qry_group_id, java.lang.String permiss, java.lang.String parent_dir) throws OException
```

Creates a table containing Query information with query group qry_group_id, having permissions specified by permiss, residing in parent_dir MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qry_group_id - (optional,default=2 (tran query)) This may be any enumeration under the Enumeration Listings by Category -> Category: Group ID
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, and reside in /Query Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query"); queries.viewTable(); queries.destroy(); } }

### `queryGetListBy`

```java
public static Table queryGetListBy(int qry_group_id, java.lang.String permiss, java.lang.String parent_dir, int recursive_search) throws OException
```

Creates a table containing Query information with query group qry_group_id, having permissions specified by permiss, residing in parent_dir, searching recursively and belonging to security_group MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qry_group_id - (optional,default=2 (tran query)) This may be any enumeration under the Enumeration Listings by Category -> Category: Group ID
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.
- recursive_search - This specifies if the method should automatically traverse subdirectories.

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, and reside in /Query Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query", 0); queries.viewTable(); queries.destroy(); } }

### `queryGetListBy`

```java
public static Table queryGetListBy(int qry_group_id, java.lang.String permiss, java.lang.String parent_dir, int recursive_search, java.lang.String security_group) throws OException
```

Creates a table containing Query information with query group qry_group_id, having permissions specified by permiss, residing in parent_dir, searching recursive and belonging to security_group MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qry_group_id - (optional,default=2 (tran query)) This may be any enumeration under the Enumeration Listings by Category -> Category: Group ID
- permiss - This is a string consisting of a possible R, W and X, representing what privileges need to be checked before a row will be included. Standard unix permission rules (Owner, group, public) apply. May be set to "ALL" (default), meaning do not check permission.
- parent_dir - Specifies which directory to search in. Default = "ALL". This function does not recurse into subdirectories.
- recursive_search - This specifies if the method should automatically traverse subdirectories.
- security_group - Specifies a security group that an item must belong to for it to be returned. Default = "ALL" (do not check security group) recursive_search: permitted values are 0 and 1. If 1, will recurse into subdirectories for search. If parent_dir argument is "ALL", this argument is arbitrary.

**Returns:** This method returns a valid table on success or a null on failure.

**Throws**
- OException

**AvsFunction:** QUERY_GetListBy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, reside in /Query, and belong to the group "Security Group" Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query", 0, "Security Group"); queries.viewTable(); queries.destroy(); } }

### `importEXPORTCreatePartyCreditRatingTable`

```java
public static Table importEXPORTCreatePartyCreditRatingTable() throws OException
```

Creates an empty table for holding party credit ratings and returns it. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Creates an empty table for holding party credit ratings and returns it.

**Throws**
- OException

**AvsFunction:** IMPORT_EXPORT_CreatePartyCreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `importPartyCreditRatingTable`

```java
public static int importPartyCreditRatingTable( Table creditRatingTable) throws OException
```

Imports all the party credit ratings in the table passed as parameter into the database table. The table should be created using function importEXPORTCreatePartyCreditRatingTable (). For each row, the function first validates the party name, rating name and credit source name. If any of these are not found in the database, then it skip the row and moves to the next one. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRatingTable - A table created by function importEXPORTCreatePartyCreditRatingTable

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** IMPORT_PartyCreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `exportPartyCreditRatingTable`

```java
public static int exportPartyCreditRatingTable( Table creditRatingTable) throws OException
```

Fills the table with all the party credit ratings from the party_credit_rating table in the database. The table should be created using function importEXPORTCreatePartyCreditRatingTable (). None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRatingTable - A table created by function importEXPORTCreatePartyCreditRatingTable

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** EXPORT_PartyCreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.importEXPORTCreatePartyCreditRatingTable(); Util.exportPartyCreditRatingTable(t); t.addRow(); t.setString(1, 1, "MB LONDON"); t.setString(2, 1, "Caa"); t.setString(3, 1, "Moody's L/T"); t.addRow(); t.setString(1, 2, "EXXON MOBIL"); t.setString(2, 2, "DDD"); t.setString(3, 2, "Fitch L/T"); Util.importPartyCreditRatingTable(t); } }

### `importEXPORTCreateCreditRatingSourceTable`

```java
public static Table importEXPORTCreateCreditRatingSourceTable() throws OException
```

Creates an empty table for holding credit rating source information and returns it. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The function returns an empty table on success.

**Throws**
- OException

**AvsFunction:** IMPORT_EXPORT_CreateCreditRatingSourceTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `importCreditRatingSourceTable`

```java
public static int importCreditRatingSourceTable( Table creditRatingSource) throws OException
```

Imports the credit rating sources contained in the table passed as parameter. The table should be created using function importEXPORTCreateCreditRatingSourceTable (). The credit_source_id column in the table is ignored in this case. Since the credit_source_names are imported into the database table, a new unique credit_source_id is created for each of them. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRatingSource - A table created by function importEXPORTCreateCreditRatingSourceTable . The credit_source_id column in the table is ignored by this function.

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** IMPORT_CreditRatingSourceTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `exportCreditRatingSourceTable`

```java
public static int exportCreditRatingSourceTable( Table creditRatingSource) throws OException
```

Fills the table with all the credit rating sources from credit_rating_source table in the database. The table should be created using function importEXPORTCreateCreditRatingSourceTable (). None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRatingSource - A table created by function importEXPORTCreateCreditRatingSourceTable

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** EXPORT_CreditRatingSourceTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.importEXPORTCreateCreditRatingSourceTable(); Util.exportCreditRatingSourceTable(t); t.addNumRows(2); t.setString(2, 1, "Fitch L/T"); t.setString(2, 2, "Moody's"); Util.importCreditRatingSourceTable(t); } }

### `importEXPORTCreateCreditRatingTable`

```java
public static Table importEXPORTCreateCreditRatingTable() throws OException
```

Creates an empty table for holding various credit ratings and returns it. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Creates an empty table for holding various credit ratings and returns it.

**Throws**
- OException

**AvsFunction:** IMPORT_EXPORT_CreateCreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `importCreditRatingTable`

```java
public static int importCreditRatingTable( Table creditRating) throws OException
```

Imports the credit ratings contained in the table passed as parameter. The table should be created using function importEXPORTCreateCreditRatingTable (). The rating_id column in the table is ignored in this case. Since the credit ratings are imported into the database table, a new unique rating_id is created for each of them. If any of the credit_source_names is not found in the credit_rating_source table, then that rating will not be inserted into the database table. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRating - A table created by function importEXPORTCreateCreditRatingTable

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** IMPORT_CreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `exportCreditRatingTable`

```java
public static int exportCreditRatingTable( Table creditRating) throws OException
```

Fills the table with all the credit ratings from the credit_ratings table in the database. The table should be created using function importEXPORTCreateCreditRatingTable (). None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- creditRating - A table created by function importEXPORTCreateCreditRatingTable

**Returns:** This method returns OLF_RETURN_CODE.OLF_RETURN_SUCCEEED on success or one of the other codes on failure.

**Throws**
- OException

**AvsFunction:** EXPORT_CreditRatingTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } //Clear Tables for reuse tblCreditRatings.clearRows(); tblCreditSources.clearRows(); tblPartyRatings.clearRows(); //Retrieve all credit information if (Util.exportCreditRatingTable(tblCreditRatings) == 1){ tblCreditRatings.viewTable(); } if (Util.exportCreditRatingTable(tblCreditSources) == 1){ tblCreditSources.viewTable(); } if (Util.exportCreditRatingTable(tblPartyRatings) == 1){ tblPartyRatings.viewTable(); } //Destroy Tables tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }

### `resetPositionDate`

```java
public static int resetPositionDate(int jd) throws OException
```

Positions are pre-calculated out to configuration.position_date in the database. This functions updates the date in configuration and also re-calculates positions if necessary. Currently used only for Natural Gas Positions. "Do Not use". Left for backwards compatibility only. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- jd - the Julian date

**Throws**
- OException

**AvsFunction:** SCRIPT_Reset_Position_Date

**Example:** Deprecated function see description for details

### `setDefaultHeaderFields`

```java
public static void setDefaultHeaderFields( Table index_rates, int bunit, int pfolio_num, int ins_type, int index, int datetoday, int currency) throws OException
```

This method fills in the fields for the default header. The bunit, pfolio_num, ins_type, index and crrency values can be set to -1. If they are set to -1, the value of the string displayed in the header will be All. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_rates - The table containing the header. The header should have been created using Table.createDefaultHeader
- bunit - The unique id of the business unit to display in the header. All value of -1 is used to denote "All" business units
- pfolio_num - The unique id of the portfolio to display in the header. All value of -1 is used to denote "All" portfolios
- ins_type - The unique id of the instrument to display in the header. A value of -1 is used to denote "All" instrument types.
- index - The unique id of the index to display in the header. A value of -1 is used to denote "All" indexes.
- datetoday - The julian date to display in the header.
- currency - The unique id of the currency to display in the header. A value of -1 is used to denote "All" currencies.

**Throws**
- OException

**AvsFunction:** TABLE_SetDefaultHeaderFields

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.REPORT_ADD_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int x, numRows, pfolio, bunit, insType, today, currency; String sqlStr; Table dataTable, subTable, report; today = OCalendar.today(); dataTable = Table.tableNew(); sqlStr = "select * from ab_tran where tran_status = 3"; DBaseTable.execISql(dataTable, sqlStr); subTable = Table.tableNew(); subTable.select(dataTable, "DISTINCT, internal_portfolio, internal_bunit, ins_type, currency", "deal_tracking_num GT 0"); numRows = subTable.getNumRows(); for(x=1;x<=numRows;x++) { pfolio = dataTable.getInt("internal_portfolio", x); bunit = dataTable.getInt("internal_bunit", x); insType = dataTable.getInt("ins_type", x); currency = dataTable.getInt("currency", x); // Create and fill the reporting table report = Table.tableNew(); report.select(dataTable, "deal_tracking_num, reference, ins_type, currency", "internal_portfolio EQ " + pfolio + " AND internal_bunit EQ " + bunit + " AND ins_type EQ " + insType + " AND currency EQ " + currency); // Add a header to the report table. The main table needs to have columns for this // method to work. report.createDefaultHeaderTable(); Util.setDefaultHeaderFields(report, bunit, pfolio, insType, -1, today, currency); report.showHeader(); report.showTitles(); report.showTitleBreaks(); report.defaultFormat(); report.setColTitle("deal_tracking_num", "Deal\nTracking\nNum"); report.setColTitle("reference", " \n \nReference"); report.setColTitle("ins_type", " \nIns\nType"); report.setColTitle("currency", " \n \nCurrency"); report.setTableTitle("Trade List Report"); Report.reportStart("Docreport" + x +".txt", "Trade List Report"); Report.printTableToReport(report, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); report.destroy(); } subTable.destroy(); dataTable.destroy(); return; } }

### `processingDate`

```java
public static int processingDate() throws OException
```

Retrieves the Current Processing Date. The Processing Date is used by the Accounting Module (e.g. posting manual entries). MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Retrieves the Current Processing Date

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_ProcessingDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int proc_date; proc_date = Util.processingDate(); OConsole.oprint (proc_date); } }

### `getReleaseDatesForCurrency`

```java
public static int getReleaseDatesForCurrency( Table table) throws OException
```

No description documented.

**Throws**
- OException

### `timeGetServerTime`

```java
public static int timeGetServerTime() throws OException
```

Gets the application's database server time represented as a number of seconds past midnight. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns the server time in seconds since midnight on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_TIME_GetServerTime

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int serverTime; serverTime = Util.timeGetServerTime(); OConsole.oprint(serverTime); } }

### `timeGetServerTimeHMS`

```java
public static java.lang.String timeGetServerTimeHMS() throws OException
```

Gets the application's database server time represented as a string formatted as HH:MM:SS. Hours are based on a 24-hour clock. For example, 1:00 p.m. is represented as 13:00. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The string representation of the server time on success and it throws an OException on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_TIME_GetServerTimeHMS

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String serverTime; serverTime = Util.timeGetServerTimeHMS(); OConsole.oprint(serverTime); // If you need the String without blanks (to maintain pre-V52 functionality), // you simulate the "old" function with the following code: OConsole.oprint(Str.stripBlanks(Util.timeGetServerTimeHMS())); return; } }

### `getBusinessDate`

```java
public static int getBusinessDate() throws OException
```

Retrieves the Current Business Date. The Business Date is a field labeled Business Date at the top of the Market Manager. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns the current business date as a Julian date.

**Throws**
- OException

**AvsFunction:** DATE_GetBusinessDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int business_date; business_date = Util.getBusinessDate(); OConsole.oprint(business_date); } }

### `getTradingDate`

```java
public static int getTradingDate() throws OException
```

The method returns the current trading date. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The method returns the current trading date as a julian date.

**Throws**
- OException

**AvsFunction:** DATE_GetTradingDate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int trading_date; trading_date = Util.getTradingDate(); OConsole.oprint(trading_date); } }

### `retrieveUserInfo`

```java
public static Table retrieveUserInfo() throws OException
```

This function returns information about the currently logged in user and environment. The function is used to determine the User Name, Database, Server, and Operating System for the currently logged in user. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** This method returns a table of data about the user environment on sucess.

**Throws**
- OException

**AvsFunction:** TABLE_RetrieveUserInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; output = Util.retrieveUserInfo(); output.viewTable(); output.destroy(); } }

### `getAliasTable`

```java
public static Table getAliasTable() throws OException
```

Returns a table with a list of column names and their corresponding master alias table ids. For each column name, the master alias table id is a reference to the database table that can be used to decode data that is stored in columns throughout the system that have that name. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_GetAliasTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table my_alias_table; my_alias_table = Util.getAliasTable(); my_alias_table.viewTable(); } }

### `canAccessGui`

```java
public static int canAccessGui() throws OException
```

Verifies the engine can access the GUI functions. The GUI functions cannot be used in the main script. They can be used in the parameter script to display a GUI. Typically used in pre-process scripts, credit scripts to check for access to use GUI. Returns a non-zero value if the script is run in a module that allows GUI functions, such as ASK_...() for example. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SCRIPT_CanAccessGui

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { if (Util.canAccessGui() == 1) Ask.ok("Display message in an alert window."); else OConsole.oprint("Display message on the console."); return; } }

### `synchronizeTime`

```java
public static int synchronizeTime() throws OException
```

This method synchronizes the time offset between the local system and the database server. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** The method returns an OLF_RETURN_CODE

**Throws**
- OException

**AvsFunction:** DATEINFO_Synchronize

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.synchronizeTime(); if (rc == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Time successfully synchronized.\n"); } else { OConsole.oprint("Failed to successfully synchronize time.\n"); } } }

### `taskDelete`

```java
public static int taskDelete(int task_id) throws OException
```

This method is used to delete a task stored in the database. MINIMUM_SYSTEM_VERSION: V12 SECURITY: User should be authorized for a security privilege called Delete Internal Tasks in order to successfully run this method.

**Parameters**
- task_id - The unique id of the task to delete.

**Returns:** This method returns 1 on success and throws an OException on failure.

**Throws**
- OException - Throws OException upon failure.

**AvsFunction:** TASK_Delete

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval, taskId; String taskName; taskName = "Auto Task Delete"; taskId = Ref.getValue(SHM_USR_TABLES_ENUM.TASK_TABLE, taskName); try { retval = Util.taskDelete(taskId); if (retval == 1) OConsole.oprint(taskName + " with id " + taskId + " was deleted.\n"); } catch(OException e) { throw new OException("Unable to delete task " + taskName); } return; } }

### `capabilityCheck`

```java
@Deprecated public static int capabilityCheck(java.lang.String app_capability) throws OException
```

Deprecated.

**Parameters**
- app_capability - The application capability that is being checked.

**Returns:** The result of the capability check. 1 for yes and 0 for no.

**Throws**
- OException - Will throw an OException if the capabilityCheck is unable to load the capability information stored in the database.

**AvsFunction:** SCRIPT_CAPABILITY_Check

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.fnd.UtilBase; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; int capabilityExists = Util.capabilityCheck(applicationCapability); if(capabilityExists == 1) { // Execute code that is dependent on the application capability. OConsole.print("Capability '" + applicationCapability + "' exists."); } } }

## Source examples

```java
public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR: " + e.getMessage()); abTran.destroy(); Util.exitFail(); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitSucceed(); }
```

```java
public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { abTran.destroy(); Util.exitFail(e.getMessage()); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitSucceed(); }
```

```java
public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR:" + e.getMessage()); abTran.destroy(); Util.exitTerminate(JvsExitException.FAIL_TERMINATE); } abTran.defaultFormat(); abTran.viewTable(); abTran.destroy(); Util.exitTerminate(JvsExitException.SUCCEED_TERMINATE); }
```

```java
public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { abTran.addCol("errorMessage", COL_TYPE_ENUM.COL_STRING); abTran.addRow(); abTran.setString("errorMessage", 1, e.getMessage()); Util.exitFail(abTran); } abTran.defaultFormat(); Util.exitSucceed(abTran); }
```

```java
public void execute(IContainerContext context) throws OException { Table abTran = null; try { abTran = Table.tableNew(); DBaseTable.execISql(abTran, "select * from ab_tran"); } catch (OException e) { OConsole.oprint("ERROR:" + e.getMessage()); abTran.destroy(); Util.exitTerminate(JvsExitException.FAIL_TERMINATE); } abTran.defaultFormat(); Util.exitTerminate(JvsExitException.SUCCEED_TERMINATE, abTran); }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String envVariable; envVariable = Util.getEnv("AB_OUTDIR"); if (envVariable == null) throw new OException("Invalid environment variable specified."); if (envVariable.isEmpty()) OConsole.oprint("Environment variable is not set."); OConsole.oprint("The value of AB_OUTDIR is " + envVariable); return; } }
```

```java
Not to be called from a plugin
```

```java
package com.customer.GlossaryExample; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.*; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval; Table argt, returnt; script_name = "MyTestScript"; argt = Table.tableNew("Argument Table"); returnt = Table.tableNew("Return Table"); retval = Util.runScript(script_name, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }
```

```java
package com.customer.GlossaryExample; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class GeneralExample implements IScript { public void execute(IContainerContext context) throws OException { String script_name; int retval, script_id; Table argt, returnt; script_name = "MyTestScript"; script_id = Ref.getValue(SHM_USR_TABLES_ENUM.SCRIPT_TABLE, script_name); argt = Table.tableNew(); returnt = Table.tableNew("Return Table"); retval = Util.runScript(script_id, argt, returnt); if (retval == 0){ Util.exitFail("ERROR: Failed to execute the script"); } argt.destroy(); returnt.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the location of the (virtual) directory // containing reports for 30-Nov-2000 (julian date 36858). int dirDate; String rept_dir; dirDate = OCalendar.parseString("01-Jan-2014"); rept_dir = Util.reportGetDirForDate(dirDate); OConsole.oprint(rept_dir); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example returns the location of the (virtual) directory // containing reports for today's (i.e. the current) system date. String rept_dir; rept_dir = Util.reportGetDirForToday(); OConsole.oprint(rept_dir); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = null; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); input_file = argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = Import.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = Import.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag , 0); //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table=Import.getDestination(import_table, "TRAN"); side_table=Import.getDestination(import_table, "SIDE"); profile_input_table = Import.getDestination(import_table, "PROFILE"); shared_table = Import.getDestination(import_table, "SHARED"); if (Import.addObject(import_table, "name_of_object") == 0){ // error processing } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = Import.getDestination(import_table, "TRAN"); destination_table.viewTable(); Import.importDestroyTable(import_table); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String fileName; fileName = "TestLog.txt"; Util.errorInitLog(fileName); Util.errorLogMessage(fileName, "INFO", "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorLogMessage(fileName, "ERROR", "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorLogMessage(fileName, "INFO", "Plugin completed."); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String logFileName; logFileName = "helloworld.log"; Util.errorInitLog(logFileName); Util.errorWriteString(logFileName, "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorWriteString(logFileName, "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorWriteString(logFileName, "Plugin completed."); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { // Valid scripts types are: // Param = 0 // Main = 1 // Display = 2 String filename = "imported_script.mls"; String script_name = "imported_script"; try { Util.scriptImport(filename, script_name, 1); } catch (OException e) { throw new OException(e.getMessage()); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int row, script_id, retval; String scriptName; Table allPlugins; scriptName = "plugin_name"; allPlugins = PluginUtil.getListBy(); allPlugins.sortCol("node_name"); if ((row = allPlugins.findString("node_name", scriptName, SEARCH_ENUM.FIRST_IN_GROUP)) > 0) { script_id = allPlugins.getInt("client_data_id", row); retval = Util.scriptDelete(script_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Unable to delete script " + scriptName); } else throw new OException("Invalid script name " + scriptName); allPlugins.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName; taskName = "Auto Created Task"; try { retval = Util.taskCreate(taskName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; try { retval = Util.taskCreate(taskName, paramName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; try { retval = Util.taskCreate(taskName, paramName, mainName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName, pageViewerName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; pageViewerName = ""; try { retval = Util.taskCreate(taskName, paramName, mainName, pageViewerName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval; String taskName, paramName, mainName, pageViewerName, outputName; taskName = "Auto Created Task"; paramName = "STD_Adhoc_Parameter"; mainName = "STD_Adhoc_AllByDealBySide"; pageViewerName = ""; outputName = ""; try { retval = Util.taskCreate(taskName, paramName, mainName, pageViewerName, outputName); if (retval == 1) OConsole.oprint("A new task names " + taskName + " was created.\n"); else OConsole.oprint(taskName + " was updated successfully.\n"); } catch(OException e) { throw new OException("Unable to create task " + taskName); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int securityObjectId; String securityObjectName; securityObjectName = "Task Full Edit"; securityObjectId = Ref.getValue(SHM_USR_TABLES_ENUM.OBJECTS_TABLE, securityObjectName); if (Util.userCanAccess(securityObjectId) == 1) OConsole.oprint("User has '" + securityObjectName + "' enabled.\n"); else OConsole.oprint("User does not have '" + securityObjectName + "' enabled.\n"); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int my_ref_num; Table ret_table; my_ref_num = retrieveRefNum(); OConsole.oprint("testing Util.exitFail()"); Util.scriptPostStatus("starting Util.exitFail test Reference: " + my_ref_num + "\n"); ret_table = Table.tableNew("testing"); ret_table.addCol("ref_num", COL_TYPE_ENUM.COL_INT); ret_table.setColTitle("ref_num", "Reference #"); ret_table.addRow(); ret_table.setInt("ref_num", 1, my_ref_num); Util.exitFail(ret_table); } // Retrieve the reference # public int retrieveRefNum() throws OException{ int today, day_one, num_rows, status, ref_num = 0, post_num_rows; String script_name, status_txt = "", post; Table all_log_table, script_table, script_results, result_data, posted_data; today = OCalendar.getServerDate(); day_one = OCalendar.getSOM(today); script_name = "Testing Util.exitFail"; //supporting script name //get all script runs since the begining of the current month, exercise to show date usage all_log_table = Util.scriptGetExecutionLog(script_name, day_one, today); all_log_table.viewTable(); all_log_table.destroy(); //Get Latest Script Run. A script run outside of a task, creates a temporary task. Viewing //the task status allows a user to tell if the script succeeded or not. script_table = Util.scriptGetExecutionLog(script_name, 0, 0); script_table.viewTable(); num_rows = script_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status = script_table.getInt("task_status", row); if (status == TASK_JOB_STATUS.JOB_INITIALIZING.toInt()){ status_txt = "not yet submitted"; } else if (status == TASK_JOB_STATUS.JOB_WAITING.toInt()){ status_txt = "waiting to run"; } else if (status == TASK_JOB_STATUS.JOB_READY.toInt()){ status_txt = "ready to run"; } else if (status == TASK_JOB_STATUS.JOB_BLOCKED.toInt()){ status_txt = "due to run, but awaiting resources"; } else if (status == TASK_JOB_STATUS.JOB_SUBMITTING.toInt()){ status_txt = "script engine confirmation for submitted job not yet recevied"; } else if (status == TASK_JOB_STATUS.JOB_RUNNING.toInt()){ status_txt = "a script engine is running the job"; } else if (status == TASK_JOB_STATUS.JOB_SCRENG_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_PARAM_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_DISP_COMPILE_ERR.toInt()){ status_txt = "compilation error"; } else if (status == TASK_JOB_STATUS.JOB_SUCCEEDED.toInt()){ status_txt = "job succeeded"; } else if (status == TASK_JOB_STATUS.JOB_FAILED.toInt()){ status_txt = "job failed"; } else if (status == TASK_JOB_STATUS.JOB_ABORTED.toInt()){ status_txt = "user stopped job"; } else if (status == TASK_JOB_STATUS.JOB_ORPHAN.toInt()){ status_txt = "job completed but parent has died"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_READY.toInt()){ status_txt = "The ENGINE crashed, will submit again with a new engine"; } else if (status == TASK_JOB_STATUS.JOB_CRASHED_FAIL.toInt()){ status_txt = "The engine crashed more than once. Not resubmitting"; } else if (status == TASK_JOB_STATUS.JOB_XMIT_FAIL.toInt()){ status_txt = "transmission failure to script engine"; } OConsole.oprint(script_name + "- Status: " + status_txt + "\n"); // Now get our reference # script_results = script_table.getTable("script_results", row); result_data = script_results.getTable("result_data", 1); if (Table.isTableValid(result_data) != 0){ ref_num = result_data.getInt("ref_num",1); OConsole.oprint("My reference #: " + ref_num + "\n"); } // Now OConsole.oprint out the Posted Statuses posted_data = script_results.getTable("status_data", row); post_num_rows = posted_data.getNumRows(); for (int post_row = 1; post_row <= post_num_rows; post_row++){ post = posted_data.getString("status_str", post_row); OConsole.oprint("Posted Status #" + post_row + " " + post +"\n"); } } script_table.destroy(); return ref_num; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with any version of 17 while running 18.0, it will return -1 retval = Util.versionCompare(17); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.X"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.X"); } else { OConsole.oprint("The current Endur/Findur version is V17.X"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with 17.0 while running 18.0, it will return -1 retval = Util.versionCompare(17, 0, 0); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.0"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.0"); } else { OConsole.oprint("The current Endur/Findur version is V17.0"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; // If you call this method with 17.0 while running 18.0, it will return -1 retval = Util.versionCompare(17, 0, 0); if (retval == -1){ OConsole.oprint("The current Endur/Findur version is higher than V17.0.XXXX"); } else if (retval == 1) { OConsole.oprint("The current Endur/Findur version is lower than V17.0.XXXX"); } else { OConsole.oprint("The current Endur/Findur version is V17.0.XXXX"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.QUERY_GROUP_ID_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table qryList; // Load the list of queries assigned to the trading manager qryList = Util.tableLoadQueryList(QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); if (qryList.getNumRows() <= 0) OConsole.oprint("No queries for that query group."); qryList.viewTable(); qryList.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_list; task_list = Util.tableLoadTaskList(); if (task_list.getNumRows() <= 0) OConsole.oprint("No tasks saved in the system."); task_list.viewTable(); task_list.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_list; // The argument is unused task_list = Util.tableLoadTaskList(-1); if (task_list.getNumRows() <= 0) OConsole.oprint("No tasks saved in the system."); task_list.viewTable(); task_list.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; try { task_tbl = Util.tableLoadTaskListBy(); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all try { task_tbl = Util.tableLoadTaskListBy(dir); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all int category = 0; // category is not implemented for tasks, use 0 or -1 try { task_tbl = Util.tableLoadTaskListBy(dir, category); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table task_tbl=null; int dir = 0; //Parent node id of the tasks in dir_node or 0 for all int category = 0; // category is not implemented for tasks, use 0 or -1 int security_group=-1; security_group = Ref.getValue(SHM_USR_TABLES_ENUM.GROUPS_TABLE, "NONSECURE Task Developers"); try { task_tbl = Util.tableLoadTaskListBy(dir, category, security_group); } catch (OException e) { throw new OException("Unable to get requested tasks."); } task_tbl.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; int int_ext; int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "Internal"); t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "External"); t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = -1; t = Util.tableLoadBunitListForUser(int_ext); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; int int_ext; int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "Internal"); t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = Ref.getValue(SHM_USR_TABLES_ENUM.INTERNAL_EXTERNAL_TABLE, "External"); t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); int_ext = -1; t = Util.tableLoadLegalEntityListForUser(int_ext); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table tPfolio; int bunit; bunit = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "CORP TREASURY"); tPfolio = Util.tableLoadPfolioListForBunit(bunit); if (tPfolio.getNumRows() <= 0) OConsole.oprint("No portfolios assigned to the specified business unit"); tPfolio.viewTable(); tPfolio.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilRefreshCache("PROCESS", "PENDING_INVAL"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshCache failed.")); } return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Util.utilRefreshClientPickListCache("SESSION"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshClientPickListCache succeeded.")); Util.exitSucceed() ; } else { OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Util.utilRefreshClientPickListCache failed.")); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Util.utilRefreshSharedMemoryLocally(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, export_table = Util.NULL_TABLE; Transaction tran_data = Util.NULL_TRAN; t = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(t, "Math.min(tran_num)", "ab_tran", "tran_num > 0 and ins_class = 0 and current_flag = 1 " + " and tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and toolset = " + TOOLSET_ENUM.COM_SWAP_TOOLSET); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); t.destroy(); Util.exitFail(); } if (t.getNumRows() > 0){ Debug.sleep(60 * 1000); // Debug.sleep for a minute try { tran_data = Transaction.retrieve(t.getInt(1, 1)); } catch (OException exception){ OConsole.oprint("Failed to retrieve transaction " + t.getInt(1, 1)); t.destroy(); Util.exitFail(); } // if ext bunit name has changed within the last minute for this // TOOLSET_ENUM.COM_SWAP_TOOLSET transaction the export_table // would have incorrect ab_tran/AT.ext.bunit value without // the Util.utilRefreshSharedMemorySynchronously() call // even though Refresh Shared Memory button has been clicked Util.utilRefreshSharedMemorySynchronously(); export_table = tran_data.createExportTable(1); export_table.viewTable(); tran_data.destroy(); export_table.destroy(); } t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Util.utilRefreshSharedMemoryGlobally(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table abTran; String scriptName, logFileName; scriptName = "helloworld"; logFileName = Util.errorInitScriptErrorLog(scriptName); Util.errorLogMessage(logFileName, "INFO", "Plugin started"); abTran = Table.tableNew(); try { DBaseTable.execISql(abTran, "select * from ab_tran where tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } catch (OException e) { Util.errorLogMessage(logFileName, "ERROR", "Unable to execute SQL for the following reason " + e.getMessage()); } finally { abTran.destroy(); Util.errorLogMessage(logFileName, "INFO", "Plugin completed."); } return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String dirName; Table t; dirName = "c:/temp"; try { t = Util.tableListFilesInDirectory(dirName); } catch (OException e) { throw new OException("Error getting file list. Check the directory name."); } t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String fileName; Table t; fileName = "c:/temp/test.xml"; try { t = Util.tableGetFileAttributes(fileName); } catch (OException e) { throw new OException("Error getting file attributes. Check the file name."); } t.viewTable(); t.destroy(); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; Table t; int retval; str1 = "d:/tmp/top5.doc"; //source file str2 = "d:/tmp/copy of top5.doc"; //destination file t = Util.tableReadBinaryFile(str1); //read source file if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t, 0);//write out a copy OConsole.oprint("\n retval = " + retval); //now compare the copy with the original. It should return 1 if (retval == 1){ retval = Util.tableCompareBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String str1, str2; int retval; Table t; str1 = "d:/tmp/top5.doc"; str2 = "d:/tmp/copy of top5.doc"; t = Util.tableReadBinaryFile(str1); if (Table.isTableValid(t) != 0){ retval = Util.tableWriteBinaryFile(str2, t); OConsole.oprint("\n retval = " + retval); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "RTPE Engine"; rc = Util.serviceRestartService(serviceName); if (rc != 0) OConsole.oprint(serviceName + " has been started."); else OConsole.oprint("Unable to start " + serviceName); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName, engineName; serviceName = "RTPE Engine"; engineName = "RTPE1"; rc = Util.serviceRestartService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been started."); else OConsole.oprint("Unable to start " + serviceName); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "RTPE Engine"; rc = Util.serviceStopService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been stopped."); else OConsole.oprint("Unable to stop " + serviceName); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName, engineName; serviceName = "RTPE Engine"; engineName = "RTPE1"; rc = Util.serviceStopService(serviceName, engineName); if (rc != 0) OConsole.oprint(serviceName + " has been stopped."); else OConsole.oprint("Unable to stop " + serviceName); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.serviceRestartService("My Credit Service"); if (rc != 0){ OConsole.oprint("My Credit Service has restarted"); } else { OConsole.oprint("Unable to restart My Credit Service"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; String serviceName; serviceName = "My Service"; rc = Util.serviceRestartService(serviceName, "*"); if (rc != 0) OConsole.oprint(serviceName + " has restarted."); else OConsole.oprint("Unable to restart " + serviceName); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName, "N/A"); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { String serviceName; Table t; serviceName = "RTPE Engine"; t = Util.serviceGetStatus(serviceName, "N/A", 0); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for " + serviceName); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.serviceGetStatusAll(); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for the applications services."); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.serviceGetStatusAll(0); if (t.getNumRows() <= 0) OConsole.oprint("There isn't any status information available for the applications services."); t.viewTable(); t.destroy(); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.servicePingRunSite("jondoe@hiscomputer", 0); if (rc == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("Runsite is active\n"); else OConsole.oprint("Runsite is not active\n"); return; } }
```

```java
package com.custom; import com.olf.openjvs.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int startDate, endDate; Table tbl; startDate = OCalendar.parseString("01-Jan-2013"); endDate = OCalendar.getEOM(startDate); tbl = Util.serviceGetExecutionLog("Default", startDate, endDate); if (tbl.getNumRows() <= 0) OConsole.oprint("No log details for this service."); tbl.viewTable(); tbl.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, day_one, num_rows, status; Table all_log_table, cgb_table; String task_name, status_txt = ""; today = OCalendar.getServerDate(); day_one = OCalendar.getSOM(today); // get all task runs since the beginning of the current month, // exercise to show date usage all_log_table = Util.taskGetExecutionLog("CREDIT generic batch", day_one, today); all_log_table.viewTable(); all_log_table.destroy(); // Get Latest Task Run task_name = "CREDIT generic batch"; cgb_table = Util.taskGetExecutionLog(task_name, 0, 0); cgb_table.viewTable(); num_rows = cgb_table.getNumRows(); for (int row = 1; row <= num_rows; row++){ status = cgb_table.getInt("task_status", row); if (status == TASK_JOB_STATUS.JOB_INITIALIZING.toInt()){ status_txt = "not yet submitted"; } else if (status == TASK_JOB_STATUS.JOB_WAITING.toInt()){ status_txt = "waiting to run"; } else if (status == TASK_JOB_STATUS.JOB_READY.toInt()){ status_txt = "ready to run"; } else if (status == TASK_JOB_STATUS.JOB_BLOCKED.toInt()){ status_txt = "due to run, but awaiting resources"; } else if (status == TASK_JOB_STATUS.JOB_SUBMITTING.toInt()){ status_txt = "script engine confirmation for submitted job not yet recevied"; } else if (status == TASK_JOB_STATUS.JOB_RUNNING.toInt()){ status_txt = "a script engine is running the job"; } else if (status == TASK_JOB_STATUS.JOB_SCRENG_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_PARAM_COMPILE_ERR.toInt() || status == TASK_JOB_STATUS.JOB_DISP_COMPILE_ERR.toInt()){ status_txt = "compilation error"; } else if (status == TASK_JOB_STATUS.JOB_SUCCEEDED.toInt()){ status_txt = "job succeeded"; } else if (status == TASK_JOB_STATUS.JOB_FAILED.toInt()){ status_txt = "job failed"; } else if (status ==TASK_JOB_STATUS.JOB_ABORTED.toInt()){ status_txt = "user stopped job"; } else if (status ==TASK_JOB_STATUS.JOB_ORPHAN.toInt()){ status_txt = "job completed but parent has died"; } else if (status ==TASK_JOB_STATUS.JOB_CRASHED_READY.toInt()){ status_txt = "The ENGINE crashed, will submit again with a new engine"; } else if (status ==TASK_JOB_STATUS.JOB_CRASHED_FAIL.toInt()){ status_txt = "The engine crashed more than once. Not resubmitting"; } else if (status == TASK_JOB_STATUS.JOB_XMIT_FAIL.toInt()){ status_txt = "transmission failure to script engine"; } OConsole.oprint(task_name + "- Status){ " + status_txt); } cgb_table.destroy(); } }
```

```java
Function not supported.
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks Table tasks = Util.taskGetListBy(); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user Table tasks = Util.taskGetListBy("RX"); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // and reside in /OpenJvs/Site Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site"); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // and reside in /OpenJvs/Site Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site", 0); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all tasks that are readable and executable by current user, // reside in /OpenJvs/Site, and belong to the group "Task Security Group" Table tasks = Util.taskGetListBy("RX", "/OpenJvs/Site", 0, "Task Security Group"); tasks.viewTable(); tasks.destroy(); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries Table queries = Util.queryGetListBy(); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt()); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, and are readable and executable // by current user Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX"); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, and reside in /Query Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query"); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, and reside in /Query Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query", 0); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // will return all queries that are Transaction queries, are readable and executable // by current user, reside in /Query, and belong to the group "Security Group" Table queries = Util.queryGetListBy( QUERY_GROUP_ID_ENUM.TRANSACTION_QUERY_TRANSACTION_GROUP_ID.toInt(), "RX", "/Query", 0, "Security Group"); queries.viewTable(); queries.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.importEXPORTCreatePartyCreditRatingTable(); Util.exportPartyCreditRatingTable(t); t.addRow(); t.setString(1, 1, "MB LONDON"); t.setString(2, 1, "Caa"); t.setString(3, 1, "Moody's L/T"); t.addRow(); t.setString(1, 2, "EXXON MOBIL"); t.setString(2, 2, "DDD"); t.setString(3, 2, "Fitch L/T"); Util.importPartyCreditRatingTable(t); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Util.importEXPORTCreateCreditRatingSourceTable(); Util.exportCreditRatingSourceTable(t); t.addNumRows(2); t.setString(2, 1, "Fitch L/T"); t.setString(2, 2, "Moody's"); Util.importCreditRatingSourceTable(t); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblCreditSources, tblCreditRatings, tblPartyRatings; int row, rows, retval; //Set up New Credit Sources tblCreditSources = Util.importEXPORTCreateCreditRatingSourceTable(); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "Moodys"); row = tblCreditSources.addRow(); tblCreditSources.setString("credit_source_name", row, "S&P"); tblCreditRatings = Util.importEXPORTCreateCreditRatingTable(); tblCreditRatings.addRowsWithValues("0,(A++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(AA/C+),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(CC-),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(B++),(S&P),0"); tblCreditRatings.addRowsWithValues("0,(100),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(50),(Moodys),0"); tblCreditRatings.addRowsWithValues("0,(90),(Moodys),0"); tblPartyRatings = Util.importEXPORTCreatePartyCreditRatingTable(); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(CC-),(S&P)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(A++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(B++),(S&P)"); tblPartyRatings.addRowsWithValues("(TD - BU),(90),(Moodys)"); tblPartyRatings.addRowsWithValues("(GAS - BU),(100),(Moodys)"); tblPartyRatings.addRowsWithValues("(BANK1 - BU),(50),(Moodys)"); rows = tblCreditSources.getNumRows(); retval = Util.importCreditRatingSourceTable(tblCreditSources); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit sources"); } else { OConsole.oprint("\nFailed to import all credit sources"); } rows = tblCreditRatings.getNumRows(); retval = Util.importCreditRatingTable(tblCreditRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all credit ratings"); } else { OConsole.oprint("\nFailed to import all credit ratings"); } rows = tblPartyRatings.getNumRows(); retval = Util.importPartyCreditRatingTable(tblPartyRatings); if (retval == rows){ OConsole.oprint("\nSuccessful import of all party ratings"); } else { OConsole.oprint("\nFailed to import all party ratings"); } //Clear Tables for reuse tblCreditRatings.clearRows(); tblCreditSources.clearRows(); tblPartyRatings.clearRows(); //Retrieve all credit information if (Util.exportCreditRatingTable(tblCreditRatings) == 1){ tblCreditRatings.viewTable(); } if (Util.exportCreditRatingTable(tblCreditSources) == 1){ tblCreditSources.viewTable(); } if (Util.exportCreditRatingTable(tblPartyRatings) == 1){ tblPartyRatings.viewTable(); } //Destroy Tables tblCreditSources.destroy(); tblCreditRatings.destroy(); tblPartyRatings.destroy(); } }
```

```java
Deprecated function see description for details
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.REPORT_ADD_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int x, numRows, pfolio, bunit, insType, today, currency; String sqlStr; Table dataTable, subTable, report; today = OCalendar.today(); dataTable = Table.tableNew(); sqlStr = "select * from ab_tran where tran_status = 3"; DBaseTable.execISql(dataTable, sqlStr); subTable = Table.tableNew(); subTable.select(dataTable, "DISTINCT, internal_portfolio, internal_bunit, ins_type, currency", "deal_tracking_num GT 0"); numRows = subTable.getNumRows(); for(x=1;x<=numRows;x++) { pfolio = dataTable.getInt("internal_portfolio", x); bunit = dataTable.getInt("internal_bunit", x); insType = dataTable.getInt("ins_type", x); currency = dataTable.getInt("currency", x); // Create and fill the reporting table report = Table.tableNew(); report.select(dataTable, "deal_tracking_num, reference, ins_type, currency", "internal_portfolio EQ " + pfolio + " AND internal_bunit EQ " + bunit + " AND ins_type EQ " + insType + " AND currency EQ " + currency); // Add a header to the report table. The main table needs to have columns for this // method to work. report.createDefaultHeaderTable(); Util.setDefaultHeaderFields(report, bunit, pfolio, insType, -1, today, currency); report.showHeader(); report.showTitles(); report.showTitleBreaks(); report.defaultFormat(); report.setColTitle("deal_tracking_num", "Deal\nTracking\nNum"); report.setColTitle("reference", " \n \nReference"); report.setColTitle("ins_type", " \nIns\nType"); report.setColTitle("currency", " \n \nCurrency"); report.setTableTitle("Trade List Report"); Report.reportStart("Docreport" + x +".txt", "Trade List Report"); Report.printTableToReport(report, REPORT_ADD_ENUM.FIRST_PAGE); Report.reportEnd(); report.destroy(); } subTable.destroy(); dataTable.destroy(); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int proc_date; proc_date = Util.processingDate(); OConsole.oprint (proc_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int serverTime; serverTime = Util.timeGetServerTime(); OConsole.oprint(serverTime); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String serverTime; serverTime = Util.timeGetServerTimeHMS(); OConsole.oprint(serverTime); // If you need the String without blanks (to maintain pre-V52 functionality), // you simulate the "old" function with the following code: OConsole.oprint(Str.stripBlanks(Util.timeGetServerTimeHMS())); return; } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int business_date; business_date = Util.getBusinessDate(); OConsole.oprint(business_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int trading_date; trading_date = Util.getTradingDate(); OConsole.oprint(trading_date); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output; output = Util.retrieveUserInfo(); output.viewTable(); output.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table my_alias_table; my_alias_table = Util.getAliasTable(); my_alias_table.viewTable(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; @PluginCategory ({SCRIPT_CATEGORY_ENUM.SCRIPT_CAT_GENERIC}) public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { if (Util.canAccessGui() == 1) Ask.ok("Display message in an alert window."); else OConsole.oprint("Display message on the console."); return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; rc = Util.synchronizeTime(); if (rc == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Time successfully synchronized.\n"); } else { OConsole.oprint("Failed to successfully synchronize time.\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { int retval, taskId; String taskName; taskName = "Auto Task Delete"; taskId = Ref.getValue(SHM_USR_TABLES_ENUM.TASK_TABLE, taskName); try { retval = Util.taskDelete(taskId); if (retval == 1) OConsole.oprint(taskName + " with id " + taskId + " was deleted.\n"); } catch(OException e) { throw new OException("Unable to delete task " + taskName); } return; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.fnd.UtilBase; public class CapabilityCheck implements IScript { public void execute(IContainerContext context) throws OException { String applicationCapability = "ModuleName/Version2.0"; int capabilityExists = Util.capabilityCheck(applicationCapability); if(capabilityExists == 1) { // Execute code that is dependent on the application capability. OConsole.print("Capability '" + applicationCapability + "' exists."); } } }
```

## Provenance

Embedded pages: `UtilBase.html`, `UtilBase_1.html`
