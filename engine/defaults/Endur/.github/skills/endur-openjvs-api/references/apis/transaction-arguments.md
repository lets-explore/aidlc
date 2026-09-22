# TransactionArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class TransactionArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with transaction arguments from a transaction data grid.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TransactionArguments wrapCPtr(long cPtr, boolean ownPtr)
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

### `getNumTrans`

```java
public int getNumTrans() throws OException
```

This method gets the count of transactions. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the transaction count on success.

**Throws**
- OException - An OException can be thrown if the TransactionArguments object isn't valid.

**AvsFunction:** TranArguments_GetNumTrans

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionArguments args = TransactionArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getTran`

```java
public Transaction getTran(int row) throws OException
```

This method returns the transaction at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the transaction to be retrieved. This index is a 1 based index.

**Returns:** It returns the transaction on success.

**Throws**
- OException - An OException can be thrown if the TransactionArguments object isn't valid.

**AvsFunction:** TranArguments_GetTran

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionArguments args = TransactionArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static TransactionArguments create( Table argt) throws OException
```

This method instantiates a TransactionArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Transaction Data Grid

**Returns:** It returns a new TransactionArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** TranArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionArguments args = TransactionArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `TransactionArguments_Destroy`

```java
public static void TransactionArguments_Destroy( TransactionArguments args)
```

This methods destroys and frees up the memory associated with the passed in TransactionArguments object. PREREQUISITES: A TransactionArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - TransactionArguments object

**AvsFunction:** TranArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionArguments args = TransactionArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionArguments args = TransactionArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `TransactionArguments.html`, `TransactionArguments_1.html`
