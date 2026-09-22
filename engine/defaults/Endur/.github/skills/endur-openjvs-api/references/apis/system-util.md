# SystemUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SystemUtil extends java.lang.Object`

No class-level description documented.

## Constructors

### `SystemUtil`

```java
public SystemUtil()
```

No description documented.

## Methods

### `command`

```java
public static int command(java.lang.String command, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- command -
- table -

**Throws**
- OException

**AvsFunction:** SYSTEM_CommandWithTableParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table, tblParameters; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.command("notepad", tblParameters); //When notepad is closed then script will continue tblParameters.destroy(); party_table.destroy(); } }

### `command`

```java
public static int command(java.lang.String command, Table table, int col_num) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as toolkit application. This function is similar in nature to the createProcess function although this function opens a DOS window when executing the Operating System Command. To execute an Operating System Command without opening the DOS window call the createProcess function. Must have security privilege No. 17010. "Execute System Command" The Operating System command to be executed. Example: To run the Windows calculator call command ("calc"); MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- command -
- table -
- col_num -

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_CommandWithTableParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table, tblParameters; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.command("notepad", tblParameters, 1); //When notepad is closed then script will continue tblParameters.destroy(); party_table.destroy(); } }

### `command`

```java
public static int command(java.lang.String command, java.lang.String param) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as toolkit applications and allows users the ability to pass a parameter to the command. This function is similar in nature to the createProcess function although this function opens a dos window when executing the Operating System Command. To execute an Operating System Command without opening the dos window call the createProcess function. Must have security privilege No 17010. "Execute System Command" The Operating System command to be executed. Example: To run the Windows calculator call command ("calc"); MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- command -
- param - The parameter to be passed to the Operating System command.

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_CommandWithParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.command("notepad", output); //When notepad is closed then script will continue party_table.destroy(); } }

### `command`

```java
public static int command(java.lang.String sys_command) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as toolkit applications and allows users the ability to pass a table of parameters to the command. This function is similar in nature to the createProcess function although this function opens a dos window when executing the Operating System Command. To execute an Operating System Command without opening the dos window call the createProcess function. Note for V52R2_02202002_BUILD_1071 users: If any of the parameters in the table are greater than 34 characters, this function will cause the script engine to fail. Use command -2 as an alternative. Must have security privilege No 17010. "Execute System Command". A pointer to the table in memory that contains a list of parameters to be passed to the command. (optional, default=1) The column number of the list of parameters. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_command - The Operating System command to be executed. Example: To run the Windows calculator call command ("calc");

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_Command

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.command("notepad " + output); //When notepad is closed then script will continue party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess -
- table -

**Throws**
- OException

**AvsFunction:** SYSTEM_CreateProcessWithTableParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.createProcess("notepad", tblParameters); tblParameters.destroy(); party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, Table table, int col_num) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess -
- table -
- col_num -

**Throws**
- OException

**AvsFunction:** SYSTEM_CreateProcessWithTableParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.createProcess("notepad", tblParameters, 1); tblParameters.destroy(); party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, Table table, int col_num, int wait_time) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as the toolkit application. createProcess spawns a separate process via a cmd window which is independent of the script that kicked it off. Once the dos command has been issued the cmd prompt shuts down because the script is not interested in waiting for the command to execute. This means that the script kicks it off and then continues execution without waiting for it to finish and without any further interaction with it. The createProcess function has been enhanced to allow for system process strings and system parameter strings to not have a limit for string length. The limit for the process name can not be more than 1024 characters and the limit for the parameter string should not be more than 32 characters. This function is similar in nature to the command function although this function launches the executable without opening a dos window. createProcess cannot be used for some command line commands such as dir, copy, rename, etc. If an extension is not included on the name of the command you wish to run, the .exe extension is assumed. Therefore, if you try to execute the "dir" command, this function will try to execute "dir.exe" instead. A possible work-around for this limitation is to have the script create a .bat file that contains the command line command that you wish to run, then use createProcess to execute the .bat file. This function is currently only supported on the Windows Operating System. Must have security privilege No 17010. "Execute System Command" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess - The Operating System command to be executed. Example: To run the Windows calculator call createProcess ("calc")
- table -
- col_num -
- wait_time - This optional integer parameter sets the wait time for the process to return. Used to synchronize processes within the system. The default is 0, but can be set to return after x amount of seconds. If set to -1 the call will wait until the process launched is terminated. The createProcess can be synchronous, although can not return a status to the caller.

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_CreateProcessWithTableParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad", tblParameters, 1, wait_time); //Script will continue after 5 seconds tblParameters.destroy(); party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, java.lang.String param) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess -
- param -

