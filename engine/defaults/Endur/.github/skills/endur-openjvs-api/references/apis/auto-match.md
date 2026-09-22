# AutoMatch

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class AutoMatch extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for running match definitions created by OpenLink's AutoMatch

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static AutoMatch wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `disablePrompting`

```java
public int disablePrompting() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getAllParameters`

```java
public com.olf.openjvs.Table getAllParameters() throws com.olf.openjvs.OException
```

Returns a table with the parameters that are defined for the definition and their values. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Returns:** Returns a table with the parameters that are defined for the definition and their values.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrGetAllParametersScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetSetParameters implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table params = am.getAllParameters(); params.viewTable(); params.dispose(); String value = am.getParameter("AutoMatch.AutoMatch.XYZ"); value = value + "67890"; am.setParameter("AutoMatch.AutoMatch.XYZ", value); params = am.getAllParameters(); params.viewTable(); params.dispose(); am.dispose(); } }

### `getParameter`

```java
public java.lang.String getParameter(java.lang.String fullyQualifiedParameterName) throws com.olf.openjvs.OException
```

Returns the value of the parameter for the specified data source with the specified name. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- fullyQualifiedParameterName - The parameter's name fully qualified ({source type}.{data source}.{name}).

**Returns:** The specified parameter's value.

**Throws**
- com.olf.openjvs.OException - OException if the parameter specified does not exist.

**AvsFunction:** AmrApiGetParameterValueScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetSetParameters implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table params = am.getAllParameters(); params.viewTable(); params.dispose(); String value = am.getParameter("AutoMatch.AutoMatch.XYZ"); value = value + "67890"; am.setParameter("AutoMatch.AutoMatch.XYZ", value); params = am.getAllParameters(); params.viewTable(); params.dispose(); am.dispose(); } }

### `run`

```java
public int run() throws com.olf.openjvs.OException
```

This method runs the match definition. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiRunDefinitionByObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunMatch implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }

### `getProcessingRunId`

```java
public int getProcessingRunId() throws com.olf.openjvs.OException
```

This method returns the processing run ID. This should be called after processing has run. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V22

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiGetProcessRunIdForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunMatch implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); int amr_process_run_id = am.getProcessingRunId(); am.dispose(); } }

### `setParameter`

```java
public int setParameter(java.lang.String pFullyQualifiedParameterName, java.lang.String pParameterValue) throws com.olf.openjvs.OException
```

This method will set the value of the specified parameter. Parameters are specified as {source type}.{data source}.{name} ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pFullyQualifiedParameterName - {source type}.{data source}.{name}
- pParameterValue - The value to set.

**Returns:** OLF_RETURN_SUCCEED for success and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OException if the specified parameter does not exist.

**AvsFunction:** AmrApiSetParameterValue

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetSetParameters implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table params = am.getAllParameters(); params.viewTable(); params.dispose(); String value = am.getParameter("AutoMatch.AutoMatch.XYZ"); value = value + "67890"; am.setParameter("AutoMatch.AutoMatch.XYZ", value); params = am.getAllParameters(); params.viewTable(); params.dispose(); am.dispose(); } }

### `setProcessDate`

```java
public int setProcessDate(com.olf.openjvs.ODateTime ProcessDate) throws com.olf.openjvs.OException
```

This method sets the date that will be assigned to the processing run. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ProcessDate - The date to be used for the processing date.

**Returns:** OLF_RETURN_SUCCESS on success, OLF_RETURN_APP_FAILURE for a failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiSetProcessDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.dispose(); } }

### `setProcessReference`

```java
public int setProcessReference(java.lang.String ProcessReference) throws com.olf.openjvs.OException
```

This method set the string that will be used for the process reference during a processing run. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ProcessReference - The string to be used for the process reference

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiSetProcessReference

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }

### `getAllActions`

```java
public com.olf.openjvs.Table getAllActions() throws com.olf.openjvs.OException
```

