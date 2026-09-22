# Tpm

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Tpm extends java.lang.Object`

No class-level description documented.

## Constructors

### `Tpm`

```java
public Tpm()
```

No description documented.

## Methods

### `getUdwVariables`

```java
public static com.olf.openjvs.Table getUdwVariables() throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will retrieve a copy of the variable table passed into the UDW Script on Row Select/Unselect. Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE error code on failure. MINIMUM_SYSTEM_VERSION: V11

**Returns:** a copy of the variable table passed to the task.

**Throws**
- com.olf.openjvs.OException

### `setUdwVariables`

```java
public static int setUdwVariables(com.olf.openjvs.Table variableTable) throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will set all values in the variable table to TPM Task Assignment Main plugin as well as setting them to the local copy held for the script. Changes are not saved until the user completes the task. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- variableTable - - the variable table containing variables to be set

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE error code on failure.

**Throws**
- com.olf.openjvs.OException

### `getUdwArgTable`

```java
public static com.olf.openjvs.Table getUdwArgTable(java.lang.String varTableName) throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will retrieve the 'varTableName' variable from TPM Task Assignment plugin. Note: variables of type table are not available in the variable table and must be retrieved with this method. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- varTableName - - the name of the variable, of type argTable, to get

**Returns:** a copy of the table for variable varTableName.

**Throws**
- com.olf.openjvs.OException

### `setUdwArgTable`

```java
public static int setUdwArgTable(java.lang.String varTableName, com.olf.openjvs.Table varTable) throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will set the 'varTableName' variable argTable to TPM Task Assignment Main plugin. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- varTableName - - the name of the variable, of type argTable, to set
- varTable - - the table to set

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_CODE error code on failure.

**Throws**
- com.olf.openjvs.OException

### `getUdwTaskContext`

```java
public static com.olf.openjvs.Table getUdwTaskContext() throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Returns a table containing information related to the task. Each entry will be a column with the name show below. The one row table will contain the value for the following fields: "process" - Definition Name. String. "task" - Task/Step Name. String. "assigned_to" - String. "assigned_group" - String. "task_id_str" - task id. String. "instance_id" - process id. String. MINIMUM_SYSTEM_VERSION: V11

**Returns:** task id of active row.

**Throws**
- com.olf.openjvs.OException

### `getUdwDefinitionName`

```java
public static java.lang.String getUdwDefinitionName(com.olf.openjvs.Table tpmUdwDataTable) throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Returns the Definition Name of the TPM Task Assignment row passed into the UDW script. This function should only be used after a UDW_GENERIC_EVENT, before calling UserDataWorksheet.loadNewInstance. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tpmUdwDataTable - - the TPM UDW Data table. Passed in on a UDW_GENERIC_EVENT, retrieved with UserDataWorksheet.getAuxiliaryData().

**Returns:** definition name of active row.

**Throws**
- com.olf.openjvs.OException

### `getTpmMsgType`

```java
public static com.olf.openjvs.enums.TPM_UDW_PAYLOAD_TYPES getTpmMsgType() throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. For a TPM UDW Edit Generic Event returns the TPM_UDW_PAYLOAD_TYPES. the UDW script. Which tells the script the type of message the TPM Task Assignment screen has sent. MINIMUM_SYSTEM_VERSION: V11

**Returns:** TPM_UDW_PAYLOAD_TYPES - the type of message the TPM Task Assignment screen sent.

**Throws**
- com.olf.openjvs.OException

### `udwAccept`

```java
public static int udwAccept() throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will accept the active task as if the user presed the accept button on the TPM Task Assignment screen. MINIMUM_SYSTEM_VERSION: V11

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_INVALID_ARG if active task not valid OLF_RETURN_APP_FAILURE if Accept fails.

**Throws**
- com.olf.openjvs.OException

### `udwComplete`

```java
public static int udwComplete() throws com.olf.openjvs.OException
```

To be used in TPM Task Assignment UDW script only. Will complete the active task as if the user presed the Complete button on the TPM Task Assignment screen. MINIMUM_SYSTEM_VERSION: V11

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, OLF_RETURN_INVALID_ARG if active task not valid OLF_RETURN_APP_FAILURE if Complete fails.

**Throws**
- com.olf.openjvs.OException

### `getTaskList`

```java
public static com.olf.openjvs.Table getTaskList() throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. user If specified, only tasks belonging to this user will be returned. If omitted, tasks for all users will be returned if caller has proper security access. vars Logical flag specifying if the variables associated with the tasks will be returned with the basic task information. services Logical flag specifying that a table with desktop services configured for this task will be returned with the basic task information. PREREQUISITES: A TPM service must be running MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** A table containing tasks assigned to the specified user

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetTaskListForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance(); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }

### `getTaskList`

```java
public static com.olf.openjvs.Table getTaskList(java.lang.String user) throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. user If specified, only tasks belonging to this user will be returned. If omitted, tasks for all users will be returned if caller has proper security access. vars Logical flag specifying if the variables associated with the tasks will be returned with the basic task information. services Logical flag specifying that a table with desktop services configured for this task will be returned with the basic task information. PREREQUISITES: A TPM service must be running MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user -

**Returns:** A table containing tasks assigned to the specified user

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetTaskListForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate"); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }

### `getTaskList`

```java
public static com.olf.openjvs.Table getTaskList(java.lang.String user, int get_vars) throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. user If specified, only tasks belonging to this user will be returned. If omitted, tasks for all users will be returned if caller has proper security access. vars Logical flag specifying if the variables associated with the tasks will be returned with the basic task information. services Logical flag specifying that a table with desktop services configured for this task will be returned with the basic task information. PREREQUISITES: A TPM service must be running MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user -
- get_vars -

**Returns:** A table containing tasks assigned to the specified user

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetTaskListForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate", 0); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }

### `getTaskList`

```java
public static com.olf.openjvs.Table getTaskList(java.lang.String user, int get_vars, int get_services) throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. user If specified, only tasks belonging to this user will be returned. If omitted, tasks for all users will be returned if caller has proper security access. vars Logical flag specifying if the variables associated with the tasks will be returned with the basic task information. services Logical flag specifying that a table with desktop services configured for this task will be returned with the basic task information. PREREQUISITES: A TPM service must be running MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user -
- get_vars -
- get_services -

**Returns:** A table containing tasks assigned to the specified user

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetTaskListForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate", 0, 0); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }

### `presetVariable`

```java
public static int presetVariable(java.lang.String name, java.lang.String value, java.lang.String type) throws com.olf.openjvs.OException
```

Set the value of a single instance variable. Note that to set multiple variable values it is much more efficient to use the Tpm.presetVariables function. name The name of the variable to be set. value The value to be assigned to the variable. type The data type of the variable (Into, LongInt, Double, String, and so forth). info Additional information required to specify the variable value (for example, for a PickList variable, the name of the associated reference list). Note: This function is only valid in an operation service preprocess script. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires 54005

**Parameters**
- name -
- value -
- type -

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_PresetVariable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); Tpm.presetVariable("Initials", "ABC", "String"); } }

### `presetVariable`

```java
public static int presetVariable(java.lang.String name, java.lang.String value, java.lang.String type, java.lang.String info) throws com.olf.openjvs.OException
```

Set the value of a single instance variable. Note that to set multiple variable values it is much more efficient to use the Tpm.presetVariables function. name The name of the variable to be set. value The value to be assigned to the variable. type The data type of the variable (Into, LongInt, Double, String, and so forth). info Additional information required to specify the variable value (for example, for a PickList variable, the name of the associated reference list). Note: This function is only valid in an operation service preprocess script. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires 54005

**Parameters**
- name -
- value -
- type -
- info - [optional] additional information needed to correctly define the variable value (e.g., for PickList, this is the reference table number for the list).

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_PresetVariable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); Tpm.presetVariable("Initials", "ABC", "String", ""); } }

### `createVariableTable`

```java
public static com.olf.openjvs.Table createVariableTable() throws com.olf.openjvs.OException
```

Create a table that can be used as the argument for the Tpm.setVariables and Tpm.presetVariables()function. This table is populated using the Tpm.addXxxxxToVariableTable() functions. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Admin / Run Definition MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires 54003

**Returns:** A table pointer

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_CreateVariableTableForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Tpm.createVariableTable(); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); vars.setString(3, 1, "Double"); vars.setString(4, 1, ""); proc_id = Tpm.startInstance("Validate", vars); } }

### `addIntToVariableTable`

```java
public static int addIntToVariableTable(com.olf.openjvs.Table v, java.lang.String name, int value) throws com.olf.openjvs.OException
```

Adds an integer variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name -
- value -

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddIntToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", 123456789012); Tpm.setVariables(pid, t); t.destroy(); } }

### `addStringToVariableTable`

```java
public static int addStringToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value) throws com.olf.openjvs.OException
```

Adds a string variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - string , the string value assigned to the variable.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddStringToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addDoubleToVariableTable`

```java
public static int addDoubleToVariableTable(com.olf.openjvs.Table v, java.lang.String name, double value) throws com.olf.openjvs.OException
```

Adds a double variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - double , the double value assigned to the variable.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddDoubleToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addBooleanToVariableTable`

```java
public static int addBooleanToVariableTable(com.olf.openjvs.Table v, java.lang.String name, int value) throws com.olf.openjvs.OException
```

Adds a Boolean variable value to the specified variable table. var TPM variable table, created with Tpm.createVariableTable(); name The name of the variable being set. value The value assigned to the variable (1 = TRUE, 0 = FALSE). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - int , the value assigned to the variable (1 = TRUE, 0 = FALSE).

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddBooleanToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addPickListToVariableTable`

```java
public static int addPickListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, int ref_list) throws com.olf.openjvs.OException
```

Add a pick list variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. The value may be the formatted list value (label) or a string representation of the integer value (ival). list_id The enumeration of the reference list id (for example, PERSONNEL_TABLE). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - string , the string value assigned to the variable.
- ref_list - int , the reference list id associated with the picklist (e.g., SHM_USR_TABLES_ENUM.PERSONNEL_TABLE).

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddPickListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addMultiSelectPickListToVariableTable`

```java
public static int addMultiSelectPickListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, int ref_list) throws com.olf.openjvs.OException
```

Add a multiselect pick list variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. values Values of variable to be set. The values may be the formatted list values (label) or a string representation of the integer values (ival). Multiple values may be set as a comma-separated list. list_id The enumeration of the reference list id (e.g., PERSONNEL_TABLE). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - string , the comma-separated value list assigned to the variable.
- ref_list - int , the reference list id associated with the picklist (e.g., SHM_USR_TABLES_ENUM.PERSONNEL_TABLE).

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddMultiSelectPickListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addUserListToVariableTable`

```java
public static int addUserListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, java.lang.String userlist) throws com.olf.openjvs.OException
```

Adds a user picklist variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. userlist Name of the user picklist MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name -
- value -
- userlist -

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddUserListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addUserListToVariableTable(t, "TestPickList", "trader1", "people"); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addMultiSelectUserListToVariableTable`

```java
public static int addMultiSelectUserListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, java.lang.String userlist) throws com.olf.openjvs.OException
```

Adds a multiselect user picklist variable value to the specified variable table vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. values Values of variable to be set. The values may be the formatted list values (label) or a string representation of the integer values (ival). Multiple values may be set as a comma-separated list. userlist Name of the user picklist MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name -
- value -
- userlist -

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddMultiSelectUserListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectUserListToVariableTable(t, "TestMulti", "trader1,trader2", "people"); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addCustomListToVariableTable`

```java
public static int addCustomListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, java.lang.String list_values) throws com.olf.openjvs.OException
```

Adds an integer variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. values Values of variable to be set. The values may be the formatted list values (label) or a string representation of the integer values (ival). Multiple values may be set as a comma-separated list. list_id The enumeration of the reference list id (e.g., PERSONNEL_TABLE). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v - TablePtr, a table created by calling TPM_CreateVariableTable().
- name - string , the name of the variable being set.
- value - string , the string value assigned to the variable.
- list_values - string , the comma-separated values that define the custom list - optional.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_AddCustomListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addJdToVariableTable`

```java
public static int addJdToVariableTable(com.olf.openjvs.Table v, java.lang.String name, int jd) throws com.olf.openjvs.OException
```

Add a date variable value to the specified variable table, specified as a Julian date. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- jd - int , the julian date value assigned to the variable.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddJdToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addDateToVariableTable`