**Throws**
- OException

**AvsFunction:** SYSTEM_CreateProcessWithParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.createProcess("notepad", output); party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, java.lang.String param, int wait_time) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as toolkit applications and allows users the ability to pass a parameter to the command. createProcess spawns a separate process via a cmd window which is independent of the script that kicked it off. Once the dos command has been issued the cmd prompt shuts down because the script is not interested in waiting for the command to execute. This means that the script kicks it off and then continues execution without waiting for it to finish and without any further interaction with it. This function is similar in nature to the command function although this function launches the executable without opening a dos window. This function is currently only supported on the Windows Operating System. Must have security privilege No 17010. "Execute System Command" The createProcess function has been enhanced to allow for system process strings and system parameter strings to not have a limit for string length. The limit for the process name can not be more than 1024 characters and the limit for the parameter string should not be more than 32 characters. createProcess cannot be used for some command line commands such as dir, copy, rename, etc. If an extension is not included on the name of the command you wish to run, the .exe extension is assumed. Therefore, if you try to execute the "dir" command, this function will try to execute "dir.exe" instead. A possible work-around for this limitation is to have the script create a .bat file that contains the command line command that you wish to run, then use createProcess to execute the .bat file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess - The Operating System command to be executed. Example: To run the Windows calculator call createProcess ("calc");
- param - The parameter to be passed to the Operating System command.
- wait_time - This optional integer parameter sets the wait time for the process to return. Used to synchronize processes within the system. The default is 0, but can be set to return after x amount of seconds. If set to -1 the call will wait until the process launched is terminated. The createProcess can be synchronous, although can not return a status to the caller.

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_CreateProcessWithParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad", output, wait_time); //Script will continue after 5 seconds party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess -

**Throws**
- OException

**AvsFunction:** SYSTEM_CreateProcess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.createProcess("notepad " + output); party_table.destroy(); } }

### `createProcess`

```java
public static int createProcess(java.lang.String sys_createprocess, int wait_time) throws OException
```

This function executes an operating system command. The function allows the user to call system executables, such as toolkit applications and allows users the ability to pass a table of parameters to the command. createProcess spawns a separate process via a command window which is independent of the script that kicked it off. Once the dos command has been issued the cmd prompt shuts down because the script is not interested in waiting for the command to execute. This means that the script kicks it off and then continues execution without waiting for it to finish and without any further interaction with it. This function is similar in nature to the command function although this function launches the executable without opening a dos window. This function is currently only supported on the Windows Operating System. Must have security privilege No 17010. "Execute System Command" The createProcess function has been enhanced to allow for system process strings and system parameter strings to not have a limit for string length. The limit for the process name can not be more than 1024 characters and the limit for the parameter string should not be more than 32 characters. createProcess cannot be used for some command line commands such as dir, copy, rename, etc. If an extension is not included on the name of the command you wish to run, the .exe extension is assumed. Therefore, if you try to execute the "dir" command, this function will try to execute "dir.exe" instead. A possible work-around for this limitation is to have the script create a .bat file that contains the command line command that you wish to run, then use createProcess to execute the .bat file. A pointer to the table in memory that contains a list of parameters to be passed to the command. The Operating System command to be executed. Example: To run the Windows calculator call createProcess ("calc"); (optional, default=1) The column number of the list of parameters. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sys_createprocess -
- wait_time - This optional integer parameter sets the wait time for the process to return. Used to synchronize processes within the system. The default is 0, but can be set to return after x amount of seconds. If set to -1 the call will wait until the process launched is terminated. The createProcess can be synchronous, although can not return a status to the caller.

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** SYSTEM_CreateProcess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad " + output, wait_time); //Script will continue after 5 seconds party_table.destroy(); } }

