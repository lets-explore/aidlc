# ParameterSet

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ParameterSet extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for retrieving parameter set values

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ParameterSet wrapCPtr(long cPtr, boolean ownPtr)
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

### `getParameterValue`

```java
public java.lang.String getParameterValue(java.lang.String parameterName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getParameterValue`

```java
public java.lang.String getParameterValue(java.lang.String parameterName, java.lang.String sourceName) throws com.olf.openjvs.OException
```

Returns the value of the parameter from the parameter set. ASSOCIATED_GUI_PROCESS: Parameter Set Editor MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- parameterName - The parameter's name.
- sourceName - Optional parameter to specify the data source this parameter applies to. If not specifed then "ALL" is used.

**Returns:** The specified parameter's value.

**Throws**
- com.olf.openjvs.OException - OException if the parameter specified does not exist.

**AvsFunction:** DxrGetParamSetParameterValueForScript

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCode implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("INFO: Example Parameter Set Retrieval\n"); OConsole.oprint("INFO: -------------------------------\n"); try { // Create and Load the Parameter Set Object by Name ParameterSet pso = ParameterSet.createNew("Example Parameter Set"); // Load Parameter Set Value from Object by Name / Source String StrText = pso.getParameterValue ("PARAM_VALUE", "ALL"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [ALL] [" + StrTextpe + "]\n"); // Load Parameter Set Value from Object by Name only (Source Defaults to "ALL") StrText = pso.getParameterValue ("PARAM_VALUE"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [" + StrTextpe + "]\n"); // Now cleanup and dispose of Parameter Set Object pso.dispose(); } catch (OException oex) { OConsole.oprint("WARN: Unable to retrieve Parameter Data [" + oex.getMessage() + "]\n"); } } }

### `createNew`

```java
public static ParameterSet createNew(java.lang.String paramSetName) throws com.olf.openjvs.OException
```

Creates a ParameterSet object MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- paramSetName - The name of a general parameter set.

**Returns:** On success a ParameterSet object. On failure NULL.

**Throws**
- com.olf.openjvs.OException - OExeception.

**AvsFunction:** DxrCreateParameterSetObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCode implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("INFO: Example Parameter Set Retrieval\n"); OConsole.oprint("INFO: -------------------------------\n"); try { // Create and Load the Parameter Set Object by Name ParameterSet pso = ParameterSet.createNew("Example Parameter Set"); // Load Parameter Set Value from Object by Name / Source String StrText = pso.getParameterValue ("PARAM_VALUE", "ALL"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [ALL] [" + StrTextpe + "]\n"); // Load Parameter Set Value from Object by Name only (Source Defaults to "ALL") StrText = pso.getParameterValue ("PARAM_VALUE"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [" + StrTextpe + "]\n"); // Now cleanup and dispose of Parameter Set Object pso.dispose(); } catch (OException oex) { OConsole.oprint("WARN: Unable to retrieve Parameter Data [" + oex.getMessage() + "]\n"); } } }

### `destroy`

```java
public static void destroy( ParameterSet Pso_jvsgiveupownership)
```

Destroys a Parameter Set object ASSOCIATED_GUI_PROCESS: Parameter Set Editor MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Pso_jvsgiveupownership -

**AvsFunction:** DxrDestroyParameterSetObject

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCode implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("INFO: Example Parameter Set Retrieval\n"); OConsole.oprint("INFO: -------------------------------\n"); try { // Create and Load the Parameter Set Object by Name ParameterSet pso = ParameterSet.createNew("Example Parameter Set"); // Load Parameter Set Value from Object by Name / Source String StrText = pso.getParameterValue ("PARAM_VALUE", "ALL"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [ALL] [" + StrTextpe + "]\n"); // Load Parameter Set Value from Object by Name only (Source Defaults to "ALL") StrText = pso.getParameterValue ("PARAM_VALUE"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [" + StrTextpe + "]\n"); // Now cleanup and dispose of Parameter Set Object pso.dispose(); } catch (OException oex) { OConsole.oprint("WARN: Unable to retrieve Parameter Data [" + oex.getMessage() + "]\n"); } } }

### `getArgumentTable`

```java
public static com.olf.openjvs.Table getArgumentTable(java.lang.String parameterSetName) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getArgumentTable`

```java
public static com.olf.openjvs.Table getArgumentTable(java.lang.String parameterSetName, DXR_PARAM_SET_ARG_TABLE_COL_TYPES types) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCode implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n\n"); OConsole.oprint("INFO: Example Parameter Set Retrieval\n"); OConsole.oprint("INFO: -------------------------------\n"); try { // Create and Load the Parameter Set Object by Name ParameterSet pso = ParameterSet.createNew("Example Parameter Set"); // Load Parameter Set Value from Object by Name / Source String StrText = pso.getParameterValue ("PARAM_VALUE", "ALL"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [ALL] [" + StrTextpe + "]\n"); // Load Parameter Set Value from Object by Name only (Source Defaults to "ALL") StrText = pso.getParameterValue ("PARAM_VALUE"); OConsole.oprint("INFO: Retrieved Parameter Value [PARAM_VALUE] [" + StrTextpe + "]\n"); // Now cleanup and dispose of Parameter Set Object pso.dispose(); } catch (OException oex) { OConsole.oprint("WARN: Unable to retrieve Parameter Data [" + oex.getMessage() + "]\n"); } } }
```

## Provenance

Embedded pages: `ParameterSet.html`, `ParameterSet_1.html`