```java
public static int addDateToVariableTable(com.olf.openjvs.Table v, java.lang.String name, com.olf.openjvs.ODateTime value) throws com.olf.openjvs.OException
```

Add a date variable value to the specified variable table, specified as a DATE_TIME. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - ODateTime* , the date/time value assigned to the variable.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddDateToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addSymbolicDateToVariableTable`

```java
public static int addSymbolicDateToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value) throws com.olf.openjvs.OException
```

Add a date variable value to the specified variable table, specified as a symbolic date string. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- v -
- name - string , the name of the variable being set.
- value - string , the symbolic date assigned to the variable (e.g., 2fom).

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddSymbolicDateToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `addArgTableToVariableTable`

```java
public static int addArgTableToVariableTable(com.olf.openjvs.Table v, java.lang.String name, com.olf.openjvs.Table value) throws com.olf.openjvs.OException
```

Adds an argument table to the specified variable table. var TPM variable table, created with Tpm.createVariableTable(); name The name of the variable being set. value Table, The Argument Table to be set. Do not pass a copy, the API will make a copy of this table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- v - Table , a TPM variable table, created with createVariableTable ();
- name - string , the name of the variable being set.
- value - Table, The Argument Table to be set. Do not pass a copy, the API will make a copy of this table.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddArgTableToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, sample_argt; String pid; ODateTime dt; sample_argt = Table.tableNew(); sample_argt.addCol("TestString", COL_TYPE_ENUM.COL_STRING); sample_argt.setString("TestString", sample_argt.addRow(), "New Argument Table to variable table"); argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.addArgTableToVariableTable(t, "TestArgTable", sample_argt); Tpm.setVariables(pid, t); t.destroy(); sample_argt.destroy(); } }

### `presetVariables`

```java
public static int presetVariables(com.olf.openjvs.Table var_table) throws com.olf.openjvs.OException
```

Set the values of instance variables specified in the variable argument. The table should be created by a call to Tpm.createVariableTable(). varTable The table of variables and their values. Note: This function is only valid in an operation service preprocess script. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires 54005

**Parameters**
- var_table - the table of variable values to be preset.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_PresetVariables

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Tpm.createVariableTable(); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); vars.setString(3, 1, "Double"); vars.setString(4, 1, ""); Tpm.presetVariables(vars); } }

### `presetArgTable`

```java
public static int presetArgTable(java.lang.String name, com.olf.openjvs.Table arg_table) throws com.olf.openjvs.OException
```

Set an ArgTable-type variable in the process instance to the xml representation of the ArgTable parameter. Note: This function is only valid in an operation service preprocess script. name The variable name. ArgTable A table of data that is converted to xml and assigned to the variable PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires 54005

**Parameters**
- name - string , the name of the ArgTable variable.
- arg_table - Table , the table of values to be preset.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_PresetArgTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Table.tableNew("var"); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); Tpm.presetArgTable("", vars); } }

### `setPostProcessTpmDefinition`

```java
public static int setPostProcessTpmDefinition(java.lang.String tpm_defn_name) throws com.olf.openjvs.OException
```

When called from an Op Service PreProcess script, this function explicitly sets a TPM definition to be run as the PostProcess step for the Op Service. The selected TPM definition must be triggered by an Ops Service. The Op Service Type must match the op service that invoked the preprocess script. name Name of the TPM definition to be executed as the Ops Service post process. NOTE: Function is only valid within an Ops Service PreProcess script. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tpm_defn_name -

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - An exception will throw if called from a toolkit application.

**AvsFunction:** TPM_SetPostProcessTpmDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt; int cpty; argt = context.getArgumentsTable(); tran = argt.getTran("tran", 1); cpty = tran.getExternalBunit(); if (cpty == 20001){ Tpm.setPostProcessTpmDefinition("Special Counterparty"); } } }

### `addMultiSelectCustomListToVariableTable`

```java
public static int addMultiSelectCustomListToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value, java.lang.String list_values) throws com.olf.openjvs.OException
```

Add a multiselect custom pick list variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. values Values of variable to be set. The values may be the formatted list values (label) or a string representation of the integer values (ival). Multiple values may be set as a comma-separated list. PREREQUISITES: Must have created a variable table by calling TPM_CreateVaraibelTable(). MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Requires Security Privilege 54005. SPECIFIC_CONTEXT: Works only with TPM configured and running.

**Parameters**
- v - TablePtr, created by a call to TPM_CreateVariableTable()
- name - String, name of the variable to be modified
- value - String, new value of the variable
- list_values - String, new list of valid values for this CustomList variable - optional

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddMultiSelectCustomListToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); Tpm.addMultiSelectCustomListToVariableTable(t, "TestCustom", "Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `getDocumentDirectoryForWebService`

```java
@Deprecated public static java.lang.String getDocumentDirectoryForWebService(java.lang.String web_service_addr) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- web_service_addr - URL to the root directory of a TPM Web Service

**Returns:** Returns operating system file path on success, null string on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetDocumentDirectoryForWebServiceForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path; try { path = TPM_GetDocumentDirectoryForWebService("http://webHost:8080/TpmService"); if (path != null) { OConsole.oprint("Documents are stored in directory " + path + "\n"); } } catch (OException oerr) { OConsole.oprint("Exception caught:" + oerr.getMessage() + "\n"); } } }

### `getVariablesForDefinition`

```java
public static int getVariablesForDefinition(java.lang.String defn_name, com.olf.openjvs.Table result_table) throws com.olf.openjvs.OException
```

Retrieves the List of Variables for the given Definition. name TPM definition name MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- defn_name - String , name of the TPM Definition
- result_table - Table , Result table provided.

**Returns:** A table contaning a list of variables.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetVariablesForDefinitionForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vtbl; vtbl = Table.tableNew(); Tpm.getVariablesForDefinition("SendEmailStep", vtbl); vtbl.destroy(); } }

### `getStepsForDefinition`

```java
public static int getStepsForDefinition(java.lang.String defn_name, com.olf.openjvs.Table result_table) throws com.olf.openjvs.OException
```

Retrieves the List of Steps for the given Definition. name TPM definition name PREREQUISITES: TPM Service must be running MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- defn_name - String , name of the TPM Definition
- result_table - Table , Result table provided.

**Returns:** A table with the list of steps is returned

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetStepsForDefinitionForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table stbl = Table.tableNew(); Tpm.getStepsForDefinition("SendEmailStep", stbl); stbl.destroy(); } }

### `addXmlStringToVariableTable`

```java
public static int addXmlStringToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String value) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `activateDefinition`

```java
public static int activateDefinition(java.lang.String definitionName) throws com.olf.openjvs.OException
```

The method activate specified TPM definition. name The Name of the definition that requires activation. ASSOCIATED_GUI_PROCESS: TPM Admin Desktop -> Definitions Tab

**Parameters**
- definitionName - string, the Name of the definition that requires activation.

**Returns:** Success = 1 Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_ActivateDefinitionForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; definitionName = "Test"; Tpm.activateDefinition(definitionName); } }

### `getAuthorizationStatus`

```java
public static int getAuthorizationStatus(java.lang.String definitionName) throws com.olf.openjvs.OException
```

The method get the current Authorization status of the definition. The Authorization status may be: "Authorization Pending" (status = 0 ) "Authorized" (status = 1 ) "Not Authorized" (status = 2 )

**Parameters**
- definitionName - string, the Name of the definition whose Authorization status needs to be fetched.

**Returns:** Returns the current Authorization status on Success Returns -1 on failure

**Throws**
- com.olf.openjvs.OException - Throws an OException on error

**AvsFunction:** TPM_GetAuthorizationStatusForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; int status; definitionName = "Test"; status = Tpm.getAuthorizationStatus(definitionName); } }

### `getActivationStatus`

```java
public static int getActivationStatus(java.lang.String definitionName) throws com.olf.openjvs.OException
```

Retrieves the current activation status of the definition name. The Activation status can be BPMDEF_STATUS_INACTIVE = 0 Inactive A status of Inactive means a definition has never been made Active BPMDEF_STATUS_ACTIVE = 1 Active A status of Active indicates that a definition is able to run. BPMDEF_STATUS_MODIFIED = 2 Modified A status of Modified indicates that the definition has been edited, but not yet deployed to the TPM Engine. BPMDEF_STATUS_ACTIVATION_REQUIRED = 3 Modified/Activate There is already a definition Activated but it has been modified BPMDEF_STATUS_TEMPLATE = 4 Read Only definition BPMDEF_STATUS_ARCHIVED = 5 The definition has been archived BPMDEF_STATUS_MANUAL_REACTIVATION_REQUIRED = 6 Manual Re-activation Required A Modified/Activate definition required manual reactivation BPMDEF_STUATUS_UNKNOWN = -1 Status is unknown.

**Parameters**
- definitionName - string, the Name of the definition whose Activation status needs to be fetched.

**Returns:** Returns the current Activation status on Success Returns -1 (unknown status) on failure

**Throws**
- com.olf.openjvs.OException - Throws an OException on error

**AvsFunction:** TPM_GetActivationStatusForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; int status; definitionName = "Test"; status = Tpm.getActivationStatus(definitionName); } }

### `setAuthorizationStatus`

```java
public static int setAuthorizationStatus(java.lang.String definitionName, int status) throws com.olf.openjvs.OException
```

Set the authorization status of the particular TPM definition to either of these Authorization Pending" (status = 0), Authorized" (status = 1) Not Authorized" ( status = 2) PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: TPM Admin Desktop -> Definitions Tab

**Parameters**
- definitionName - string, the Name of the definition that requires its authorization status to be set.
- status - int, Authorization Status

**Returns:** Success = OLF_RETURN_SUCCEED (1) Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_SetAuthorizationStatusForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName = "Test"; int status = 1; Tpm.setAuthorizationStatus(definitionName, status); } }

### `deleteDefinition`

```java
public static int deleteDefinition(int service_id, java.lang.String definition_name) throws com.olf.openjvs.OException
```

The function takes in a definition name and deletes the corresponding TPM definition. service_id The Id from the TPM service Name. If mentioned 0 it will pick any TPM service which is online ASSOCIATED_GUI_PROCESS: TPM Admin Desktop -> Definitions Tab-> File -> Delete Definition SECURITY: Require 54001

**Parameters**
- service_id - int, Service Id
- definition_name - string, definition name

**Returns:** Success = OLF_RETURN_SUCCEED(1) Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_DeleteDefinitionForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int service_id = 312; String defId = "tmpdef"; Tpm.deleteDefiniton(service_id, defId); } }

### `queryTasks`

```java
public static com.olf.openjvs.Table queryTasks(com.olf.openjvs.Table params) throws com.olf.openjvs.OException
```

The function takes in a parameters table based on which tasks need to be retrieved and then queries the database to return a table of open tasks. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- params - table, Parameter Table

**Returns:** Success = OLF_RETURN_SUCCEED(1) and returns a table of open tasks Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on Error

**AvsFunction:** TPM_QueryTasksForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table params, queryTasks; params = Table.tableNew(); queryTasks = Table.tableNew(); //fill or retrieve parameter table queryTasks = Tpm.queryTasks(params); queryTasks.viewTable(); params.destroy(); queryTasks.destroy(); } }

### `exportDefinition`

```java
@Deprecated public static int exportDefinition(java.lang.String exp_defnName, java.lang.String file_name, java.lang.String file_path, java.lang.String tpm_defn_names) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- exp_defnName - string, Name of the Export definition
- file_name - string, Name of the file to which TPM definitions will be exported to.
- file_path - string, Path of the file to which TPM definitions will be exported to.
- tpm_defn_names - string, Name(s) of TPM Definitions to Export

**Returns:** Success - OLF_RETURN_SUCCEED (1) Failure - OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws an OException on error

**AvsFunction:** TPM_ExportDefn

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defn_name = "STD_EXPORT Trade Process Mgmt"; String file_name = "Test.xml"; String file_path = "c:\Temp"; String test_defn_single = "Test"; String test_defn_multiple = "Test+New"; int retval_single = Tpm.exportDefinition(defn_name, file_name, file_path, test_defn_single); int retval_multiple = Tpm.exportDefinition(defn_name, file_name, file_path, test_defn_multiple); } }