THis method returns a table populated with all the actions defined in the definition. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Returns:** On sucess a populated table, for failure an empty table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiGetAllActionsScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetAllActions implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table actions = am.getAllActions(); actions.viewTable(); actions.dispose(); am.dispose(); } }

### `activateAction`

```java
public int activateAction(java.lang.String ActionName, boolean Activate) throws com.olf.openjvs.OException
```

This method will set the specified action(s) to active if Activate is true, and inactive if Activate is false. The ActionName parameter may contain a regular expression. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 2001072 to update a view. Security privilege 2001053 to edit view data Security privilege 2001054 to edit view balances Security privilege 2001058 to add rows Security privilege 2001059 to exclude rows Security privilege 2001070 to edit comments Security privilege 2001071 to edit executive comments

**Parameters**
- ActionName - The name of the action
- Activate - true/false

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OException if the action name is not a valid regular expression.

**AvsFunction:** AmrApiActivateAction

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivateAction implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); //get all the actions and display their initial active setting Table actions = am.getAllActions(); actions.viewTable(); int numActions = actions.getNumRows(); for(int row = 1; row <= numActions; row++) { String name = actions.getString("Name", row); am.activateAction(name, false); //deactivate the action } actions.dispose(); actions = am.getAllActions(); actions.viewTable(); actions.dispose(); //reactivate all the actions with a regular expression am.activateAction(".*", true); actions = am.getAllActions(); actions.viewTable(); actions.dispose(); am.dispose(); } }

### `getAllViews`

```java
public com.olf.openjvs.Table getAllViews() throws com.olf.openjvs.OException
```

This method will return a table with the names of all the views defined in the definition. The table has one column and its name is "Name". ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Returns:** On success a populated table, on failure an empty table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiGetAllViewsScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetAllViews implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table views = am.getAllViews(); views.viewTable(); views.dispose(); am.dispose(); } }

### `setLoggingLevel`

```java
public int setLoggingLevel(java.lang.String LoggingLevel) throws com.olf.openjvs.OException
```

This method will set the logging level that will be used during processing runs. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- LoggingLevel - "Disabled", "Low", "Medium", "High"

**Returns:** OLF_RETURN_SUCCEED for success and OLF_RETURN_APP_FAILURE for failures.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiSetLoggingLevel

**Example:** package com.custom; package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }

### `setPrimaryDataSource`

```java
public int setPrimaryDataSource(com.olf.openjvs.Table pPrimary, boolean TakeOwnership) throws com.olf.openjvs.OException
```

This method will set the primary data source that will be used during processing runs. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pPrimary - Table with the primary data.
- TakeOwnership - TRUE/FALSE if TRUE AutoMatch will destroy the table. If FALSE the caller will destroy the table.

**Returns:** OLF_RETURN_SUCCEED for success and OLF_RETURN_APP_FAILURE for failures.

**Throws**
- com.olf.openjvs.OException - OException if the table pointer is not a valid table.

**AvsFunction:** AmrApiSetPrimaryDataSource

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `getPrimaryDataSource`

```java
public com.olf.openjvs.Table getPrimaryDataSource(boolean GiveUpOwnership) throws com.olf.openjvs.OException
```

This method will get the primary data source that is used during processing runs. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- GiveUpOwnership - TRUE/FALSE if TRUE caller will destroy the table and AutoMatch will no longer have a primary data source.

**Returns:** Table pointer which may be NULL

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiGetPrimaryDataSource

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `setComparisonDataSource`

```java
public int setComparisonDataSource(com.olf.openjvs.Table pComparison, boolean TakeOwnership) throws com.olf.openjvs.OException
```

This method will set the comparison data source that will be used during processing runs. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pComparison - table with the comparison data.
- TakeOwnership - TRUE/FALSE if TRUE AutoMatch will destroy the * table. If FALSE the caller will destroy the table.

