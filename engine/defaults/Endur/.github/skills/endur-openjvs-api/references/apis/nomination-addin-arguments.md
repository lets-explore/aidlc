# NominationAddinArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class NominationAddinArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with nomination addin arguments from a nomination data grid..

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static NominationAddinArguments wrapCPtr(long cPtr, boolean ownPtr)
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

### `getNumNoms`

```java
public int getNumNoms() throws OException
```

This method gets the count of nominations. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the nomination count on success.

**Throws**
- OException - An OException can be thrown if the NominationAddinArguments object isn't valid.

**AvsFunction:** NomAddinArguments_GetNumNoms

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getNom`

```java
public Nomination getNom(int row) throws OException
```

This method returns the nomination at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the nomination to be retrieved. This index is a 1 based index.

**Returns:** It returns the nomination on success.

**Throws**
- OException - An OException can be thrown if the NominationAddinArguments object isn't valid.

**AvsFunction:** NomAddinArguments_GetNom

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getSelectedColumnNumber`

```java
public int getSelectedColumnNumber() throws OException
```

This method gets the selected column number MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the selected column number on success.

**Throws**
- OException - An OException can be thrown if the NominationAddinArguments object isn't valid.

**AvsFunction:** NomAddinArguments_GetSelectedColumnNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getTranFieldData`

```java
public TranFieldData getTranFieldData(int index) throws OException
```

Retrieves the tran field data for the nomination specified. The tran field data corresponds to the data being shown in the selected column in the data grid. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- index - The index of the nomination to retrieve TranFieldData.

**Returns:** It returns a valid TranFieldData on success.

**Throws**
- OException - An OException can be thrown if the NominationAddinArguments object isn't valid.

**AvsFunction:** NomAddinArguments_GetTranFuncData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static NominationAddinArguments create( Table argt) throws OException
```

This method instantiates a NominationAddinArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Nomination Data Grid

**Returns:** It returns a new NominationAddinArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** NomAddinArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `NominationAddinArguments_Destroy`

```java
public static void NominationAddinArguments_Destroy( NominationAddinArguments args)
```

This methods destroys and frees up the memory associated with the passed in NominationAddinArguments object. PREREQUISITES: A NominationAddinArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - NominationAddinArguments object to be destroyed

**AvsFunction:** NomAddinArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationAddinArguments args = NominationAddinArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); TranFieldData tfd = args.getTranFieldData(nomCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nNom Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `NominationAddinArguments.html`, `NominationAddinArguments_1.html`