### `importDefinition`

```java
@Deprecated public static int importDefinition(java.lang.String imp_defnName, java.lang.String file_name, java.lang.String file_path, int ign_err, int ovrwrite) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- imp_defnName - string, Name of the Import definition
- file_name - string, Name of the file from which TPM definitions will be imported.
- file_path - string, Path of the file from which TPM definitions will be imported.
- ign_err - int, Ignore error flags
- ovrwrite - int, Overwrite flag

**Returns:** Success = OLF_RETURN_SUCCEED(1) Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws an OException on error

**AvsFunction:** TPM_ImportDefn

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defn_name = "STD_IMPORT Trade Process Mgmt"; String file_name = "Test.xml"; String file_path = "c:\Temp"; int ign_error = TRUE; int overwrite = FALSE; int retval = Tpm.importDefinition(defn_name, file_name, file_path, ign_error, overwrite); } }

### `addDirectoryFileToVariableTable`

```java
public static int addDirectoryFileToVariableTable(com.olf.openjvs.Table v, java.lang.String name, java.lang.String dir_path) throws com.olf.openjvs.OException
```

Adds a 'Files' type variable to a TPM variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be inserted value Directory Manager (DirNode) path to file PREREQUISITES: A TPM Service must be configured and running. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- v - TPM Variable Table
- name - Name of variable to be inserted
- dir_path - Directory Manager (DirNode) path to file

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on errors.

**AvsFunction:** TPM_AddDirectoryFileToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addDirectoryFileToVariableTable(t, "TestFile", "/User/trader1/MyDocument"); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addXmlStringToVariableTable(t, "TestXml", "<messages><message>Hello, World</message></messages>"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }

### `retrieveReports`

```java
public static com.olf.openjvs.Table retrieveReports(java.lang.String instance_str) throws com.olf.openjvs.OException
```

Used to retrieve the reports generated by a TPM workflow MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- instance_str - TPM instance id, represented as a string

**Returns:** Returns a table containing information (filename, title, date, etc.) about each report created during the TPM workflow. Returns empty table if no reports were found. Returns NULL on failure.

**Throws**
- com.olf.openjvs.OException - OException on failure

**AvsFunction:** TPM_RetrieveReportsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String instance_id = "10234"; Table reports = Tpm.retrieveReports(instance_id); reports.viewTable(); reports.destroy(); } }

### `purgeFromDatabaseByQid`

```java
public static int purgeFromDatabaseByQid(int qid) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createConfigFiles`

```java
public static int createConfigFiles() throws com.olf.openjvs.OException
```

For OLF internal use only. MINIMUM_SYSTEM_VERSION: V102

**Returns:** Returns OLF_RETURN_SUCCED on success, throws OException on failure

**Throws**
- com.olf.openjvs.OException - Throws OException if no configured TPM service exists, of if configuration files cannot be created.

**AvsFunction:** TPM_CreateConfigFiles

### `purgeDatabase`

```java
public static int purgeDatabase(com.olf.openjvs.Table tbl, int data_column) throws com.olf.openjvs.OException
```

This method takes a table of workflow_ids (unique each to Workflow) and tries to purge logs corresponding to these workflows from BPM and jbpm tables. If the workflow id is zero , the script expects 2 columns , op_services_run_id and item_num . So the table expects 3 columns with names 'instance_id', 'run_id' , 'item_num'. Data column is the instance_id column. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- tbl - List of instance_ids
- data_column - Instance_id column

**Returns:** This method returns 1 on success and throws OException on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_PurgeDatabaseForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TPM_SelectivePurge implements IScript { public void execute(IContainerContext context) throws OException { Table instance_tbl; int row, retval ; try { instance_tbl = Table.tableNew("Instance table"); instance_tbl.addCol("instance_id",COL_TYPE_ENUM.COL_INT64); row = instance_tbl.addRow(); instance_tbl.setInt64(1, row, 1306005); row = instance_tbl.addRow(); instance_tbl.setInt64(1, row, 1306077); retval = Tpm.purgeDatabase(instance_tbl, 1); instance_tbl.destroy(); } catch(OException e) { OConsole.oprint("OException: " +e); } } }

### `purgeOrphanWorkflows`

```java
@Deprecated public static int purgeOrphanWorkflows() throws com.olf.openjvs.OException
```

Deprecated.

**Returns:** Returns OLF_RETURN_SUCCEED on success; OLF_RETURN_APP_FAILURE on failre.

**Throws**
- com.olf.openjvs.OException - Throws OException if an error condition is enccountered.

**AvsFunction:** TPM_PurgeOrphanWorkflowsForScript

**Example:** package com.olf.example; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class tpmCleanup implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Tpm.purgeOrphanWorkflows(); } }

### `purgeDisconnectedVariables`

```java
@Deprecated public static int purgeDisconnectedVariables() throws com.olf.openjvs.OException
```

Deprecated.

**Returns:** Returns OLF_RETURN_SUCCEED on success; OLF_RETURN_APP_FAILURE on failre.

**Throws**
- com.olf.openjvs.OException - Throws OException if an error condition is enccountered.

**AvsFunction:** TPM_PurgeDisconnectedVariablesForScript

**Example:** package com.olf.example; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class tpmCleanup implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Tpm.purgeDisconnectedVariables(); } }

### `retrieveWorkflows`

```java
public static com.olf.openjvs.Table retrieveWorkflows() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `retrieveWorkflows`

```java
public static com.olf.openjvs.Table retrieveWorkflows(java.lang.String category) throws com.olf.openjvs.OException
```

The function takes the category of the TPM definition as an argument. If the category is a string "0" then it retrieves all currently running TPM definitions. If a particular category is specified, then it retrieves only the currently running TPM definitions from that category. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- category - string, Category Name

**Returns:** Success - A valid Table pointer Failure - NULL

**Throws**
- com.olf.openjvs.OException - throws OException on error.

**AvsFunction:** TPM_RetrieveWorkflowsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String category = "0"; TablePtr running_tpm_defn = Tpm.retrieveWorkflows(category); running_tpm_defn.viewTable(); running_tpm_defn.destroy(); } }

### `startWorkflow`

```java
public static long startWorkflow(java.lang.String definitionName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `startWorkflow`

```java
public static long startWorkflow(java.lang.String definitionName, com.olf.openjvs.Table varTable) throws com.olf.openjvs.OException
```

Starts a TPM workflow based on the specified TPM definiition. A table of variables with initial values may optionally be included. PREREQUISITES: Must be licensed for TPM (Trade Process Management). MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- definitionName - TPM definition that will be instantiated to create the workflow.
- varTable - TPM variable table containing variables with initial values that will be set at the start of the workflow.

**Returns:** Returns a 64 bit integer id of the started workflow. Returns 0 on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on errors

**AvsFunction:** TPM_StartWorkflowForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; vars = Tpm.createVariableTable(); Tpm.addDoubleToVariableTable(vars, "pi", 3.14159); proc_id = Tpm.startWorkflow("Validate", vars); } }

### `addLongIntToVariableTable`

```java
public static int addLongIntToVariableTable(com.olf.openjvs.Table v, java.lang.String name, long value) throws com.olf.openjvs.OException
```

Adds a Long integer variable value to the specified variable table. vars Table variable created by Tpm.createVariableTable(). name Name of variable to be set. value Value of variable to be set. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- v - TPM variable table where variables are stored before they are committed to the TPM workflow.
- name - The name of the variable being set.
- value - The value of the variable being set.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AddLongToVariableTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", 123456789012); Tpm.setVariables(pid, t); t.destroy(); } }

### `getVariables`

```java
public static com.olf.openjvs.Table getVariables(long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getVariables`

```java
public static com.olf.openjvs.Table getVariables(long workflowId, java.lang.String var) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getVariablesForDisplay`

```java
public static com.olf.openjvs.Table getVariablesForDisplay(long workflowId) throws com.olf.openjvs.OException
```

Retrieve the workflow variables associated with the specified workflow. If the var parameter is supplied, it specifies a single named variable to retrieve from the workflow. If var is omitted, all workflow variables are retrieved. PREREQUISITES: TPM Service must be running MINIMUM_SYSTEM_VERSION: V22_0 SECURITY: Requires 54004

**Parameters**
- workflowId - Workflow id (64-bit integer) that specified the workflow from which the variables will be retrieved.

**Returns:** A table of the variables retrieved from the process instance and their formatted information (formatted_value) from the workflow definition

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetVariablesForDisPlayScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.getVariablesForDisplay(proc_id, ""); vars.viewTable(); vars.destroy(); } }

### `getVariablesForDisplay`

```java
public static com.olf.openjvs.Table getVariablesForDisplay(long workflowId, java.lang.String var) throws com.olf.openjvs.OException
```

Retrieve the workflow variables associated with the specified workflow and their formatted information. If the var parameter is supplied, it specifies a single named variable to retrieve from the workflow. If var is omitted, all workflow variables are retrieved. PREREQUISITES: TPM Service must be running MINIMUM_SYSTEM_VERSION: V22_0 SECURITY: Requires 54004

**Parameters**
- workflowId - Workflow id (64-bit integer) that specified the workflow from which the variables will be retrieved.
- var - Optional variable name to be retrieved. If omitted, all variables for the specified workflow will be returned.

**Returns:** A table of the variables retrieved from the process instance and their formatted information (formatted_value) from the workflow definition

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetVariablesForDisPlayScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.getVariablesForDisplay(proc_id, "Modified"); vars.viewTable(); vars.destroy(); } }

### `getArgTable`

```java
public static com.olf.openjvs.Table getArgTable(long workflowId, java.lang.String name) throws com.olf.openjvs.OException
```

Get an ArgTable variable from the workflow. The data is converted to a table. Deprecated since V11. String parameters for workflow id are no longer supported. Use the new version of this method with a long (64bit) integer parameter instead. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running / Show Variables MINIMUM_SYSTEM_VERSION: V11 SECURITY: 54004

**Parameters**
- workflowId - Workflow id that identifies the workflow from which the ArgTable will be retrieved.
- name - Name of the ArgTable variable to be retrieved.

**Returns:** A table representing the xml variable retrieved from the process instance

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetArgTableForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table table_variable; proc_id = Tpm.startWorkflow("Validate"); table_variable = Tpm.getArgTable(proc_id, "data_table"); table_variable.viewTable(); table_variable.destroy(); } }

### `setVariable`

```java
public static int setVariable(long workflowId, java.lang.String name, java.lang.String value) throws com.olf.openjvs.OException
```

Set the value of a single instance variable. If the named variable has not been previously declared, the variable type (Int, Double, String, and so forth) is inferred from the supplied data value. Note that to set multiple variable values it is much more efficient to use the Tpm.setVariables() function. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54005

**Parameters**
- workflowId - Workflow Id of workflow where variable will be set.
- name - Name of variable to set.
- value - Value of variable to be set, represented as a string.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_SetVariableForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; proc_id = Tpm.startWorkflow("Validate"); Tpm.setVariable(proc_id, "TranNum", "12345"); } }

### `setVariables`

```java
public static int setVariables(long workflowId, com.olf.openjvs.Table varTable) throws com.olf.openjvs.OException
```

Set the values of workflow variables specified in the varTable argument. This table, which should be created by the TPM_CreateVariableTable()function, has four string columns: (name, value, type, info) The type column must be a valid TPM variable type. The info column is used to specify list information for PickList, MultiSelectPickList, and CustomList variables. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54005

**Parameters**
- workflowId - Id of workflow where variables will be set.
- varTable - TPM variable table containing variable names, values, and data types.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_SetVariablesForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vars; long proc_id; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.createVariableTable(); Tpm.addIntToVariableTable(vars, "TranNum", 12345); Tpm.addPickListToVariableTable(vars, "Trader", "JSmith", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE); Tpm.setVariables(proc_id, vars); }

### `setArgTable`

```java
public static int setArgTable(long workflowId, java.lang.String name, com.olf.openjvs.Table argTable) throws com.olf.openjvs.OException
```

Set an ArgTable-type variable in the workflow to the xml representation of the argTable parameter. The data is assigned to a variable named the same as the name of the ArgTable. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54005

**Parameters**
- workflowId - Id of target workflow where ArgTable will be set.
- name - Name of ArgTable variable to set.
- argTable - Table containing ArgTable data.

**Returns:** Success - OLF_RETURN_SUCCEED(1) Failure - OLF_RETURN_APP_FAILURE(-12)

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_SetArgTableForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table arg = Table.tableNew(); arg.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg.addRow(); arg.setInt(1, 1, 12345); proc_id = Tpm.startWorkflow("Validate"); Tpm.setArgTable(proc_id, "TranNums", arg); arg.destroy(); } }

### `signalWorkflow`

```java
public static int signalWorkflow(long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `signalWorkflow`

```java
public static int signalWorkflow(long workflowId, long token_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `signalWorkflow`

```java
public static int signalWorkflow(long workflowId, long token_id, java.lang.String error_message) throws com.olf.openjvs.OException
```

Advance the specified workflow to the next state as defined by the TPM definition. If the tokenId parameter is specified, the specified token will be signaled. If tokenId is zero or null, the process instance (such as the root token) is signaled. processId The workflow identifie tokenId The token identifier, represented as a string. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- workflowId - Id of the workflow that will be signalled.
- token_id - Id of the token within the workflow that will be signalled.
- error_message - Error message to add to the workflow. If provided this will add an entry in the error table and set the return status to a failed status.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_SignalWorkflowForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; proc_id = Tpm.startWorkflow("Validate"); Tpm.signalWorkflow(proc_id); } }

### `signalWorkflows`

```java
public static int signalWorkflows(com.olf.openjvs.Table workflow_table) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `signalWorkflows`

```java
public static int signalWorkflows(com.olf.openjvs.Table workflow_table, int workflow_col) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `signalWorkflows`

```java
public static int signalWorkflows(com.olf.openjvs.Table workflow_table, int workflow_col, int have_tokens) throws com.olf.openjvs.OException
```

Signals a list of workflows or token ids to advance workflows. Signals (advances) the workflow or tokens specified in the input table. Used as a convenience method when a large number of workflows need to be signaled. instance_table Table of workflow ids or token ids, represented as string values that are to be signaled. instance_col [optional] The column number in the instance_table parameter that holds the ids to be signaled. Defaults to column 1. have_tokens [optional] Flag that specifies if the id list in the instance_table consists of instance ids or token ids. Defaults to FALSE (0) indicating the values are instance ids. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Funcionality also available in the TPM Admin Desktop and TPM Management Desktop on the Running Business Processes tabs. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING). SPECIFIC_CONTEXT: Must have at least one TPM Domain Service running.

**Parameters**
- workflow_table - A table containing the list of workflows to be advanced (signalled).
- workflow_col - [optional] The column number in the workflow_table parameter that holds the ids to be signalled. Defaults to column 1.
- have_tokens - [optional] Flag that specifies if the id list in the workflow_table consists of workflow ids or token ids. Defaults to FALSE (0) indicationg the values are instance ids.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_SignalWorkflowsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, inst_tbl; start_tbl = Tpm.createStartInstanceTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartInstanceTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartInstanceTable(start_tbl, "Assign", var_tbl, 1); inst_tbl = Tpm.startWorkflows(start_tbl); inst_tbl.viewTable(); Tpm.signalInstances(inst_tbl); start_tbl.destroy(); var_tbl.destroy(); inst_tbl.destroy(); } }

### `abortWorkflow`

```java
public static int abortWorkflow(long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `moveToStep`

```java
public static int moveToStep(long workflowId, java.lang.String target) throws com.olf.openjvs.OException
```

Moves the specified workflow to the given step name, and resumes execution from that point. Any pending tasks will be cancelled. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Admin / Run Definition MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54003

**Parameters**
- workflowId - The id of the workflow that will be moved to a different step.
- target - The step where the workflow will resume execution.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - OException on error.

**AvsFunction:** TPM_MoveToStepForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; long workflowId = 32454; rc = Tpm.moveToStep(workflowId, "CheckValues"); } }

### `acceptTask`

```java
public static int acceptTask(long taskId, long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `acceptTask`

```java
public static int acceptTask(long taskId, long workflowId, int run_script) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `acceptTask`

```java
public static int acceptTask(long taskId, long workflowId, int run_script, java.lang.String comment) throws com.olf.openjvs.OException
```

Mark the specified task as accepted by the user. Once a task is accepted by a user, it may be completed by that user. taskId The task identifier of the task to be completed, represented as a string. workflowId The workflow id that owns the task. run_script Flag indicating that a task accept script will be executed prior to completing the task, if one is configured for the task. comment A text comment to be attached to the task. ASSOCIATED_GUI_PROCESS: Operations Manager / TPM Task Assignments MINIMUM_SYSTEM_VERSION: V11 SECURITY: 54005

**Parameters**
- taskId - Id number of the task to be accepted.
- workflowId - Workflow id number of the workflow that contains the task.
- run_script - A flag indicating if a configured task script should be executed (1) or skipped (0).
- comment - A comment string that will be associated with this task.

**Returns:** OLF_RETURN_SUCCEED or OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_AcceptTaskForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.acceptTask(taskId, workflowId, 1, "Task has been accepted"); tasks.destroy(); } }

