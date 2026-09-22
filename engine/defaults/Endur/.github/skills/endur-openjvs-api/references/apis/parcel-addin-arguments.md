# ParcelAddinArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class ParcelAddinArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with parcel addin arguments from a parcel data grid..

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ParcelAddinArguments wrapCPtr(long cPtr, boolean ownPtr)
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

### `getNumParcels`

```java
public int getNumParcels() throws OException
```

This method gets the count of parcels. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the parcel count on success.

**Throws**
- OException - An OException can be thrown if the ParcelAddinArguments object isn't valid.

**AvsFunction:** ParcelAddinArguments_GetNumParcels

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getParcel`

```java
public Parcel getParcel(int row) throws OException
```

This method returns the parcel at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the parcel to be retrieved. This index is a 1 based index.

**Returns:** It returns the parcel on success.

**Throws**
- OException - An OException can be thrown if the ParcelAddinArguments object isn't valid.

**AvsFunction:** ParcelAddinArguments_GetParcel

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getSelectedColumnNumber`

```java
public int getSelectedColumnNumber() throws OException
```

This method gets the selected column number MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the selected column number on success.

**Throws**
- OException - An OException can be thrown if the ParcelAddinArguments object isn't valid.

**AvsFunction:** ParcelAddinArguments_GetSelectedColumnNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getTranFieldData`

```java
public TranFieldData getTranFieldData(int index) throws OException
```

Retrieves the tran field data for the parcel specified. The tran field data corresponds to the data being shown in the selected column in the data grid. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- index - The index of the parcel to retrieve TranFieldData.

**Returns:** It returns a valid TranFieldData on success.

**Throws**
- OException - An OException can be thrown if the ParcelAddinArguments object isn't valid.

**AvsFunction:** ParcelAddinArguments_GetTranFuncData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static ParcelAddinArguments create( Table argt) throws OException
```

This method instantiates a ParcelAddinArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Parcel Data Grid

**Returns:** It returns a new ParcelAddinArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** ParcelAddinArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `ParcelAddinArguments_Destroy`

```java
public static void ParcelAddinArguments_Destroy( ParcelAddinArguments args)
```

This methods destroys and frees up the memory associated with the passed in ParcelAddinArguments object. PREREQUISITES: A ParcelAddinArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - ParcelAddinArguments object to be destroyed

**AvsFunction:** ParcelAddinArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelAddinArguments args = ParcelAddinArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); TranFieldData tfd = args.getTranFieldData(parcelCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `ParcelAddinArguments.html`, `ParcelAddinArguments_1.html`