### `setEnvVariable`

```java
public static int setEnvVariable(java.lang.String env_name, java.lang.String env_value) throws OException
```

This function sets a system environment variable. This function is used to set environment variables used when launching applications from OpenJVS. This function has the ability to change the underlying configuration of environment variables for applications launched through the command and createProcess functions. This function doesn't work on env variables that have already been set in the runscript. Furthermore, regardless of how the env variables are set, the system randomly causes the script engine to crash. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- env_name - The name of the environment variable to change
- env_value - The value to change the specified environment variable

**Throws**
- OException

**AvsFunction:** SYSTEM_SetEnvVariable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String env_var; // Set the CUSTOM_REPORTING_DIR environment variable to c:/temp retval = SystemUtil.setEnvVariable("CUSTOM_REPORTING_DIR", "c:/temp"); if (retval != 1){ OConsole.oprint("Failed to Set Environment Variable"); Util.exitFail(); } // Insure the new setting of the CUSTOM_REPORTING_DIR env_var = SystemUtil.getEnvVariable("CUSTOM_REPORTING_DIR"); OConsole.oprint(env_var); } }

### `getEnvVariable`

```java
public static java.lang.String getEnvVariable(java.lang.String env_name) throws OException
```

This function is used to retrieve System Environment variables and Operating System Environment variable settings. The function retrieves the value for the specified environment variable by first checking the Endur/Findur system and then the operating system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- env_name - The Name of the Environment Variable to retrieve

**Throws**
- OException

**AvsFunction:** SYSTEM_GetEnvVariable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblEnv, tblInfo, tblRunsite, tblSessions; String system_env, ab_env; int runsite; runsite = 0; //Local OS Services tblEnv = SystemUtil.getEnvVariableNames(); tblInfo = SystemUtil.getInfo(); tblRunsite = Services.systemGetOsServicesList(runsite); tblSessions = SystemUtil.getSessionTable("*", 5, 1); system_env = "windir"; ab_env = "AB_OUTDIR"; OConsole.oprint("\n" + system_env + " is set to " + SystemUtil.getEnvVariable(system_env)); OConsole.oprint("\n" + ab_env + " is set to " + SystemUtil.getEnvVariable(ab_env)); tblSessions.viewTable(); tblEnv.viewTable(); tblInfo.viewTable(); tblRunsite.viewTable(); } }

### `getEnvVariableNames`

```java
public static Table getEnvVariableNames() throws OException
```

retrieves a table that contains the ID numbers, names and descriptions of environment varibles that can be set in the database. None MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SYSTEM_GetEnvVariableNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblEnv, tblInfo, tblRunsite, tblSessions; String system_env, ab_env; int runsite; runsite = 0; //Local OS Services tblEnv = SystemUtil.getEnvVariableNames(); tblInfo = SystemUtil.getInfo(); tblRunsite = Services.systemGetOsServicesList(runsite); tblSessions = SystemUtil.getSessionTable("*", 5, 1); system_env = "windir"; ab_env = "AB_OUTDIR"; OConsole.oprint("\n" + system_env + " is set to " + SystemUtil.getEnvVariable(system_env)); OConsole.oprint("\n" + ab_env + " is set to " + SystemUtil.getEnvVariable(ab_env)); tblSessions.viewTable(); tblEnv.viewTable(); tblInfo.viewTable(); tblRunsite.viewTable(); } }

