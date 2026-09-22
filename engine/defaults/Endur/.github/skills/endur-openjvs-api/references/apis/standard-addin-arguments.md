# StandardAddinArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class StandardAddinArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with standard addin arguments from a standard data grid.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static StandardAddinArguments wrapCPtr(long cPtr, boolean ownPtr)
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

### `getSelectedColumnNumber`

```java
public int getSelectedColumnNumber() throws OException
```

This method gets the selected column number MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the selected column number on success.

**Throws**
- OException - An OException can be thrown if the StandardAddinArguments object isn't valid.

**AvsFunction:** StandardAddinArguments_GetSelectedColumnNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getDataTable`

```java
public Table getDataTable() throws OException
```

This method returns the data table MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns table on success.

**Throws**
- OException - An OException can be thrown if the StandardAddinArguments object isn't valid.

**AvsFunction:** StandardAddinArguments_GetDataTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getSelectedDataTable`

```java
public Table getSelectedDataTable() throws OException
```

This method returns the selected rows table. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns selected rows table on success.

**Throws**
- OException - An OException can be thrown if the StandardAddinArguments object isn't valid.

**AvsFunction:** StandardAddinArguments_GetSelectedDataTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static StandardAddinArguments create( Table argt) throws OException
```

This method instantiates a StandardAddinArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Standard Data Grid

**Returns:** It returns a new StandardAddinArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** StandardAddinArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }

### `StandardAddinArguments_Destroy`

```java
public static void StandardAddinArguments_Destroy( StandardAddinArguments args)
```

This methods destroys and frees up the memory associated with the passed in StandardAddinArguments object. PREREQUISITES: A StandardAddinArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - StandardAddinArguments object to be destroyed

**AvsFunction:** StandardAddinArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.desktop.datagrid.arguments.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { StandardAddinArguments args = StandardAddinArguments.create(context.getArgumentsTable()); Table dataTable = args.getDataTable(); Table selectedDataTable = args.getSelectedDataTable(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nSelected Column Number = " + selectedColumn + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `StandardAddinArguments.html`, `StandardAddinArguments_1.html`