### `assignTask`

```java
public static int assignTask(long taskId, long workflowId, java.lang.String user_name) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `assignTask`

```java
public static int assignTask(long taskId, long workflowId, java.lang.String user_name, java.lang.String comment) throws com.olf.openjvs.OException
```

Assign or reassign the task to the specified user. Once a task is assigned to a user, it may be completed by that user. MINIMUM_SYSTEM_VERSION: V12 SECURITY: Requires security privilege 54010 (BPM_REASSIGN_TASKS)

**Parameters**
- taskId - Id of task to be assigned.
- workflowId - Id of workflow that created the task.
- user_name - Name of user or group that will be assigned to the task.
- comment - A comment string describing the task.

**Returns:** OLF_RETURN_SUCCEED on success, otherwise OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_AssignTaskForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id String user_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); user_id = Ref.getUserName(); Tpm.assignTask(task_id, workflow_id, user_id, "Task assigned"); vars.destroy(); tasks.destroy(); } }

### `cancelTask`

```java
@Deprecated public static int cancelTask(long taskId, long workflowId) throws com.olf.openjvs.OException
```

Deprecated.

**Throws**
- com.olf.openjvs.OException

### `cancelTask`

```java
@Deprecated public static int cancelTask(long taskId, long workflowId, java.lang.String comment) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- taskId - Id of task to be cancelled.
- workflowId - Id of workflow that created the task.
- comment - Comment string describing the task.

**Returns:** OLF_RETURN_SUCCEED on success, otherwise OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_CancelTaskForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; long workflow_id, task_id; String user_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getString("taskId", 1); Tpm.cancelTask(task_id, workflow_id, "Cancel active task"); Tpm.signalWorkflow(workflow_id); tasks.destroy(); } }

### `commentTask`

```java
public static int commentTask(long taskId, long workflowId, java.lang.String comment) throws com.olf.openjvs.OException
```

Attach a text comment to the task. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING)

**Parameters**
- taskId - Id of the task.
- workflowId - Id of the workflow that created the task.
- comment - Comment string that will be associated with the task.

**Returns:** OLF_RETURN_SUCCEED on success, otherwise OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_CommentTaskForScipt

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; log workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); Tpm.commentTask(task_id, workflow_id, "Needs to be reviewed"); tasks.destroy(); } }

### `setTaskPriority`

```java
public static int setTaskPriority(long taskId, long workflowId, java.lang.String priority) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setTaskPriority`

```java
public static int setTaskPriority(long taskId, long workflowId, java.lang.String priority, java.lang.String comment) throws com.olf.openjvs.OException
```

Set the priority of the specified task (Assignment or Approval) to the given value, optionally adding a comment to the task. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING)

**Parameters**
- taskId - Id of the task.
- workflowId - Id of the workflow that created the task.
- priority - Task priority to be assigned to the task.
- comment - Comment string associated with the task.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_SetTaskPriorityForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.setTaskPriority(taskId, workflowId, "High", "Task has been escalated"); tasks.destroy(); } }

### `releaseTask`

```java
public static int releaseTask(long taskId, long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `releaseTask`

```java
public static int releaseTask(long taskId, long workflowId, java.lang.String comment) throws com.olf.openjvs.OException
```

A task that has been accepted can be returned to the original group using releaseTask. A released task must be accepted by another member of the assigned group before it can be completed. PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING)

**Parameters**
- taskId - Id of the task.
- workflowId - Id of the workflow that created the task.
- comment - Comment to be associated with the task.

**Returns:** Success = OLF_RETURN_SUCCEED(1) and returns a table of open tasks Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on Error

**AvsFunction:** TPM_ReleaseTaskForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.releaseTask(taskId, workflowId, "Task has been released"); tasks.destroy(); } }

### `getTaskComments`

```java
public static com.olf.openjvs.Table getTaskComments(long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTaskComments`

```java
public static com.olf.openjvs.Table getTaskComments(long workflowId, long taskId) throws com.olf.openjvs.OException
```

Retrieves all the task comments of the specified Tpm workflow or a specific task within the Tpm workflow. PREREQUISITES: A TPM service must be running for this function to return any values. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING)

**Parameters**
- workflowId - Id of the workflow from which task comments will be retreived.
- taskId - Id of a specific task for comments. If omitted, comments for all tasks in the workflow will be retrieved.

**Returns:** Retrurns a table containing the task comments, or a NULL table on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_GetTaskCommentsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.getTaskComments(workflowId, taskId); tasks.destroy(); } }

### `completeTask`

```java
public static int completeTask(long taskId, long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeTask`

```java
public static int completeTask(long taskId, long workflowId, com.olf.openjvs.Table vars) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeTask`

```java
public static int completeTask(long taskId, long workflowId, com.olf.openjvs.Table vars, int auto_accept) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeTask`

```java
public static int completeTask(long taskId, long workflowId, com.olf.openjvs.Table vars, int auto_accept, int run_script) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeTask`

```java
public static int completeTask(long taskId, long workflowId, com.olf.openjvs.Table vars, int auto_accept, int run_script, java.lang.String comment) throws com.olf.openjvs.OException
```

Mark the specified task as completed. Typically this function will cause the workflow to advance to the next state, as defined in the process definition. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54005 (BPM_MODIFY_RUNNING)

**Parameters**
- taskId - Id of task to be completed.
- workflowId - Id of workflow that created the task.
- vars - TPM Variable table containing values for output variables.
- auto_accept - Not Used
- run_script - Flag indicating if Complete Script configured for this task should be run.
- comment - Comment that is associated with this task.

**Returns:** OLF_RETURN_SUCCEED on success, otherwise OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_CompleteTaskForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getString("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); Tpm.completeTask(task_id, workflow_id, vars, 1, 1, "Task completed"); vars.destroy(); tasks.destroy(); } }

### `completeApproval`

```java
public static int completeApproval(long taskId, long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeApproval`

```java
public static int completeApproval(long taskId, long workflowId, com.olf.openjvs.Table vars) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `completeApproval`

```java
public static int completeApproval(long taskId, long workflowId, com.olf.openjvs.Table vars, java.lang.String comment) throws com.olf.openjvs.OException
```

Allow a single user with privileges to approve task. This method is a Master Approval of a TPM Task - all other Approval for this Task will be released. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54006 (BPM_OVERRIDE_RUNNING).

**Parameters**
- taskId - Id of Approval task to be completed.
- workflowId - Id of workflow that created the Approval task.
- vars - TPM Variable table that contains values for Output variables.
- comment - Comment string that will be associated with the Approval task.

**Returns:** OLF_RETURN_SUCCEED on success, otherwise OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_CompleteApprovalForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); Tpm.completeApproval(task_id, workflow_id, vars, "Approved by Credit Dept."); vars.destroy(); tasks.destroy(); } }

### `getWorkflowStatusAll`

```java
public static com.olf.openjvs.Table getWorkflowStatusAll() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowStatusAll`

```java
public static com.olf.openjvs.Table getWorkflowStatusAll(int active) throws com.olf.openjvs.OException
```

Retrieve information about all the process instances of all definitions. PREREQUISITES: TPM Service must be running ASSOCIATED_GUI_PROCESS: GUI Function: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54004

**Parameters**
- active - Flag indicating that only active workflows should be returned (defaults to 1 for TRUE).

