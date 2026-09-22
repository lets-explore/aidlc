# NominationArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class NominationArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with nomination arguments from a nomination data grid..

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static NominationArguments wrapCPtr(long cPtr, boolean ownPtr)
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
- OException - An OException can be thrown if the NominationArguments object isn't valid.

**AvsFunction:** NomArguments_GetNumNoms

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationArguments args = NominationArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); String message = "\nNomination Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getNom`

```java
public Nomination getNom(int row) throws OException
```

This method returns the nomination at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the nomination to be retrieved. This index is a 1 based index.

**Returns:** It returns the nomination on success.

**Throws**
- OException - An OException can be thrown if the NominationArguments object isn't valid.

**AvsFunction:** NomArguments_GetNom

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationArguments args = NominationArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); String message = "\nNomination Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static NominationArguments create( Table argt) throws OException
```

This method instantiates a NominationArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Nomination Data Grid

**Returns:** It returns a new NominationArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** NomArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationArguments args = NominationArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); String message = "\nNomination Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `NominationArguments_Destroy`

```java
public static void NominationArguments_Destroy( NominationArguments args)
```

This methods destroys and frees up the memory associated with the passed in NominationArguments object. PREREQUISITES: A NominationArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - NominationArguments object

**AvsFunction:** NomArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationArguments args = NominationArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); String message = "\nNomination Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { NominationArguments args = NominationArguments.create(context.getArgumentsTable()); int nomCount = args.getNumNoms(); Nomination nom = args.getNom(nomCount); Table ratesTable = nom.getRates(); ratesTable.viewTable(); String message = "\nNomination Count = " + nomCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `NominationArguments.html`, `NominationArguments_1.html`