### `getSessionTable`

```java
public static Table getSessionTable(java.lang.String hostname, int timeout, int ping_all) throws OException
```

Returns a table representing the current Endur/Findur sessions running on the current database and server. The pingAll parameter controls whether the table mimics the System Monitor/sessions display (pingAll=0, shows only Master sessions) or the System Monitor/oping display (pingAll=1, shows all active modules). Security: Needs security privilege ACCESS_DIAGNOSTIC_KILLSESSION GUI: System Monitor -> Diagnostics -> Sessions System Monitor -> Diagnostics -> oPing list master sessions only (0) or all modules (1) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- hostname - limits output to the specified host; otherwise all active hosts are listed
- timeout - the time, in seconds, to wait for responses from remote hosts
- ping_all -

**Throws**
- OException

**AvsFunction:** SYSTEM_GetSessionTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblEnv, tblInfo, tblRunsite, tblSessions; String system_env, ab_env; int runsite; runsite = 0; //Local OS Services tblEnv = SystemUtil.getEnvVariableNames(); tblInfo = SystemUtil.getInfo(); tblRunsite = Services.systemGetOsServicesList(runsite); tblSessions = SystemUtil.getSessionTable("*", 5, 1); system_env = "windir"; ab_env = "AB_OUTDIR"; OConsole.oprint("\n" + system_env + " is set to " + SystemUtil.getEnvVariable(system_env)); OConsole.oprint("\n" + ab_env + " is set to " + SystemUtil.getEnvVariable(ab_env)); tblSessions.viewTable(); tblEnv.viewTable(); tblInfo.viewTable(); tblRunsite.viewTable(); } }

### `getSystemInfoTable`

```java
public static Table getSystemInfoTable(java.lang.String olf_session_id, int timeout) throws OException
```

Returns a table representing the system info for a session with the specified global session id. The returned table has the same structure as is provided by the system monitor. A null table is returned if an error or a timeout occurs. Security: Needs security privilege ACCESS_DIAGNOSTIC_KILLSESSION. GUI: System Monitor -> Diagnostics -> Sessions MINIMUM_SYSTEM_VERSION: V18R0

**Parameters**
- olf_session_id - The global session id
- timeout - The time, in seconds, to wait for responses from remote hosts. Values less than or equal to 0 will default to 180.

**Throws**
- OException

