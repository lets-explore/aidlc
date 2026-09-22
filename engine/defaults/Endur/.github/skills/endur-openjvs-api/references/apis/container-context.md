# ContainerContext

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ContainerContext extends OIntPtr implements IContainerContext`

No class-level description documented.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ContainerContext wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getReturnTable`

```java
public Table getReturnTable()
```

No description documented.

**Returns:** returns a Table object containg the return values set in the plugin

**Specified by:** getReturnTable in interface IContainerContext

**AvsFunction:** OtkContext_GetReturnTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tScenResult, tGenResult, tTranGptDelta, argt, returnt; int iTranGptDeltaRow, iRow = 0; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tScenResult = argt.getTable("sim_results", 1); tGenResult = tScenResult.getTable(1, 4); iTranGptDeltaRow = SimResult.findGenResultRow(tGenResult, PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_RESULT.toInt(), -2, -2, -2); if (iTranGptDeltaRow <= 0){ argt.setString("error_msg", iRow, "No Tran Gpt Delta results for scenario " + iRow + "...Unable to continue.\n"); Util.exitFail(); } tTranGptDelta = tGenResult.getTable("result", iTranGptDeltaRow); // Copy Tran Gpt Delta Data to returnt, which was created by param script tTranGptDelta.copyTableToTable(returnt); returnt.addCol("std_delta", COL_TYPE_ENUM.COL_DOUBLE); returnt.addCol("std_gamma", COL_TYPE_ENUM.COL_DOUBLE); } }

### `getArgumentsTable`

```java
public Table getArgumentsTable()
```

No description documented.

**Returns:** returns the arguments table containing the data passed to the plugin from the OpenJVS runtime

**Specified by:** getArgumentsTable in interface IContainerContext

**AvsFunction:** OtkContext_GetArgumentsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tScenResult, tGenResult, tTranGptDelta, argt, returnt; int iTranGptDeltaRow, iRow = 0; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tScenResult = argt.getTable("sim_results", 1); tGenResult = tScenResult.getTable(1, 4); iTranGptDeltaRow = SimResult.findGenResultRow(tGenResult, PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_RESULT.toInt(), -2, -2, -2); if (iTranGptDeltaRow <= 0){ argt.setString("error_msg", iRow, "No Tran Gpt Delta results for scenario " + iRow + "...Unable to continue.\n"); Util.exitFail(); } tTranGptDelta = tGenResult.getTable("result", iTranGptDeltaRow); // Copy Tran Gpt Delta Data to returnt, which was created by param script tTranGptDelta.copyTableToTable(returnt); returnt.addCol("std_delta", COL_TYPE_ENUM.COL_DOUBLE); returnt.addCol("std_gamma", COL_TYPE_ENUM.COL_DOUBLE); } }

### `getCurrentPluginName`

```java
public java.lang.String getCurrentPluginName()
```

Gets the name of the plugin that is currently running.

**Returns:** string - The name of the plugin that is currently running

**Throws**
- OException - Exposed to OpenJVS only. The function will throw an exception when called from a toolkit application.

**AvsFunction:** OtkContext_GetCurrentPluginName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ContainerContext globalContext = ContainerContext.getGlobalContext(); globalContext.getCurrentPluginName(); } }

### `getGlobalContext`

```java
public static ContainerContext getGlobalContext()
```

No description documented.

**AvsFunction:** OTK_GetGlobalContext

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ContainerContext globalContext = ContainerContext.getGlobalContext(); globalContext.getCurrentPluginName(); } }

### `setAttached`

```java
public static void setAttached(int flag)
```

No description documented.

**Parameters**
- flag -

**AvsFunction:** OtkContext_SetAttached

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ContainerContext.getAttached(); OConsole.oprint(retval); ContainerContext.setAttached(0); retval = ContainerContext.getAttached(); OConsole.oprint(retval); } }

### `getAttached`

```java
public static int getAttached()
```

No description documented.

**AvsFunction:** OtkContext_IsAttached

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ContainerContext.getAttached(); OConsole.oprint(retval); ContainerContext.setAttached(0); retval = ContainerContext.getAttached(); OConsole.oprint(retval); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tScenResult, tGenResult, tTranGptDelta, argt, returnt; int iTranGptDeltaRow, iRow = 0; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tScenResult = argt.getTable("sim_results", 1); tGenResult = tScenResult.getTable(1, 4); iTranGptDeltaRow = SimResult.findGenResultRow(tGenResult, PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_RESULT.toInt(), -2, -2, -2); if (iTranGptDeltaRow <= 0){ argt.setString("error_msg", iRow, "No Tran Gpt Delta results for scenario " + iRow + "...Unable to continue.\n"); Util.exitFail(); } tTranGptDelta = tGenResult.getTable("result", iTranGptDeltaRow); // Copy Tran Gpt Delta Data to returnt, which was created by param script tTranGptDelta.copyTableToTable(returnt); returnt.addCol("std_delta", COL_TYPE_ENUM.COL_DOUBLE); returnt.addCol("std_gamma", COL_TYPE_ENUM.COL_DOUBLE); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ContainerContext globalContext = ContainerContext.getGlobalContext(); globalContext.getCurrentPluginName(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ContainerContext.getAttached(); OConsole.oprint(retval); ContainerContext.setAttached(0); retval = ContainerContext.getAttached(); OConsole.oprint(retval); } }
```

## Provenance

Embedded pages: `ContainerContext.html`, `ContainerContext_1.html`