**Returns:** OLF_RETURN_SUCCEED for success and OLF_RETURN_APP_FAILURE for failures.

**Throws**
- com.olf.openjvs.OException - OException if the comparison table is not a valid table.

**AvsFunction:** AmrApiSetComparisonDataSource

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `getComparisonDataSource`

```java
public com.olf.openjvs.Table getComparisonDataSource(boolean GiveUpOwnership) throws com.olf.openjvs.OException
```

This function will get the primary data source that is used during processing runs. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- GiveUpOwnership - TRUE/FALSE if TRUE caller will destroy the table and AutoMatch will no longer have a comparison data source.

**Returns:** A table pointer which may be NULL.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiGetComparisonDataSource

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `enableBringForward`

```java
public int enableBringForward(boolean Flag) throws com.olf.openjvs.OException
```

This method will enable/disable the bringing forward of data from a previous run. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- Flag - TRUE/FALSE- if TRUE bring forward will be performed. If FALSE bring forward will not be performed.

**Returns:** LF_RETURN_SUCCEED for success and OLF_RETURN_APP_FAILURE for failures.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AmrApiEnableBringForward

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `runAction`

```java
public int runAction(java.lang.String ActionName) throws com.olf.openjvs.OException
```

This method will run an action. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security Privilege 2001025 is required to manually run actions.

**Parameters**
- ActionName - The name of the action to be run.

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OEXception 1) If the definition does not have the specified action. 2) The action is not marked active. 3) The primary data table is not valid. 4) The comparison data table is not valid. 5) The view required for the action could not be created.

**AvsFunction:** AmrApiRunAction

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunAction implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.run(); am.runAction("Run Report"); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `createView`

```java
public com.olf.openjvs.Table createView(java.lang.String ViewName) throws com.olf.openjvs.OException
```

This method will create the view specified and return a table with the view data. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ViewName - The name of the view to create.

**Returns:** On success a view data table. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OException if a view can't be created.

**AvsFunction:** AmrApiCreateViewScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchCreateView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.run(); Table viewTbl = am.createView("Begining Balance"); viewTbl.viewTable(); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `loadView`

```java
public com.olf.openjvs.Table loadView(java.lang.String ViewName, com.olf.openjvs.ODateTime ProcessDate, java.lang.String ProcessReference) throws com.olf.openjvs.OException
```

This method will load the latest version of the named view from the database. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- ViewName - The name of the view to be loaded
- ProcessDate - The process date set when the view was created.
- ProcessReference - The process reference set when the view was created.

**Returns:** On success a view data table. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OException if the view could not be loaded.

**AvsFunction:** AmrApiLoadViewScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchLoadView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("6-Feb-2004"); String processReference = "1234"; Table viewTbl = am.loadView("Begining Balance", processDate, processReference); viewTbl.viewTable(); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `updateView`

```java
public int updateView(java.lang.String ViewName, com.olf.openjvs.ODateTime ProcessDate, java.lang.String ProcessReference, com.olf.openjvs.Table pViewTbl) throws com.olf.openjvs.OException
```

This method udates a view that has already been saved to the database. PREREQUISITES: A view that had been previously saved for the same definition, view name, process date and process reference. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: Security privilege 2001072 to upadate views.

**Parameters**
- ViewName - The name of the view that will be saved.
- ProcessDate - The processing date associated with the view.
- ProcessReference - The processing reference associated with the view.
- pViewTbl - The table containing the updated view data.

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OException if the view could not be updated.

**AvsFunction:** AmrApiUpdateView

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchUpdateView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("6-Feb-2004"); String processReference = "1234"; Table viewTbl = am.loadView("Begining Balance", processDate, processReference); viewTbl.setColValString("general_comments", "Processed"); viewTbl.viewTable(); am.updateView("Begining Balance", processDate, processReference, viewTbl); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `createNew`

```java
public static AutoMatch createNew(java.lang.String DefinitionName) throws com.olf.openjvs.OException
```