**AvsFunction:** SYSTEM_GetSystemInfoTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class getSess implements IScript { public void execute(IContainerContext context) throws OException { Table sessionTbl = null; Table systemInfoTbl = null; int foundRow = 0; sessionTbl = SystemUtil.getSessionTable("*", 10, 1); // hostname, timeout, pingAll // sessionTbl.viewTable(); foundRow = sessionTbl.unsortedFindString("process", "MASTER_MODULE", SEARCH_CASE_ENUM.CASE_SENSITIVE); if (foundRow > 0) { // Found a row that is for a MASTER_MODULE. Note that if the pingAll flag (above) is set to 0, the table will not have // process column, but all rows will be for Master processes. Same olf_process_id column exists. String globalSessionId = sessionTbl.getString("olf_process_id", 1); OConsole.oprint("Global Session ID = " + globalSessionId + " for the first Master Module found in the Session Table."); systemInfoTbl = SystemUtil.getSystemInfoTable(globalSessionId, -1); // This table will have the same structureand data as the table returned via the system monitor - diagnostics - sessions tab. // No columns will be hidden. if (systemInfoTbl != null) systemInfoTbl.viewTable(); } }

### `getInfo`

```java
public static Table getInfo() throws OException
```

Returns the system information string (as displayed by the "i" button in Master Central) in tabular form. GUI: Master Central --> System Monitor MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SYSTEM_GetInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblEnv, tblInfo, tblRunsite, tblSessions; String system_env, ab_env; int runsite; runsite = 0; //Local OS Services tblEnv = SystemUtil.getEnvVariableNames(); tblInfo = SystemUtil.getInfo(); tblRunsite = Services.systemGetOsServicesList(runsite); tblSessions = SystemUtil.getSessionTable("*", 5, 1); system_env = "windir"; ab_env = "AB_OUTDIR"; OConsole.oprint("\n" + system_env + " is set to " + SystemUtil.getEnvVariable(system_env)); OConsole.oprint("\n" + ab_env + " is set to " + SystemUtil.getEnvVariable(ab_env)); tblSessions.viewTable(); tblEnv.viewTable(); tblInfo.viewTable(); tblRunsite.viewTable(); } }

### `terminateSession`

```java
public static int terminateSession( Table sessionTbl) throws OException
```

This function provides secured users the ability to terminate one or more running sessions of any user logged into the database where the function is called. A session represents an OpenLink process running under a specific login name on a specific host. The function should be used in conjunction with the getSessionTable and requires security privilege 29330 (ACCESS_DIAGNOSTIC_KILLSESSION). The function should be used in conjunction with the getSessionTable . Security Privilege 29330 (ACCESS_DIAGNOSTIC_KILLSESSION) is required GUI: Sessions can be terminated ("Killed") through the System Monitor. Secured users can access the "Kill" session button through the Sessions Tab off of the Diagnostics Tab. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sessionTbl - Table , This argument is a table containing three string columns (hostname, loginname, and session_id). The table may contain more columns although will only utilize these three string columns. The table may contain multiple rows, one for each session to be terminated.

**Throws**
- OException

**AvsFunction:** SYSTEM_TerminateSession

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSessions, tblTerminate; tblSessions = SystemUtil.getSessionTable("", 5, 0); tblTerminate = Table.tableNew(); tblTerminate.select(tblSessions, "hostname, loginname, session_id", "username EQ administrator"); SystemUtil.terminateSession(tblSessions); } }

### `memorySize`

```java
public static int memorySize() throws OException
```

Returns the number of memory bytes allocated for the process. The process is either screng (if you are running a script) or the module that is running (e.g. master, ins, admin_mgr, etc.). The value returned by this function is limited to sizes less than 2 GB. This function was added so that scripts could determine if they are running out of memory, and could kill themselves. When executing this function on Unix, with OpenLink System versions greater than 80R1, this function returns the number of memory bytes allocated for the process. When executing this function on Unix, with OpenLink System versions below 80R1, this function always returns 0. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PROCESS_MemorySizeForScripts

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n memory allocated " + SystemUtil.memorySize()); } }

### `memorySizeDouble`

```java
public static double memorySizeDouble() throws OException
```

Returns the memory size fo a process as a double precision floating point number. NONE MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - An exception will throw if called from a toolkit application.

**AvsFunction:** PROCESS_MemorySizeForScriptsDouble

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n memory allocated " + SystemUtil.memorySizeDouble()); } }

### `startMemoryWatch`

```java
public static void startMemoryWatch() throws OException
```

Starts a memory watch, launching a utility designed to assist developers in identifying POSSIBLE memory leaks. The script should be run in debug mode. GUI equivalent: At a top-level manager, press Shift+F8 Note: Certain scripts (such as RTPE scripts) cache data. As a result, tables may legitimately exist after a script is run. This function is simply a tool to assist a developer in identifying possible memory leaks. It is the developer's responsibility to identify actual memory caused by OpenJVS scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TABLE_StartMemoryWatch

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table1, table2; SystemUtil.startMemoryWatch(); table1 = Table.tableNew("Table One"); table2 = Table.tableNew("Table Two"); table2.destroy(); SystemUtil.stopMemoryWatch(); } }

### `stopMemoryWatch`

```java
public static void stopMemoryWatch() throws OException
```