**Returns:** A table of the process instance information.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetWorkflowStatusAllForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table workflowStatus; workflowStatus = Tpm.getInstanceStatusAll(); workflowStatus.viewTable(); workflowStatus.destroy(); } }

### `getWorkflowsByDefinition`

```java
public static com.olf.openjvs.Table getWorkflowsByDefinition(java.lang.String definitionName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowsByDefinition`

```java
public static com.olf.openjvs.Table getWorkflowsByDefinition(java.lang.String definitionName, int activeOnly) throws com.olf.openjvs.OException
```

Retrieve information about all the workflow instances of the specified workflow definition. PREREQUISITES: TPM Service must be running ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54004

**Parameters**
- definitionName - The TPM definition name with workflows to be retrieved.
- activeOnly - Flag indicating that only active workflows should be returned (Defaults to 1 for True).

**Returns:** A table of the process instances of the specified definition on success, or NULL table on failure.

**Throws**
- com.olf.openjvs.OException - OException on error.

**AvsFunction:** TPM_GetWorkflowsByDefinitionForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table workflows; String defnName = "VerifyParty"; workflows = Tpm.getInstancesByDefinition(defnName); workflows.viewTable(); workflows.destroy(); } }

### `getWorkflowStatus`

```java
public static com.olf.openjvs.Table getWorkflowStatus(long workflowId) throws com.olf.openjvs.OException
```

Retrieve information about the specified workflow. PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: GUI Function: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V12 SECURITY: Requires 54004

**Parameters**
- workflowId - Id of workflow for status retrieval.

**Returns:** A table of the workflow information, or NULL on failure. .In JBPM, the "nodes" subtable contains all step names in the workflow. In Camunda, it only contains those already traversed.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_GetWorkflowStatusForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId; Table workflows; workflowId = Tpm.startWorkflow("Validate"); workflows = Tpm.getWorkflowStatus(workflowId); workflows.viewTable(); workflows.destroy(); } }

### `getWorkflowLog`

```java
public static com.olf.openjvs.Table getWorkflowLog(long workflowId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowLog`

```java
public static com.olf.openjvs.Table getWorkflowLog(long workflowId, int logFilter) throws com.olf.openjvs.OException
```

Retrieve TPM workflow log entries for the specified workflow id. PREREQUISITES: TPM Service must be running ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V12 SECURITY: Requires 54004

**Parameters**
- workflowId - Id of workflow.
- logFilter - Filter level for log records returned: Valid values: 0 = Step Log 1 = Trace Log 3 = Variable Updates (if TPM service property Variable Logging is turned on). 5 = Details Log

**Returns:** Table containing the workflow log, or NULL on failure. Columns: "id" (string) - log id. For Camunda, same as Token ID. "process" (string) - workflow name "OpServiceRunId" (int) - ops service run id "timestamp" (Date Time) "action" (string) - Step, Task, Transition, Variable, etc "name" (string) "status" (string) "data" (string) - contents of Variables for action = "Variable". "type" (string)- For Camunda, Activity Id. For JBPM, log class name. "token" (string) - token id "user" (strinbg) - For Tasks, assigned user. Submitter for all other actions. "processId" (string) - workflow instance id. "version" (int) - workflow version. 'StepClassName" (string) - For Camunda, Activity name. For JBPM, internal class name for step, "seq_num" (integer) = step sequence number.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_GetWorkflowLogForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long id = 24543L; // get log of steps executed Table logs0 = Tpm.getWorkflowLog(id, 0); logs0.viewTable(); logs0.destroy(); // get log of steps and transitions Table logs1 = Tpm.getWorkflowLog(id, 1); logs1.viewTable(); logs1.destroy(); // get log of steps, transitions, and variables Table logs3 = Tpm.getWorkflowLog(id, 3); logs3.viewTable(); logs3.destroy(); // get log of steps, transitions, variables, and other events Table logs5 = Tpm.getWorkflowLog(id, 5); logs5.viewTable(); logs5.destroy(); } }

### `getWorkflowLogsByJd`

```java
public static com.olf.openjvs.Table getWorkflowLogsByJd(int startDate, int endDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowLogsByJd`

```java
public static com.olf.openjvs.Table getWorkflowLogsByJd(int startDate, int endDate, java.lang.String definitionName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowLogsByJd`

```java
public static com.olf.openjvs.Table getWorkflowLogsByJd(int startDate, int endDate, java.lang.String definitionName, java.lang.String serviceName) throws com.olf.openjvs.OException
```

Retrieve TPM workflow log entries by date range. ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V12 SECURITY: Requires 54004

**Parameters**
- startDate - Workflow start time is between the start date and the end date parameters as a Julian date.
- endDate - Workflow start time is between the start date and the end date parameters as a Julian date.
- definitionName - If specified, only retrieve logs from workflows from this TPM definition.
- serviceName - Depracated and no longer used.

**Returns:** A table containing the process instance logs.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetWorkflowLogsByJdForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table logs; int today; today = OCalendar.today(); logs = Tpm.getWorkflowLogsByJd(today-3, today, "Verify Party Info", ""); logs.viewTable(); logs.destroy(); } }

### `getWorkflowLogsByDate`

```java
public static com.olf.openjvs.Table getWorkflowLogsByDate(java.lang.String startDate, java.lang.String endDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowLogsByDate`

```java
public static com.olf.openjvs.Table getWorkflowLogsByDate(java.lang.String startDate, java.lang.String endDate, java.lang.String definitionName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getWorkflowLogsByDate`

```java
public static com.olf.openjvs.Table getWorkflowLogsByDate(java.lang.String startDate, java.lang.String endDate, java.lang.String definitionName, java.lang.String serviceName) throws com.olf.openjvs.OException
```

Retrieve TPM workflow log entries by date range. ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V12 SECURITY: Requires 54004

**Parameters**
- startDate - Workflow start time is between the start date and the end date parameters as a date string.
- endDate - Workflow start time is between the start date and the end date parameters as a date string.
- definitionName - If specified, retrieve only workflows based on given TPM definition.
- serviceName - Depracated and no longer used.

**Returns:** A table containing the process instance logs.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetWorkflowLogsByDateForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table logs; logs = Tpm.getWorkflowLogsByDate("-5D", "0D", "Verify Party Info", ""); logs.viewTable(); logs.destroy(); } }

### `getWorkflowId`

```java
public static long getWorkflowId() throws com.olf.openjvs.OException
```

Returns the current TPM workflow Id if running in the context of TPM (i.e., if Ref.amITpm() returns TRUE). PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54005

**Returns:** The current TPM workflow Id if running in the context of TPM; 0 otherwise.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetWorkflowIdForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.amITpm() != 0){ OConsole.oprint(Tpm.getWorkflowId()); } } }

### `getCurrentTokenId`

```java
public static long getCurrentTokenId() throws com.olf.openjvs.OException
```

Returns the current TPM workflow token Id if running in the context of TPM - if Ref.amITpm() is TRUE PREREQUISITES: TPM Service must be running. ASSOCIATED_GUI_PROCESS: Services Manager / Business Process Management / Running / Advance MINIMUM_SYSTEM_VERSION: V11 SECURITY: 54005

**Returns:** Returns TRUE if running in the context of a TPM workflow; FALSE otherwise.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_GetCurrentTokenIdForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.amITpm() != 0){ OConsole.oprint(Tpm.getCurrentTokenId()); } } }

### `createStartWorkflowTable`

```java
public static com.olf.openjvs.Table createStartWorkflowTable() throws com.olf.openjvs.OException
```

Creates a table used for input to the Tpm.startWorkflows() function. PREREQUISITES: TPM Service must be running ASSOCIATED_GUI_PROCESS: Services Manager / Trade Process Management / Running MINIMUM_SYSTEM_VERSION: V11 SECURITY: 54004

**Returns:** A table for input to the TPM_StarWorkflows() function.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_CreateStartWorkflowTableForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartInstanceTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartInstanceTable(start_tbl, "Assign", var_tbl, 1); workflow_tbl = Tpm.startInstances(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }

### `startWorkflows`

```java
public static com.olf.openjvs.Table startWorkflows(com.olf.openjvs.Table startWorkflowTable) throws com.olf.openjvs.OException
```

Attempts to start the TPM definitions specified by the input table which should be created by a call to Tpm.createStartInstanceTable(). PREREQUISITES: TPM Service must be running. MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires 54003 (BPM_RUN_MANUALLY)

**Parameters**
- startWorkflowTable - Table containing list of workflows to start, created by calling createStartWorkflowTable().

**Returns:** A table containing the definition name and process instance ids that were created, or NULL on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error.

**AvsFunction:** TPM_StartWorkflowsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartWorkflowTable(start_tbl, "Current Time", var_tbl.copyTable(), 1); Tpm.addToStartWorkflowTable(start_tbl, "Assign", var_tbl.copyTable(), 1); workflow_tbl = Tpm.startWorkflows(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }

### `addErrorEntry`

```java
public static int addErrorEntry(long workflowId, long tokenId, java.lang.String message) throws com.olf.openjvs.OException
```

It inserts a line into the workflow instance error table variable "ErrorTable" This step also sets the LastError variable to the current process step. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- workflowId - Id of the workflow where the error will be logged.
- tokenId - Id of the token within the workflow where the error will be logged, or 0 if unknown or not applicable.
- message - Error message to be logged.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on fatal error

**AvsFunction:** TPM_AddErrorEntryForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; long workflowId; argt = context.getArgumentsTable(); workflowId = argt.getInt64("ProcessWorkflowId", 1); Tpm.addErrorEntry(workflowId, 0, "TPM Workflow has detected an error"); } }

### `getLatestPostStatus`

```java
public static java.lang.String getLatestPostStatus(long workflowId) throws com.olf.openjvs.OException
```

Returns the label for the latest post status for the specified instance id. The TPM service does not need to be running for this method to succeed. If a post status was not recorded for this instance, or the instance ID is not valid, or a label has not been defined for the status value, an exception is thrown. ASSOCIATED_GUI_PROCESS: TPM Assignment Screen MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- workflowId - Id of workflow

**Returns:** The label for the post status. If there is an error an exception is thrown.

**Throws**
- com.olf.openjvs.OException - Throws OException on fatal error

**AvsFunction:** TPM_GetLatestPostStatusForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String status; long workflowId; int retval; try { workflowId = Tpm.getWorkflowId(); String status = Tpm.getLatestPostStatus(workflowId); OConsole.oprint("Workflow ID: " + workflowId + " Post Status: " + status + "\n"); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }

### `setPostStatus`

```java
public static int setPostStatus(long workflowId, java.lang.String post_status) throws com.olf.openjvs.OException
```

Adds an entry, status, to the TPM Posted Status table for the specified instance id. PREREQUISITES: TPM Service must be running ASSOCIATED_GUI_PROCESS: TPM Assignment Screen MINIMUM_SYSTEM_VERSION: V19 SECURITY: Requires 54009

**Parameters**
- workflowId - Id of workflow
- post_status - String to be added to Post Status information for this workflow.

**Returns:** OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE if there is an error.

**Throws**
- com.olf.openjvs.OException - Throws OException on fatal error

**AvsFunction:** TPM_SetPostStatusForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String status; long workflowId; int retval; try { workflowId = Tpm.getWorkflowId(); status = "Process Started"; retval = Tpm.postStatus(workflowId, status); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }

### `linkObjectToWorkflow`

```java
public static int linkObjectToWorkflow(long workflowId, int itemNumber, int opServiceType) throws com.olf.openjvs.OException
```

The method will tie the Object to the given ProcessInstance. Default is current ProcessInstance. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- workflowId - Id of workflow the object will be linked to.
- itemNumber - Item number (e.g., Tran Num, Party Id, etc.) of the object to be linked.
- opServiceType - Operation service type that generated the object to be linked (e.g., Trading, Party, etc.)

**Returns:** Success = OLF_RETURN_SUCCEED(1) Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - The method will throw an OException on failure.

**AvsFunction:** TPM_LinkObjectToWorkflowForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId; int item_num; int OpsServiceType;; try { workflowId = Tpm.startInstance("Validate"); item_num = Ref.getUserId(); OpsServiceType = OpsServiceTypes.OPS_SERVICE_TYPE_PERSONNEL; Tpm.linkObjectToInstance(workflowId, item_num, OpsServiceType); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }

### `linkObjectToWorkflow`

```java
public static int linkObjectToWorkflow(long workflowId, long itemNumber, int opServiceType) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `forwardNotifications`

```java
public static int forwardNotifications(com.olf.openjvs.Table notificationTable) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `forwardNotifications`

```java
public static int forwardNotifications(com.olf.openjvs.Table notificationTable, java.lang.String userName) throws com.olf.openjvs.OException
```

Forwards a TPM notification to another user. ASSOCIATED_GUI_PROCESS: TPM Assignment Desktop MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- notificationTable - Table of notifications to be forwarded. The table is in the same format as returned by Tpm.getNotifications().
- userName - User who will receive the forwarded notifications. Defaults to the current user.

**Returns:** Returns OLF_RETURN_SUCCEED on success.

**Throws**
- com.olf.openjvs.OException - Throws OException on failure.

**AvsFunction:** TPM_ForwardNotificationsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.forwardNotifications(notifications, "administrator"); notifications.destroy(); } }

### `clearNotifications`

```java
public static int clearNotifications(com.olf.openjvs.Table notificationTable) throws com.olf.openjvs.OException
```

Method will clear (complete) specified TPM notifications for the current user. ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- notificationTable - The table containing the TPM notifications to be cleared, The table should be in the same format as the table returned by Tpm.getNotifications().

**Returns:** Returns OLF_RETURN_SUCCEED on success.

**Throws**
- com.olf.openjvs.OException - Throws OException on failure.

**AvsFunction:** TPM_ClearNotificationsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.clearNotifications(notifications); notifications.destroy(); } }

### `setServiceForDefinition`

```java
public static int setServiceForDefinition(java.lang.String definitionName, java.lang.String serviceName) throws com.olf.openjvs.OException
```

This method set TPM service for the given TPM definition. definitionName: Name of the TPM definition that requires its TPM Service to be changed serviceName: Name of the TPM service which needs to be set. ASSOCIATED_GUI_PROCESS: It will set a specified TPM service on category TPM Admin Desktop -> Definitions Tab -> Set Service All in Category MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- definitionName - Name of the TPM definition that requires its TPM Service to be changed
- serviceName - Name of the TPM service which needs to be set.

**Returns:** Success = 1 Failure = OLF_RETURN_APP_FAILURE (-12)

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_SetServiceForDefinitionForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; String serviceName; definitionName = "Test"; serviceName = "TpmService"; Tpm.setServiceForDefinition(definitionName,serviceName); } }

### `forwardNotifications`

```java
public static int forwardNotifications(com.olf.openjvs.Table notificationTable, int userId) throws com.olf.openjvs.OException
```

Forwards a TPM notification to another user. ASSOCIATED_GUI_PROCESS: TPM Assignment Desktop MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- notificationTable - Table where notifications will be returned.
- userId - Retrieve notifications for this user id.

**Returns:** Returns OLF_RETURN_SUCCEED on success.

**Throws**
- com.olf.openjvs.OException - Throws OException on failure.