Creates an AutoMatch object for the specified definition ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: An AutoMatch license is required. Security Privilege 2001001 is required to access AutoMatch.

**Parameters**
- DefinitionName - The name of an AutoMatch definition.

**Returns:** On success an AutoMatch object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified definition does not exist; the user does not have execute permission for the definition; AutoMatch is not licensed.

**AvsFunction:** AmrApiCreateAutoMatchObjectByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchTest1 implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); am.dispose(); } }

### `createNew`

```java
public static AutoMatch createNew(int DefinitionId) throws com.olf.openjvs.OException
```

Creates an AutoMatch object for the specified definition ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: An AutoMatch license is required. Security Privilege 2001001 is required to access AutoMatch.

**Parameters**
- DefinitionId - The ID of an AutoMatch definition.

**Returns:** On success an AutoMatch object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception - if the specified definition does not exist; the user does not have execute permission for the definition; AutoMatch is not licensed.

**AvsFunction:** AmrApiCreateAutoMatchObjectById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchTest1 implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew(20031); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); am.dispose(); } }

### `destroy`

```java
public static void destroy( AutoMatch Amo_jvsgiveupownership)
```

Destroys a AutoMatch object ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- Amo_jvsgiveupownership -

**AvsFunction:** AmrApiDestroyAutoMatchObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchTest1 implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); am.dispose(); } }

### `run`

```java
public static int run(java.lang.String DefinitionName, com.olf.openjvs.ODateTime ProcessDate, java.lang.String ProcessReference) throws com.olf.openjvs.OException
```

Runs an AutoMatch definition without creating an object. MINIMUM_SYSTEM_VERSION: V12 SECURITY: An AutoMatch license is required. Security Privilege 2001001 is required to access AutoMatch. Security Privilege 2001020 is required to run match processing.

**Parameters**
- DefinitionName - The name of the definition.
- ProcessDate - The date to be used for the processing date.
- ProcessReference - The string to be used for the processing reference

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run. The user needs a license for Report Builder and execute permission for the report.

**AvsFunction:** AmrApiRunDefinitionByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunByName implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); AutoMatch.run("test 4", processDate, "May End of Month Run"); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `run`

```java
public static int run(int DefinitionId, com.olf.openjvs.ODateTime ProcessDate, java.lang.String ProcessReference) throws com.olf.openjvs.OException
```

Runs an AutoMatch definition without creating an object. MINIMUM_SYSTEM_VERSION: V12 SECURITY: An AutoMatch license is required. Security Privilege 2001001 is required to access AutoMatch. Security Privilege 2001020 is required to run match processing.

**Parameters**
- DefinitionId - The ID of the definition.
- ProcessDate - The date to be used for the processing date.
- ProcessReference - The string to be used for the processing reference

**Returns:** On success OLF_RETURN_SUCCEED. On failure OLF_RETURN_APP_FAILURE.

**Throws**
- com.olf.openjvs.OException - OException if the report failed to run. The user needs a license for Report Builder and execute permission for the report.

**AvsFunction:** AmrApiRunDefinitionById

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunById implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); AutoMatch.run(20031, processDate, "May End of Month Run"); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `getDefinitionListForUser`

```java
public static com.olf.openjvs.Table getDefinitionListForUser() throws com.olf.openjvs.OException
```

THis method returns a table with the ID, name and description of each definition the user has execute permission for. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V12 SECURITY: An AutoMatch license is required. Security Privilege 2001001 is required to access AutoMatch.

**Returns:** A table withe the columns "Id", "Name" and "Description".

**Throws**
- com.olf.openjvs.OException - OException if a database error occurs

**AvsFunction:** AmrApiDefinitionListForUserScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetDefinitionListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table definitions = AutoMatch.getDefinitionListForUser(); definitions.viewTable(); definitions.dispose(); } }

### `getPrimaryDataWithNetting`