Stops a memory watch and opens a generic table viewer containing the following information about any UNDESTROYED tables: Table (name) Script Line Number Size in Bytes Bytes Allocated Double-clicking on the table name will launch the table in another table viewer. To identify a true memory leak, the process must be run twice in succession, creating the table twice. Tables that appear in the table viewer do not necessarily represent memory leaks. For instance, internally cached tables and the argt table are not meant to be destroyed. The script should be run in debug mode. GUI equivalent: At a top-level manager, press Shift+F8 Note: Certain scripts (such as RTPE scripts) cache data. As a result, tables may legitimately exist after a script is run. This function is simply a tool to assist a developer in identifying possible memory leaks. It is the developer's responsibility to identify actual memory caused by OpenJVS scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** TABLE_StopMemoryWatch

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table1, table2; SystemUtil.startMemoryWatch(); table1 = Table.tableNew("Table One"); table2 = Table.tableNew("Table Two"); table2.destroy(); SystemUtil.stopMemoryWatch(); } }

### `shutdown`

```java
public static void shutdown() throws OException
```

Uses the same mechanism as the admin manager to shutdown the system. Security: ADMIN_MGR_SYS_ADMIN_SHUTDOWN (2970) is required to run. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** SYSTEM_Shutdown

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SystemUtil.shutdown(); } }

### `setCurrentProcessDisplayName`

```java
public static void setCurrentProcessDisplayName(java.lang.String display_name) throws OException
```

This methods allows giving a custom process display name to the toolkit application invoking it. A process display name can be viewed from the OpenLink System Monitor screen by selecting the process table of the appropriate session the toolkit application in question belongs to. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- display_name - the display name to give to the currently running toolkit application

**Throws**
- OException

**AvsFunction:** OTK_SetCurrentProcessDisplayName

**Example:** public static void main(String[] args) { try { String binDir = "c:\\openlink\\bin"; String cfgFile = binDir + "\\defaultcfg.olf"; OLFToolkitAttach attacher = new OLFToolkitAttach(); attacher.setServerMode(true); attacher.TK_InitApp("", "", "", "", binDir, cfgFile); SystemUtil.setCurrentProcessDisplayName("MyToolkitAppDisplayName"); } catch (Exception e) { System.out.println(e.toString()); } }

### `startMemoryMonitoring`

```java
public static void startMemoryMonitoring() throws OException
```

No description documented.

**Throws**
- OException

### `stopMemoryMonitoring`

```java
public static void stopMemoryMonitoring() throws OException
```

No description documented.

