# Script

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Script extends java.lang.Object`

This class provides functions to compile and execute an OpenLink Plugin script.

## Constructors

### `Script`

```java
public Script()
```

No description documented.

## Methods

### `CompileScript`

```java
public static int CompileScript(java.lang.String script_text_source, int script_type, java.lang.String err_msg, int max_err_len) throws OException
```

Given an AVS script name or id, this function compiles the AVS script. In V7.0 and above, the SCRIPT_Compile Toolkit function has been enhanced to accept optional parameters (script type, error message, and maximum error length). In addition the Toolkit function has changed libraries from olfapi to olfapi_reporting. This change will require toolkit user to recompile applications that use the SCRIPT_Compile function. No code changes are necessary. The change is part of a new API that allows Toolkit Applications the ability to save, compile, and run avs scripts.

**Parameters**
- script_text_source - specifies the source of the script text
- script_type - specifies the script type
- err_msg - specifies the error message
- max_err_len - specifies the maximum length of the error message

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Compile

**Example:** Toolkit function. No example available.

### `SaveScript`

```java
public static int SaveScript(java.lang.String script_text_source, java.lang.String script_name, java.lang.String olf_directory_path, int script_type) throws OException
```

Given AVS script text, this function saves the AVS script.

**Parameters**
- script_text_source - content of the script
- script_name - name of the script
- olf_directory_path - the path on the system where the script is located
- script_type - SCRIPT_TYPE_ENUM PARAM_SCRIPT = 0, MAIN_SCRIPT = 1, PAGE_VIEWER_SCRIPT = 2, OUTPUT_SCRIPT = 4, INCLUDE_SCRIPT = 5

**Returns:** 1 on success. 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Save

**Example:** Toolkit function. No example available.

### `SaveScript`

```java
public static int SaveScript(java.lang.String script_text_source, java.lang.String script_name, java.lang.String olf_directory_path) throws OException
```

Given AVS script text, this function saves the AVS script.

**Parameters**
- script_text_source - content of the script
- script_name - name of the script
- olf_directory_path - the path on the system where the script is located

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Save_without_ScriptType

**Example:** Toolkit function. No example available.

### `SaveScript`

```java
public static int SaveScript(java.lang.String script_text_source, java.lang.String script_name) throws OException
```

Given AVS script text, this function saves the AVS script.

**Parameters**
- script_text_source - content of the script
- script_name - name of the script

**Returns:** 1 on success. 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Save_without_DIR

**Example:** Toolkit function. No example available.

### `GetScriptId`

```java
@Deprecated public static int GetScriptId(java.lang.String script_name, java.lang.String olf_directory_path) throws OException
```

Deprecated.

**Parameters**
- script_name - the name of the script
- olf_directory_path - the path on the system where the script is located

**Returns:** Returns an integer script ID.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_GetScriptID

**Example:** Toolkit function. No example available.

### `GetScriptId`

```java
@Deprecated public static int GetScriptId(java.lang.String script_name) throws OException
```

Deprecated.

**Parameters**
- script_name - the name of the script

**Returns:** Returns an integer script ID.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_GetScriptID_without_DIR

**Example:** Toolkit function. No example available.

### `LoadScript`

```java
public static java.lang.String LoadScript(int script_id) throws OException
```

Given an AVS script id, this function returns the AVS script text.

**Parameters**
- script_id - the script ID of the Script to Load.

**Returns:** 1 on success 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Load

**Example:** Toolkit function. No example available.

### `RunScript`

```java
@Deprecated public static Table RunScript(int script_id, Table argt) throws OException
```

Deprecated.

**Parameters**
- script_id -
- argt - default value for argt (default = 0)

**Returns:** This function returns a return table handler.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Run

**Example:** Toolkit function. No example available.

### `RunScript`

```java
@Deprecated public static Table RunScript(int script_id) throws OException
```

Deprecated.

**Parameters**
- script_id -

**Returns:** This function returns a return table handler.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_Run_without_ArgTable

**Example:** Toolkit function. No example available.

### `StartLogging`

```java
public static int StartLogging(int report_id, java.lang.String report_name) throws OException
```

The function starts in-memory log of all errors and reports produced during the program execution until a corresponding TK_LoggingEnd is called. The function creates an entry in avs_script_execution_log table with a unique script_run_id and log_type_id = 1 that represents that a log entry has been made by a toolkit process. Improper use of this function may result in an undesirable avs_script_execution_log and avs_script_log_result tables' growth. The function can be called after the Attach method succeeded to start logging the process' execution data. PREREQUISITES: Application has to be attached to the Master session. log_reference_id should be a unique id that will let a user to query for log information later on without grabbing other processes' log records

**Parameters**
- report_id - an id that represents the currently running process and may be used to query for its logging information afterwards
- report_name - a reference name that is needed only for displaying purposes and is not stored anywhere

**Returns:** returns a positive unique number (script_run_id from avs_script_execution_log) or 0 if failed.

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_LoggingStart

**Example:** Toolkit function. No example available.

### `EndLogging`

```java
public static int EndLogging() throws OException
```

The function saves in-memory logging info initiated by TK_LoggingStart into the database. PREREQUISITES: The process has to be attached to the Master session. A corresponding TK_LoggingStart must be run prior to this function call.

**Returns:** 1 on success, 0 on failure

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_LoggingEnd

**Example:** Toolkit function. No example available.

## Source examples

```java
Toolkit function. No example available.
```

## Provenance

Embedded pages: `Script.html`, `Script_1.html`