```java
public static com.olf.openjvs.Table getPrimaryDataWithNetting(com.olf.openjvs.Table pViewTbl, int ViewRow) throws com.olf.openjvs.OException
```

This method is provided to help action plugin writers retrieve the details of a match from the view data privided in the argument table. For matches where there is a many to one or many to many relationship, each primary data set row from the match is returned in a table. If one or more rows in the match is the result of netting, the netting details rows are returned instead of the match row. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pViewTbl - A view data set from the argument table provided to an action plugin
- ViewRow - The row number in the view data set table

**Returns:** A table with the rows from the primary data set corresponding to the view row, or NULL if there is no primary data set data.

**Throws**
- com.olf.openjvs.OException - OException for any errors

**AvsFunction:** AmrGetPrimaryDataWithNettingScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); } catch(OException e) { OConsole.oprint(e.toString()); } OConsole.oprint(am.getActivityReference()); am.dispose(); } }

### `getComparisonDataWithNetting`

```java
public static com.olf.openjvs.Table getComparisonDataWithNetting(com.olf.openjvs.Table pViewTbl, int ViewRow) throws com.olf.openjvs.OException
```

This method is provided to help action plugin writers retrieve the details of a match from the view data privided in the argument table. For matches where there is a many to one or many to many relationship, each comparison data set row from the match is returned in a table. If one or more rows in the match is the result of netting, the netting details rows are returned instead of the match row. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- pViewTbl - A view data set from the argument table provided to an action plugin
- ViewRow - The row number in the view data set table

**Returns:** A table with the rows from the comparison data set corresponding to the view row, or NULL if there is no primary data set data.

**Throws**
- com.olf.openjvs.OException - OException for any errors

**AvsFunction:** AmrGetComparisonDataWithNettingScriptOnly

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); } catch(OException e) { OConsole.oprint(e.toString()); } OConsole.oprint(am.getActivityReference()); am.dispose(); } }

### `hideProcessingRun`

```java
public static int hideProcessingRun(int amr_process_run_id) throws com.olf.openjvs.OException
```

This method will set the status of the processing run to Hidden. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V22 SECURITY: Security Privilege 2001075 is required to change the run status.

**Parameters**
- amr_process_run_id - The ID of the processing run to be set Hidden.

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OEXception 1) If the run ID specified does not exist. 2) The status of the run specified is not Succeeded or Hidden. 3) The user does not have security privilege 2001075

**AvsFunction:** AmrHideProcessingRun

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchHideProcessingRun implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); AutoMatch.hideProcessingRun(amr_process_run_id); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `unhideProcessingRun`

```java
public static int unhideProcessingRun(int amr_process_run_id) throws com.olf.openjvs.OException
```

This method will set the status of the processing run to Succeeded. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V22 SECURITY: Security Privilege 2001075 is required to change the run status.

**Parameters**
- amr_process_run_id - The ID of the processing run to be set to Succeeded.

**Returns:** OLF_RETURN_SUCCEED for success, and OLF_RETURN_APP_FAILURE for failure.

**Throws**
- com.olf.openjvs.OException - OEXception 1) If the run ID specified does not exist. 2) The status of the run specified is not Succeeded or Hidden. 3) The user does not have security privilege 2001075

**AvsFunction:** AmrUnhideProcessingRun

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchUnhideProcessingRun implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); AutoMatch.unhideProcessingRun(amr_process_run_id); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `getProcessingRunData`

```java
public static com.olf.openjvs.Table getProcessingRunData(int amr_process_run_id, java.lang.String dataSetName) throws com.olf.openjvs.OException
```

This method retrieves the data set from the processing run. "Primary" is the primary data set's name. "Comparison" is the comparision data set's name. For the primary or comparison data to be saved so it can be retrieved with this method "Save Match Data Stes" must be selected in the definition's Standard Options. For an Output Data Set to be saved so it can be retrieved with this method "Save Output Data Stes" must be selected in the definition's Standard Options. It is the responsibility of the caller to dispose of the table of data returned. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V22 SECURITY: Security Privilege 2001021 is retrieve the run data.