**AvsFunction:** TPM_ForwardNotificationsByIdForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.forwardNotifications(notifications, Ref.getUserId()); notifications.destroy(); } }

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(int userId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(int userId, int includeVariables) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(int userId, int includeVariables, int includeComments) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(int userId, int includeVariables, int includeComments, int includeServices) throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- userId - Return tasks assigned to this user id, defaults to the current user.
- includeVariables - Flag to retrieve task variables, defaults to 0 (false).
- includeComments - Flag to retrieve task comments, defaults to 0 (false).
- includeServices - Flag to retrieve task service information, defaults to 0 (false).

**Returns:** Returns a table with the task list on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetTasksByIdForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getTasks(Ref.getUserId(), 1, 1, 0); tasks.viewTable(); tasks.destroy(); } }

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(java.lang.String userName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(java.lang.String userName, int includeVariables) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(java.lang.String userName, int includeVariables, int includeComments) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTasks`

```java
public static com.olf.openjvs.Table getTasks(java.lang.String userName, int includeVariables, int includeComments, int includeServices) throws com.olf.openjvs.OException
```

Retrieve the pending task list for the specified user. If null, the currently logged in user name is used. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- userName - Return tasks for the specified user, defaults to current user.
- includeVariables - Flag to retrieve task variables, defaults to 0 (false)
- includeComments - Flag to retrieve task comments, defaults to 0 (false)
- includeServices - Flag to retrieve task service information, defaults to 0 (false)

**Returns:** Returns a table with tasks on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetTasksForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getTasks(Ref.getUserName(), 1, 1, 0); tasks.viewTable(); tasks.destroy(); } }

### `getAllTasks`

```java
public static com.olf.openjvs.Table getAllTasks() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getAllTasks`

```java
public static com.olf.openjvs.Table getAllTasks(int includeVariables) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getAllTasks`

```java
public static com.olf.openjvs.Table getAllTasks(int includeVariables, int includeComments) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getAllTasks`

```java
public static com.olf.openjvs.Table getAllTasks(int includeVariables, int includeComments, int includeServices) throws com.olf.openjvs.OException
```

Retrieve the pending task list for all users. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54009 (BPM_VIEW_ALL_TASKS)

**Parameters**
- includeVariables - Flag to retrieve task variables, defaults to 0 (false)
- includeComments - Flag to retrieve task comments, defaults to 0 (false)
- includeServices - Flag to retrieve task service information, defaults to 0 (false)

**Returns:** Returns table with task list on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetAllTasksForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getAllTasks(1, 1, 0); tasks.viewTable(); tasks.destroy(); } }

### `getTaskDetails`

```java
public static com.olf.openjvs.Table getTaskDetails(long taskId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTaskDetails`

```java
public static com.olf.openjvs.Table getTaskDetails(long taskId, int includeVariables) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getTaskDetails`

```java
public static com.olf.openjvs.Table getTaskDetails(long taskId, int includeVariables, int includeComments) throws com.olf.openjvs.OException
```

Returns detail information about the specified TPM task. Optionally retrieves task variables and task comments. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- taskId - Id number of task to be returned.
- includeVariables - Flag to retrieve task variables, defaults to 0 (false).
- includeComments - Flag to retrieve task comments, defaults to 0 (false).

**Returns:** Returns a table with task details on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetTaskDetailsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, taskDetails; long taskId = 0; tasks = Tpm.getTasks(); if (tasks.getNumRows() > 0) { taskId = tasks.getInt64("taskId", 1); taskDetails = Tpm.getTaskDetails(taskId, 1, 1); taskDetails.viewTable(); taskDetails.destroy(); } tasks.destroy(); } }

### `getNotifications`

```java
public static com.olf.openjvs.Table getNotifications() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getNotifications`

```java
public static com.olf.openjvs.Table getNotifications(java.lang.String userName) throws com.olf.openjvs.OException
```

Retrieve the pending notification list for the specified user. If null, the currently logged in user name is used. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- userName - Return notifications for the specified user, defaults to the current user.

**Returns:** Returns table with notifications on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetNotificationsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Tpm.getNotifications(Ref.getUserId()); notifications.viewTable(); notifications.destroy(); } }

### `getNotifications`

```java
public static com.olf.openjvs.Table getNotifications(int userId) throws com.olf.openjvs.OException
```

Retrieve the pending notification list for the specified user. If null, the currently logged in user id is used. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- userId - Return notifications for the specified user id, defaults to the current user.

**Returns:** Returns a table with the notifications on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetNotificationsByIdForScript

### `getNotificationDetails`

```java
public static com.olf.openjvs.Table getNotificationDetails(long notificationId) throws com.olf.openjvs.OException
```

Returns detail information about the specified TPM notification. PREREQUISITES: A TPM service must be running ASSOCIATED_GUI_PROCESS: TPM Task Assignment Desktop MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires security privilege 54004 (BPM_VIEW_RUNNING)

**Parameters**
- notificationId - Return details for the specified notificaton id.

**Returns:** Returns a table with notification details on success, throws exception on failure.

**Throws**
- com.olf.openjvs.OException - Throws OException on error

**AvsFunction:** TPM_GetNotificationDetailsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications, notificationDetails; long notificationId = 0; notifications = Tpm.getNotifications(); if (notifications.getNumRows() > 0) { notificationId = notifications.getInt64("notificationId", 1); notificationDetails = Tpm.getTaskDetails(notificationId); notificationDetails.viewTable(); notificationDetails.destroy(); } notifications.destroy(); } }

### `getQueueLengths`

```java
public static com.olf.openjvs.Table getQueueLengths() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getQueueLengths`

```java
public static com.olf.openjvs.Table getQueueLengths(int serviceId) throws com.olf.openjvs.OException
```

Retrieves the number of queued pending commands for each active TPM service. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- serviceId - If greater than zero, return the queue lengths for the specified TPM service id. If zero retrieve queue lengths for all TPM services.

**Returns:** Returns a table listing the length of each command queue on every service, one service per line. Throws OException on error.

**Throws**
- com.olf.openjvs.OException - Throws an OException if the command queue lengths cannot be retrieved.

**AvsFunction:** TPM_GetQueueLengthsForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table queueLengths; int serviceId; serviceId = ServicesBase.serviceGetServiceId("My TPM Service"); queueLengths = Tpm.getQueueLengths(serviceId); queueLengths.viewTable(); queueLengths.destroy(); } }

### `retrieveSysAuditLog`

```java
public static com.olf.openjvs.Table retrieveSysAuditLog(com.olf.openjvs.Table activity_types, com.olf.openjvs.Table instance_ids) throws com.olf.openjvs.OException
```

Retrieves Audit Logs filtered by TPM activity_types(list of subgroup_id, action_id) and instance_ids.If Table of activity_type is empty, logs will be retrieved filtered by instance_ids provided. If instance_id table is empty, logs will be retrieved filtered by activity_type(subgroup_id,action_id). If both tables are empty,all TPM logs will be retrieved. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- activity_types - List of TPM sub_group_id, action_id for which logs need to be retrieved. Should contain 2 columns "sub_group_id" and "action_id" of type integer.
- instance_ids - List of TPM instance ids for which logs need to be retrieved. Column Name should be "instance_id" and of type 64 bit integer.

**Returns:** returns a TablePtr containing all logs filtered by parameters passed on success. Returns NULL on FAILURE

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_RetrieveSysAuditActivityForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TPM_RetrieveSysAudit implements IScript { public void execute(IContainerContext context) throws OException { Table results = null, activity_types, instance_ids = null; int row = 0, sub_group_id = 32, action_id = 27; long inst_id = 22337; try { activity_types = Tpm.createSysAuditActivityTable(); instance_ids = Tpm.createSysAuditWorkflowTable(); Tpm.addSysAuditActivityTypes(activity_types, sub_group_id, action_id); Tpm.addSysAuditWorkflowIds(instance_ids, inst_id); results = Tpm.retrieveSysAuditLog(activity_types, instance_ids ); if(results!= null) results.viewTable(); activity_types.destroy(); instance_ids.destroy(); } catch(OException oe) { } } }

### `createSysAuditActivityTable`

```java
public static com.olf.openjvs.Table createSysAuditActivityTable() throws com.olf.openjvs.OException
```

Creates Activity Types Table for SysAudit for TPM. It will consist of 2 integer columns sub_group_id and action_id MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns TablePtr on Success and NULL on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_CreateSysAuditActTblForScript

**Example:** public class TPM_CreateSysAuditActTbl implements IScript { public void execute(IContainerContext context) throws OException { Table activity_types; try { activity_types = Tpm.createSysAuditActivityTable(); if(activity_types) activity_types.viewTable(); } catch(OException oe) { } } }

### `createSysAuditWorkflowTable`

```java
public static com.olf.openjvs.Table createSysAuditWorkflowTable() throws com.olf.openjvs.OException
```

Creates SysAudit Table of Instance IDs with an OLF Integer 64 column "instance_id". MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns NULL on failure and a valid TablePtr on Success

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_createSysAuditInstTblForScript

**Example:** public class TPM_RetrieveSysAudit implements IScript { public void execute(IContainerContext context) throws OException { TablePtr instance_ids = null; try { instance_ids = Tpm.createSysAuditWorkflowTable(); if(instance_ids != null) instance_ids.viewTable(); } catch(OException oe) { } } }

### `addSysAuditActivityTypes`

```java
public static int addSysAuditActivityTypes(com.olf.openjvs.Table activity_types, int sub_group_id, int action_id) throws com.olf.openjvs.OException
```

Adds an entry to SysAudit Activity types table. Expects a valid TablePtr , an integer SysAudit sub_group_id and integer SysAudit action_id MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- activity_types - Expects a valid TablePtr. Use Tpm.createSysAuditActTbl() to create activity_types table.
- sub_group_id - Integer sub_group_id - a Valid sub_group_id under the TPM group.
- action_id - Integer Action Id - SysAudit Action Id under the TPM group.

**Returns:** Returns OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_AddSysAuditActTypesForScript

**Example:** public class TPM_addSysAuditActTypes implements IScript { public void execute (IContainerContext context) throws OException { TablePtr activity_types = null; int sub_group_id = 32, action_id = 27; try{ activity_types = Tpm.createSysAuditActivityTable(); Tpm.addSysAuditActivityTypes(activity_types, sub_group_id, action_id); activity_types.viewTable(); } catch(OException oe) { } } }

### `addSysAuditWorkflowId`

```java
public static int addSysAuditWorkflowId(com.olf.openjvs.Table instance_tbl, long inst_id) throws com.olf.openjvs.OException
```

Adds Instance Id to Instance Table, which is a valid TablePtr. Use Tpm.sysAuditCreateInstTbl() to create a instance table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- instance_tbl - Instance TablePtr which is created using Tpm.createSysAuditActTbl
- inst_id - 64 bit instance Id which corresponds to TPM Instance/Workflow ID.

**Returns:** Returns OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on faliure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_AddSysAuditInstId

**Example:** public class TPM_AddSysAuditInstId implements IScript { public void execute(IContainerContext context) throws OException { TablePtr instance_ids = null; long inst_id = 23654; try{ instance_ids = Tpm.createSysAuditWorkflowTable(); Tpm.addSysAuditWorkflowId(instance_ids, inst_id); } catch(OException oe) { } } }

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal, int opServicesRunId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal, int opServicesRunId, int itemNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal, int opServicesRunId, int itemNum, int itemLink) throws com.olf.openjvs.OException
```

Adds an entry to the table used for input to the Tpm.startInstances() function. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- startWorkflowTable - Table of workflows to be started.
- definitionName - TPM definition which is added to start table.
- variableTable - (Optional) Table of TPM variables to be initialized when the workflow starts running.
- signal - (Optional) Flag indicates if the workflow is to automatically start running or if the workflow will wait to be signalled. The default is 1 to start running immediately.
- opServicesRunId - (Optional) The operation services run id assigned to this workflow. This is normally not known a priori, and this parameter should not normally be specified.
- itemNum - (Optional) The item number (unique identifier) for this workflow. This is normally not known a priori, and this parameter should generally not be specified.
- itemLink - (Optional) The item link for this workflow. This is associated with the item number for the workflow. This is normally not known a priori, and this parameter should generally not be specified.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_AddToStartWorkflowTableForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartWorkflowTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartWorkflowTable(start_tbl, "Assign", var_tbl, 1); workflow_tbl = Tpm.startWorkflows(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal, int opServicesRunId, long itemNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addToStartWorkflowTable`

```java
public static void addToStartWorkflowTable(com.olf.openjvs.Table startWorkflowTable, java.lang.String definitionName, com.olf.openjvs.Table variableTable, int signal, int opServicesRunId, long itemNum, int itemLink) throws com.olf.openjvs.OException
```

Adds an entry to the table used for input to the Tpm.startInstances() function. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- startWorkflowTable - Table of workflows to be started.
- definitionName - TPM definition which is added to start table.
- variableTable - (Optional) Table of TPM variables to be initialized when the workflow starts running.
- signal - (Optional) Flag indicates if the workflow is to automatically start running or if the workflow will wait to be signalled. The default is 1 to start running immediately.
- opServicesRunId - (Optional) The operation services run id assigned to this workflow. This is normally not known a priori, and this parameter should not normally be specified.
- itemNum - (Optional) The item number (unique identifier) for this workflow. This is normally not known a priori, and this parameter should generally not be specified.
- itemLink - (Optional) The item link for this workflow. This is associated with the item number for the workflow. This is normally not known a priori, and this parameter should generally not be specified.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** TPM_AddToStartWorkflowTableI64ForScript

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartWorkflowTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartWorkflowTable(start_tbl, "Assign", var_tbl, 1); workflow_tbl = Tpm.startWorkflows(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }

### `startTriggeredWorkflow`

```java
public static long startTriggeredWorkflow(java.lang.String definitionName, int opServiceDefnId, int opServiceTypeId, int opServiceRunId, long itemNum, long itemLink, com.olf.openjvs.Table varTable) throws com.olf.openjvs.OException
```

This method should only be used by Openlink Professional Services. Start specified TPM Definition. Workflow will execute regardless of the trigger type. Specified parameters will be set into the bpm running and history tables. If a row already exists in bpm_history with the same combination of workflow definition id, op service run id, op service definition id, and item num, it will be updated with the new status and start time, rather than a new row created. MINIMUM_SYSTEM_VERSION: V22 SECURITY: 54029

**Parameters**
- definitionName - Workflow Definition Name
- opServiceDefnId - Op Service Definition Id
- opServiceTypeId - Op Service Type Id
- opServiceRunId - Op Service Run Id
- itemNum - Item number
- itemLink - Item Link
- varTable - Table of variables to inject on start

**Returns:** On success: workflow instance id. On Failure: throws OException.

**Throws**
- com.olf.openjvs.OException - OException if workflow fails to start.

**AvsFunction:** TPM_StartTriggeredWorkflowForScript

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestMigrationWf implements IScript { public void execute(IContainerContext context) throws OException { String name = "testTriggeredWorkflowRestart"; Table vars = Tpm.createVariableTable(); Table results = Table.tableNew(""); // camunda cleans up JBPM running rows, so get it from history DBaseTable.loadFromDbWithSQL(results, "op_services_run_id, op_service_defn_id, item_num, item_link, op_service_type, start_time", "bpm_history", "op_services_run_id = 94720"); int rows = results.getNumRows(); if(rows > 0) { int op_service_run_id = results.getInt("op_services_run_id", 1); int op_service_defn_id = results.getInt("op_service_defn_id", 1); long item_num = results.getInt64("item_num", 1); long item_link = results.getInt64("item_link", 1); int op_service_type= results.getInt("op_service_type", 1); OConsole.print("Found wf \n"); Tpm.addIntToVariableTable(vars, "DealNum", 100); Tpm.addIntToVariableTable(vars, "TranNum", 200); int ac = Tpm.getActivationStatus(name); if(ac != 1 && ac != 2) { Tpm.activateDefinition(name); } Tpm.startTriggeredWorkflow(name, op_service_defn_id, op_service_type, op_service_run_id, item_num, item_link, vars); } else { OConsole.print("Didnt Find wf \n"); return; } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance(); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate"); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate", 0); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tasks; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); proc_id = Tpm.startInstance("Validate", 0, 0); tasks = Tpm.getTaskList(); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); Tpm.presetVariable("Initials", "ABC", "String"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); Tpm.presetVariable("Initials", "ABC", "String", ""); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; String proc_id; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Tpm.createVariableTable(); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); vars.setString(3, 1, "Double"); vars.setString(4, 1, ""); proc_id = Tpm.startInstance("Validate", vars); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", 123456789012); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addUserListToVariableTable(t, "TestPickList", "trader1", "people"); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectUserListToVariableTable(t, "TestMulti", "trader1,trader2", "people"); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, sample_argt; String pid; ODateTime dt; sample_argt = Table.tableNew(); sample_argt.addCol("TestString", COL_TYPE_ENUM.COL_STRING); sample_argt.setString("TestString", sample_argt.addRow(), "New Argument Table to variable table"); argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.addArgTableToVariableTable(t, "TestArgTable", sample_argt); Tpm.setVariables(pid, t); t.destroy(); sample_argt.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Tpm.createVariableTable(); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); vars.setString(3, 1, "Double"); vars.setString(4, 1, ""); Tpm.presetVariables(vars); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, vars; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); vars = Table.tableNew("var"); vars.addRow(); vars.setString(1, 1, "pi"); vars.setString(2, 1, "3.14159"); Tpm.presetArgTable("", vars); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran; Table argt; int cpty; argt = context.getArgumentsTable(); tran = argt.getTran("tran", 1); cpty = tran.getExternalBunit(); if (cpty == 20001){ Tpm.setPostProcessTpmDefinition("Special Counterparty"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addStringToVariableTable(t, "TestString", "Hello, World"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); Tpm.addMultiSelectCustomListToVariableTable(t, "TestCustom", "Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path; try { path = TPM_GetDocumentDirectoryForWebService("http://webHost:8080/TpmService"); if (path != null) { OConsole.oprint("Documents are stored in directory " + path + "\n"); } } catch (OException oerr) { OConsole.oprint("Exception caught:" + oerr.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vtbl; vtbl = Table.tableNew(); Tpm.getVariablesForDefinition("SendEmailStep", vtbl); vtbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table stbl = Table.tableNew(); Tpm.getStepsForDefinition("SendEmailStep", stbl); stbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; definitionName = "Test"; Tpm.activateDefinition(definitionName); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; int status; definitionName = "Test"; status = Tpm.getAuthorizationStatus(definitionName); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; int status; definitionName = "Test"; status = Tpm.getActivationStatus(definitionName); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName = "Test"; int status = 1; Tpm.setAuthorizationStatus(definitionName, status); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int service_id = 312; String defId = "tmpdef"; Tpm.deleteDefiniton(service_id, defId); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table params, queryTasks; params = Table.tableNew(); queryTasks = Table.tableNew(); //fill or retrieve parameter table queryTasks = Tpm.queryTasks(params); queryTasks.viewTable(); params.destroy(); queryTasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defn_name = "STD_EXPORT Trade Process Mgmt"; String file_name = "Test.xml"; String file_path = "c:\Temp"; String test_defn_single = "Test"; String test_defn_multiple = "Test+New"; int retval_single = Tpm.exportDefinition(defn_name, file_name, file_path, test_defn_single); int retval_multiple = Tpm.exportDefinition(defn_name, file_name, file_path, test_defn_multiple); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String defn_name = "STD_IMPORT Trade Process Mgmt"; String file_name = "Test.xml"; String file_path = "c:\Temp"; int ign_error = TRUE; int overwrite = FALSE; int retval = Tpm.importDefinition(defn_name, file_name, file_path, ign_error, overwrite); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt; String pid; ODateTime dt; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); pid = "364245"; Table t = Tpm.createVariableTable(); Tpm.addDirectoryFileToVariableTable(t, "TestFile", "/User/trader1/MyDocument"); Tpm.addIntToVariableTable(t, "TestInteger", 12345); Tpm.addXmlStringToVariableTable(t, "TestXml", "<messages><message>Hello, World</message></messages>"); Tpm.addDoubleToVariableTable(t, "TestDouble", 3.14159); Tpm.addBooleanToVariableTable(t, "TestBoolean", 1); Tpm.addPickListToVariableTable(t, "TestPickList", "trader1", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addMultiSelectPickListToVariableTable(t, "TestMulti", "trader1,trader2", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt()); Tpm.addCustomListToVariableTable(t, "TestCustom", "Moe", "Moe,Larry,Curly"); dt = ODateTime.dtNew(); dt.setDate(OCalendar.today()); dt.setTime(Util.timeGetServerTime()); Tpm.addJdToVariableTable(t, "TestJd", OCalendar.today()); Tpm.addDateToVariableTable(t, "TestDate", dt); Tpm.addSymbolicDateToVariableTable(t, "TestEndOfMonth", "2eom"); Tpm.addLongIntToVariableTable(t, "TestLongInt", "123456789012"); Tpm.setVariables(pid, t); t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String instance_id = "10234"; Table reports = Tpm.retrieveReports(instance_id); reports.viewTable(); reports.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TPM_SelectivePurge implements IScript { public void execute(IContainerContext context) throws OException { Table instance_tbl; int row, retval ; try { instance_tbl = Table.tableNew("Instance table"); instance_tbl.addCol("instance_id",COL_TYPE_ENUM.COL_INT64); row = instance_tbl.addRow(); instance_tbl.setInt64(1, row, 1306005); row = instance_tbl.addRow(); instance_tbl.setInt64(1, row, 1306077); retval = Tpm.purgeDatabase(instance_tbl, 1); instance_tbl.destroy(); } catch(OException e) { OConsole.oprint("OException: " +e); } } }
```

```java
package com.olf.example; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class tpmCleanup implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Tpm.purgeOrphanWorkflows(); } }
```

```java
package com.olf.example; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; public class tpmCleanup implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Tpm.purgeDisconnectedVariables(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String category = "0"; TablePtr running_tpm_defn = Tpm.retrieveWorkflows(category); running_tpm_defn.viewTable(); running_tpm_defn.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; vars = Tpm.createVariableTable(); Tpm.addDoubleToVariableTable(vars, "pi", 3.14159); proc_id = Tpm.startWorkflow("Validate", vars); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.getVariablesForDisplay(proc_id, ""); vars.viewTable(); vars.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table vars; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.getVariablesForDisplay(proc_id, "Modified"); vars.viewTable(); vars.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table table_variable; proc_id = Tpm.startWorkflow("Validate"); table_variable = Tpm.getArgTable(proc_id, "data_table"); table_variable.viewTable(); table_variable.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; proc_id = Tpm.startWorkflow("Validate"); Tpm.setVariable(proc_id, "TranNum", "12345"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table vars; long proc_id; proc_id = Tpm.startWorkflow("Validate"); vars = Tpm.createVariableTable(); Tpm.addIntToVariableTable(vars, "TranNum", 12345); Tpm.addPickListToVariableTable(vars, "Trader", "JSmith", SHM_USR_TABLES_ENUM.PERSONNEL_TABLE); Tpm.setVariables(proc_id, vars); }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; Table arg = Table.tableNew(); arg.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg.addRow(); arg.setInt(1, 1, 12345); proc_id = Tpm.startWorkflow("Validate"); Tpm.setArgTable(proc_id, "TranNums", arg); arg.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long proc_id; proc_id = Tpm.startWorkflow("Validate"); Tpm.signalWorkflow(proc_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, inst_tbl; start_tbl = Tpm.createStartInstanceTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartInstanceTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartInstanceTable(start_tbl, "Assign", var_tbl, 1); inst_tbl = Tpm.startWorkflows(start_tbl); inst_tbl.viewTable(); Tpm.signalInstances(inst_tbl); start_tbl.destroy(); var_tbl.destroy(); inst_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int rc; long workflowId = 32454; rc = Tpm.moveToStep(workflowId, "CheckValues"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.acceptTask(taskId, workflowId, 1, "Task has been accepted"); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id String user_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); user_id = Ref.getUserName(); Tpm.assignTask(task_id, workflow_id, user_id, "Task assigned"); vars.destroy(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; long workflow_id, task_id; String user_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getString("taskId", 1); Tpm.cancelTask(task_id, workflow_id, "Cancel active task"); Tpm.signalWorkflow(workflow_id); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; log workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); Tpm.commentTask(task_id, workflow_id, "Needs to be reviewed"); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.setTaskPriority(taskId, workflowId, "High", "Task has been escalated"); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.releaseTask(taskId, workflowId, "Task has been released"); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId, taskId; Table tasks; workflowId = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); taskId = Long.parseLong(tasks.getString("taskId", 1)); Tpm.getTaskComments(workflowId, taskId); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getString("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); Tpm.completeTask(task_id, workflow_id, vars, 1, 1, "Task completed"); vars.destroy(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, vars; long workflow_id, task_id; workflow_id = Tpm.startWorkflow("Validate"); tasks = Tpm.getTaskList("", 1); task_id = tasks.getInt64("taskId", 1); vars = Tpm.createVariableTable(); Tpm.addBooleanToVariableTable(vars, "Approved", 1); Tpm.completeApproval(task_id, workflow_id, vars, "Approved by Credit Dept."); vars.destroy(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table workflowStatus; workflowStatus = Tpm.getInstanceStatusAll(); workflowStatus.viewTable(); workflowStatus.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table workflows; String defnName = "VerifyParty"; workflows = Tpm.getInstancesByDefinition(defnName); workflows.viewTable(); workflows.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId; Table workflows; workflowId = Tpm.startWorkflow("Validate"); workflows = Tpm.getWorkflowStatus(workflowId); workflows.viewTable(); workflows.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long id = 24543L; // get log of steps executed Table logs0 = Tpm.getWorkflowLog(id, 0); logs0.viewTable(); logs0.destroy(); // get log of steps and transitions Table logs1 = Tpm.getWorkflowLog(id, 1); logs1.viewTable(); logs1.destroy(); // get log of steps, transitions, and variables Table logs3 = Tpm.getWorkflowLog(id, 3); logs3.viewTable(); logs3.destroy(); // get log of steps, transitions, variables, and other events Table logs5 = Tpm.getWorkflowLog(id, 5); logs5.viewTable(); logs5.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table logs; int today; today = OCalendar.today(); logs = Tpm.getWorkflowLogsByJd(today-3, today, "Verify Party Info", ""); logs.viewTable(); logs.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table logs; logs = Tpm.getWorkflowLogsByDate("-5D", "0D", "Verify Party Info", ""); logs.viewTable(); logs.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.amITpm() != 0){ OConsole.oprint(Tpm.getWorkflowId()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.amITpm() != 0){ OConsole.oprint(Tpm.getCurrentTokenId()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartInstanceTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartInstanceTable(start_tbl, "Assign", var_tbl, 1); workflow_tbl = Tpm.startInstances(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartWorkflowTable(start_tbl, "Current Time", var_tbl.copyTable(), 1); Tpm.addToStartWorkflowTable(start_tbl, "Assign", var_tbl.copyTable(), 1); workflow_tbl = Tpm.startWorkflows(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt; long workflowId; argt = context.getArgumentsTable(); workflowId = argt.getInt64("ProcessWorkflowId", 1); Tpm.addErrorEntry(workflowId, 0, "TPM Workflow has detected an error"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String status; long workflowId; int retval; try { workflowId = Tpm.getWorkflowId(); String status = Tpm.getLatestPostStatus(workflowId); OConsole.oprint("Workflow ID: " + workflowId + " Post Status: " + status + "\n"); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String status; long workflowId; int retval; try { workflowId = Tpm.getWorkflowId(); status = "Process Started"; retval = Tpm.postStatus(workflowId, status); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { long workflowId; int item_num; int OpsServiceType;; try { workflowId = Tpm.startInstance("Validate"); item_num = Ref.getUserId(); OpsServiceType = OpsServiceTypes.OPS_SERVICE_TYPE_PERSONNEL; Tpm.linkObjectToInstance(workflowId, item_num, OpsServiceType); } catch(OException oerr) { OConsole.oprint("Exception Occured: " + oerr.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.forwardNotifications(notifications, "administrator"); notifications.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.clearNotifications(notifications); notifications.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String definitionName; String serviceName; definitionName = "Test"; serviceName = "TpmService"; Tpm.setServiceForDefinition(definitionName,serviceName); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Table.tableNew(); Tpm.getNotifications(notifications); Tpm.forwardNotifications(notifications, Ref.getUserId()); notifications.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getTasks(Ref.getUserId(), 1, 1, 0); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getTasks(Ref.getUserName(), 1, 1, 0); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks; tasks = Tpm.getAllTasks(1, 1, 0); tasks.viewTable(); tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tasks, taskDetails; long taskId = 0; tasks = Tpm.getTasks(); if (tasks.getNumRows() > 0) { taskId = tasks.getInt64("taskId", 1); taskDetails = Tpm.getTaskDetails(taskId, 1, 1); taskDetails.viewTable(); taskDetails.destroy(); } tasks.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications; notifications = Tpm.getNotifications(Ref.getUserId()); notifications.viewTable(); notifications.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table notifications, notificationDetails; long notificationId = 0; notifications = Tpm.getNotifications(); if (notifications.getNumRows() > 0) { notificationId = notifications.getInt64("notificationId", 1); notificationDetails = Tpm.getTaskDetails(notificationId); notificationDetails.viewTable(); notificationDetails.destroy(); } notifications.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table queueLengths; int serviceId; serviceId = ServicesBase.serviceGetServiceId("My TPM Service"); queueLengths = Tpm.getQueueLengths(serviceId); queueLengths.viewTable(); queueLengths.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TPM_RetrieveSysAudit implements IScript { public void execute(IContainerContext context) throws OException { Table results = null, activity_types, instance_ids = null; int row = 0, sub_group_id = 32, action_id = 27; long inst_id = 22337; try { activity_types = Tpm.createSysAuditActivityTable(); instance_ids = Tpm.createSysAuditWorkflowTable(); Tpm.addSysAuditActivityTypes(activity_types, sub_group_id, action_id); Tpm.addSysAuditWorkflowIds(instance_ids, inst_id); results = Tpm.retrieveSysAuditLog(activity_types, instance_ids ); if(results!= null) results.viewTable(); activity_types.destroy(); instance_ids.destroy(); } catch(OException oe) { } } }
```

```java
public class TPM_CreateSysAuditActTbl implements IScript { public void execute(IContainerContext context) throws OException { Table activity_types; try { activity_types = Tpm.createSysAuditActivityTable(); if(activity_types) activity_types.viewTable(); } catch(OException oe) { } } }
```

```java
public class TPM_RetrieveSysAudit implements IScript { public void execute(IContainerContext context) throws OException { TablePtr instance_ids = null; try { instance_ids = Tpm.createSysAuditWorkflowTable(); if(instance_ids != null) instance_ids.viewTable(); } catch(OException oe) { } } }
```

```java
public class TPM_addSysAuditActTypes implements IScript { public void execute (IContainerContext context) throws OException { TablePtr activity_types = null; int sub_group_id = 32, action_id = 27; try{ activity_types = Tpm.createSysAuditActivityTable(); Tpm.addSysAuditActivityTypes(activity_types, sub_group_id, action_id); activity_types.viewTable(); } catch(OException oe) { } } }
```

```java
public class TPM_AddSysAuditInstId implements IScript { public void execute(IContainerContext context) throws OException { TablePtr instance_ids = null; long inst_id = 23654; try{ instance_ids = Tpm.createSysAuditWorkflowTable(); Tpm.addSysAuditWorkflowId(instance_ids, inst_id); } catch(OException oe) { } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table start_tbl, var_tbl, workflow_tbl; start_tbl = Tpm.createStartWorkflowTable(); var_tbl = Tpm.createVariableTable(); Tpm.addIntToVariableTable(var_tbl, "Big", 12345); Tpm.addIntToVariableTable(var_tbl, "Small", 12); Tpm.addToStartWorkflowTable(start_tbl, "Current Time", var_tbl, 1); Tpm.addToStartWorkflowTable(start_tbl, "Assign", var_tbl, 1); workflow_tbl = Tpm.startWorkflows(start_tbl); workflow_tbl.viewTable(); start_tbl.destroy(); var_tbl.destroy(); workflow_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestMigrationWf implements IScript { public void execute(IContainerContext context) throws OException { String name = "testTriggeredWorkflowRestart"; Table vars = Tpm.createVariableTable(); Table results = Table.tableNew(""); // camunda cleans up JBPM running rows, so get it from history DBaseTable.loadFromDbWithSQL(results, "op_services_run_id, op_service_defn_id, item_num, item_link, op_service_type, start_time", "bpm_history", "op_services_run_id = 94720"); int rows = results.getNumRows(); if(rows > 0) { int op_service_run_id = results.getInt("op_services_run_id", 1); int op_service_defn_id = results.getInt("op_service_defn_id", 1); long item_num = results.getInt64("item_num", 1); long item_link = results.getInt64("item_link", 1); int op_service_type= results.getInt("op_service_type", 1); OConsole.print("Found wf \n"); Tpm.addIntToVariableTable(vars, "DealNum", 100); Tpm.addIntToVariableTable(vars, "TranNum", 200); int ac = Tpm.getActivationStatus(name); if(ac != 1 && ac != 2) { Tpm.activateDefinition(name); } Tpm.startTriggeredWorkflow(name, op_service_defn_id, op_service_type, op_service_run_id, item_num, item_link, vars); } else { OConsole.print("Didnt Find wf \n"); return; } } }
```

## Provenance

Embedded pages: `Tpm.html`, `Tpm_1.html`
