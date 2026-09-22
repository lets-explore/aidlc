# ParcelArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class ParcelArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with parcel arguments from a parcel data grid.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ParcelArguments wrapCPtr(long cPtr, boolean ownPtr)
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
- OException - An OException can be thrown if the ParcelArguments object isn't valid.

**AvsFunction:** ParcelArguments_GetNumParcels

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelArguments args = ParcelArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getParcel`

```java
public Parcel getParcel(int row) throws OException
```

This method returns the parcel at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the parcel to be retrieved. This index is a 1 based index.

**Returns:** It returns the parcel on success.

**Throws**
- OException - An OException can be thrown if the ParcelArguments object isn't valid.

**AvsFunction:** ParcelArguments_GetParcel

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelArguments args = ParcelArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static ParcelArguments create( Table argt) throws OException
```

This method instantiates a ParcelArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Parcel Data Grid

**Returns:** It returns a new ParcelArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** ParcelArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelArguments args = ParcelArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `ParcelArguments_Destroy`

```java
public static void ParcelArguments_Destroy( ParcelArguments args)
```

This methods destroys and frees up the memory associated with the passed in ParcelArguments object. PREREQUISITES: A ParcelArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - ParcelArguments object to be destroyed.

**AvsFunction:** ParcelArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelArguments args = ParcelArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ParcelArguments args = ParcelArguments.create(context.getArgumentsTable()); int parcelCount = args.getNumParcels(); Parcel parcel = args.getParcel(parcelCount); Transaction tran = parcel.getTran(); String message = "\nParcel Count = " + parcelCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `ParcelArguments.html`, `ParcelArguments_1.html`