**Parameters**
- amr_process_run_id - The ID of the processing run whose data should be retrieved.

**Returns:** Table with data for success, and NULL for failure.

**Throws**
- com.olf.openjvs.OException - OEXception 1) If the run ID specified does not exist. 2) The data set name does not exist. 3) The user does not have security privilege 2001021.

**AvsFunction:** AmrGetProcessingRunDataForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetProcessingRunData implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); TablePtr primaryData = AutoMatch.getProcessingRunData(amr_process_run_id, "Primary"); primaryData.viewTable(); primaryData.dispose(); TablePtr comparisonData = AutoMatch.getProcessingRunData(amr_process_run_id, "Comparison"); comparisonData.viewTable(); comparisonData.dispose(); TablePtr outputDataSet = AutoMatch.getProcessingRunData(amr_process_run_id, "MatchedDeals"); outputDataSet.viewTable(); outputDataSet.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

### `getDefinitionStrategyNameList`

```java
public static com.olf.openjvs.Table getDefinitionStrategyNameList(int amr_definition_id) throws com.olf.openjvs.OException
```

This function will return a table with the ID and name of each strategy in the specified match definition. The column names are "id" and "name". The table will be sorted by strategy ID. It is the responsibility of the caller to dispose of the table returned. This table can be used with table.setColFormatAsTable. ASSOCIATED_GUI_PROCESS: AutoMatch MINIMUM_SYSTEM_VERSION: V22 SECURITY: Security Privilege 2001010 is retrieve the strategy names.

**Parameters**
- amr_definition_id - The ID of the match definition whose strategy names should be retrieved.

**Returns:** Table with the ID and name of each strategy in the match definition.

**Throws**
- com.olf.openjvs.OException - OEXception 1) A database error occurs. 2) The user does not have security privilege 2001010.