**Throws**
- OException

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table, tblParameters; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.command("notepad", tblParameters); //When notepad is closed then script will continue tblParameters.destroy(); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table, tblParameters; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.command("notepad", tblParameters, 1); //When notepad is closed then script will continue tblParameters.destroy(); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.command("notepad", output); //When notepad is closed then script will continue party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename; Table party_table; int retval; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.command("notepad " + output); //When notepad is closed then script will continue party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.createProcess("notepad", tblParameters); tblParameters.destroy(); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad SystemUtil.createProcess("notepad", tblParameters, 1); tblParameters.destroy(); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table, tblParameters; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Setup Parameters for external executable tblParameters = Table.tableNew(); tblParameters.addCol("String_param", COL_TYPE_ENUM.COL_STRING); tblParameters.addRow(); tblParameters.setString(1, 1, output); //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad", tblParameters, 1, wait_time); //Script will continue after 5 seconds tblParameters.destroy(); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.createProcess("notepad", output); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad", output, wait_time); //Script will continue after 5 seconds party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad SystemUtil.createProcess("notepad " + output); party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String output, filename = "\\party_table.txt"; Table party_table; int retval, wait_time; party_table = Table.tableNew(); try { DBaseTable.execISql(party_table, "select * from party"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); party_table.destroy(); Util.exitFail(); } filename = "\\party_table.txt"; output = Util.getEnv("AB_OutDir") + filename; OConsole.oprint("\nOutputting to: " + output); retval = party_table.printTableToFile(output); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nParty Table Outputted"); } else { OConsole.oprint("\nParty Table output failed"); } //Open outputted file with notepad wait_time = 5000; SystemUtil.createProcess("notepad " + output, wait_time); //Script will continue after 5 seconds party_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; String env_var; // Set the CUSTOM_REPORTING_DIR environment variable to c:/temp retval = SystemUtil.setEnvVariable("CUSTOM_REPORTING_DIR", "c:/temp"); if (retval != 1){ OConsole.oprint("Failed to Set Environment Variable"); Util.exitFail(); } // Insure the new setting of the CUSTOM_REPORTING_DIR env_var = SystemUtil.getEnvVariable("CUSTOM_REPORTING_DIR"); OConsole.oprint(env_var); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblEnv, tblInfo, tblRunsite, tblSessions; String system_env, ab_env; int runsite; runsite = 0; //Local OS Services tblEnv = SystemUtil.getEnvVariableNames(); tblInfo = SystemUtil.getInfo(); tblRunsite = Services.systemGetOsServicesList(runsite); tblSessions = SystemUtil.getSessionTable("*", 5, 1); system_env = "windir"; ab_env = "AB_OUTDIR"; OConsole.oprint("\n" + system_env + " is set to " + SystemUtil.getEnvVariable(system_env)); OConsole.oprint("\n" + ab_env + " is set to " + SystemUtil.getEnvVariable(ab_env)); tblSessions.viewTable(); tblEnv.viewTable(); tblInfo.viewTable(); tblRunsite.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class getSess implements IScript { public void execute(IContainerContext context) throws OException { Table sessionTbl = null; Table systemInfoTbl = null; int foundRow = 0; sessionTbl = SystemUtil.getSessionTable("*", 10, 1); // hostname, timeout, pingAll // sessionTbl.viewTable(); foundRow = sessionTbl.unsortedFindString("process", "MASTER_MODULE", SEARCH_CASE_ENUM.CASE_SENSITIVE); if (foundRow > 0) { // Found a row that is for a MASTER_MODULE. Note that if the pingAll flag (above) is set to 0, the table will not have // process column, but all rows will be for Master processes. Same olf_process_id column exists. String globalSessionId = sessionTbl.getString("olf_process_id", 1); OConsole.oprint("Global Session ID = " + globalSessionId + " for the first Master Module found in the Session Table."); systemInfoTbl = SystemUtil.getSystemInfoTable(globalSessionId, -1); // This table will have the same structureand data as the table returned via the system monitor - diagnostics - sessions tab. // No columns will be hidden. if (systemInfoTbl != null) systemInfoTbl.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblSessions, tblTerminate; tblSessions = SystemUtil.getSessionTable("", 5, 0); tblTerminate = Table.tableNew(); tblTerminate.select(tblSessions, "hostname, loginname, session_id", "username EQ administrator"); SystemUtil.terminateSession(tblSessions); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n memory allocated " + SystemUtil.memorySize()); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n memory allocated " + SystemUtil.memorySizeDouble()); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table1, table2; SystemUtil.startMemoryWatch(); table1 = Table.tableNew("Table One"); table2 = Table.tableNew("Table Two"); table2.destroy(); SystemUtil.stopMemoryWatch(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { SystemUtil.shutdown(); } }
```

```java
public static void main(String[] args) { try { String binDir = "c:\\openlink\\bin"; String cfgFile = binDir + "\\defaultcfg.olf"; OLFToolkitAttach attacher = new OLFToolkitAttach(); attacher.setServerMode(true); attacher.TK_InitApp("", "", "", "", binDir, cfgFile); SystemUtil.setCurrentProcessDisplayName("MyToolkitAppDisplayName"); } catch (Exception e) { System.out.println(e.toString()); } }
```

## Provenance

Embedded pages: `SystemUtil.html`, `SystemUtil_1.html`