**AvsFunction:** AmrGetDefinitionStrategyNameListForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetProcessingRunData implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_definition_id = argt.getInt("amr_definition_id", 1); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); TablePtr sidList = AutoMatch.getDefinitionStrategyNameList(amr_definition_id); TablePtr primaryData = AutoMatch.getProcessingRunData(amr_process_run_id, "Primary"); primaryData.setColFormatAsTable("_sid", sidList.copyTable()); primaryData.viewTable(); primaryData.dispose(); TablePtr comparisonData = AutoMatch.getProcessingRunData(amr_process_run_id, "Comparison"); comparisonData.setColFormatAsTable("_sid", sidList.copyTable()); comparisonData.viewTable(); comparisonData.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetSetParameters implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table params = am.getAllParameters(); params.viewTable(); params.dispose(); String value = am.getParameter("AutoMatch.AutoMatch.XYZ"); value = value + "67890"; am.setParameter("AutoMatch.AutoMatch.XYZ", value); params = am.getAllParameters(); params.viewTable(); params.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunMatch implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunMatch implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); int amr_process_run_id = am.getProcessingRunId(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetAllActions implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table actions = am.getAllActions(); actions.viewTable(); actions.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivateAction implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); //get all the actions and display their initial active setting Table actions = am.getAllActions(); actions.viewTable(); int numActions = actions.getNumRows(); for(int row = 1; row <= numActions; row++) { String name = actions.getString("Name", row); am.activateAction(name, false); //deactivate the action } actions.dispose(); actions = am.getAllActions(); actions.viewTable(); actions.dispose(); //reactivate all the actions with a regular expression am.activateAction(".*", true); actions = am.getAllActions(); actions.viewTable(); actions.dispose(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetAllViews implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); Table views = am.getAllViews(); views.viewTable(); views.dispose(); am.dispose(); } }
```

```java
package com.custom; package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDateRefLogging implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); am.setProcessDate(processDate); am.setProcessReference("May End of Month Run"); am.setLoggingLevel("High"); am.run(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchSetDataSource implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.activateAction(".*", false); //deactivate all actions am.run(); Table primary = am.getPrimaryDataSource(true); Table comparison = am.getComparisonDataSource(true); am.dispose(); am = AutoMatch.createNew("test 5"); am.enableBringForward(false); am.setPrimaryDataSource(primary, true); am.setComparisonDataSource(comparison, true); am.run(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunAction implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.run(); am.runAction("Run Report"); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchCreateView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); am.run(); Table viewTbl = am.createView("Begining Balance"); viewTbl.viewTable(); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchLoadView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("6-Feb-2004"); String processReference = "1234"; Table viewTbl = am.loadView("Begining Balance", processDate, processReference); viewTbl.viewTable(); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchUpdateView implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("test 4"); ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("6-Feb-2004"); String processReference = "1234"; Table viewTbl = am.loadView("Begining Balance", processDate, processReference); viewTbl.setColValString("general_comments", "Processed"); viewTbl.viewTable(); am.updateView("Begining Balance", processDate, processReference, viewTbl); viewTbl.dispose(); am.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchTest1 implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchTest1 implements IScript { public void execute(IContainerContext context) throws OException { AutoMatch am = AutoMatch.createNew(20031); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunByName implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); AutoMatch.run("test 4", processDate, "May End of Month Run"); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchRunById implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime processDate = ODateTime.dtNew(); processDate = ODateTime.strToDateTime("31-May-2013"); AutoMatch.run(20031, processDate, "May End of Month Run"); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetDefinitionListForUser implements IScript { public void execute(IContainerContext context) throws OException { Table definitions = AutoMatch.getDefinitionListForUser(); definitions.viewTable(); definitions.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchActivityCreate implements IScript { public void execute(IContainerContext context) throws OException { try { AutoMatch am = AutoMatch.createNew("Portfolio Test"); Table paramsTbl = am.getAllParameters(); paramsTbl.viewTable(); //see all the parameters in the report paramsTbl.destroy(); } catch(OException e) { OConsole.oprint(e.toString()); } OConsole.oprint(am.getActivityReference()); am.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchHideProcessingRun implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); AutoMatch.hideProcessingRun(amr_process_run_id); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchUnhideProcessingRun implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); AutoMatch.unhideProcessingRun(amr_process_run_id); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetProcessingRunData implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); TablePtr primaryData = AutoMatch.getProcessingRunData(amr_process_run_id, "Primary"); primaryData.viewTable(); primaryData.dispose(); TablePtr comparisonData = AutoMatch.getProcessingRunData(amr_process_run_id, "Comparison"); comparisonData.viewTable(); comparisonData.dispose(); TablePtr outputDataSet = AutoMatch.getProcessingRunData(amr_process_run_id, "MatchedDeals"); outputDataSet.viewTable(); outputDataSet.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AutoMatchGetProcessingRunData implements IScript { public void execute(IContainerContext context) throws OException { try { TablePtr argt = context.getArgumentsTable(); int amr_definition_id = argt.getInt("amr_definition_id", 1); int amr_process_run_id = argt.getInt("amr_process_run_id", 1); TablePtr sidList = AutoMatch.getDefinitionStrategyNameList(amr_definition_id); TablePtr primaryData = AutoMatch.getProcessingRunData(amr_process_run_id, "Primary"); primaryData.setColFormatAsTable("_sid", sidList.copyTable()); primaryData.viewTable(); primaryData.dispose(); TablePtr comparisonData = AutoMatch.getProcessingRunData(amr_process_run_id, "Comparison"); comparisonData.setColFormatAsTable("_sid", sidList.copyTable()); comparisonData.viewTable(); comparisonData.dispose(); } catch(Exception e) { OConsole.oprint(e.toString()); } } }
```

## Provenance

Embedded pages: `AutoMatch.html`, `AutoMatch_1.html`
