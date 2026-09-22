# TransactionAddinArguments

**Package:** `com.olf.openjvs.desktop.datagrid.arguments`  
**Kind:** class  
**Declaration:** `public class TransactionAddinArguments extends OIntPtr implements java.lang.AutoCloseable`

This class provides functionality for interacting with transaction addin arguments from a transaction data grid.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TransactionAddinArguments wrapCPtr(long cPtr, boolean ownPtr)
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
- OException - An OException can be thrown if the TransactionAddinArguments object isn't valid.

**AvsFunction:** TranAddinArguments_GetNumTrans

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getTran`

```java
public Transaction getTran(int row) throws OException
```

This method returns the transaction at a specified index. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- row - The index of the transaction to be retrieved. This index is a 1 based index.

**Returns:** It returns the transaction on success.

**Throws**
- OException - An OException can be thrown if the TransactionAddinArguments object isn't valid.

**AvsFunction:** TranAddinArguments_GetTran

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getSelectedColumnNumber`

```java
public int getSelectedColumnNumber() throws OException
```

This method gets the selected column number MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Returns:** It returns the selected column number on success.

**Throws**
- OException - An OException can be thrown if the TransactionAddinArguments object isn't valid.

**AvsFunction:** TranAddinArguments_GetSelectedColumnNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `getTranFieldData`

```java
public TranFieldData getTranFieldData(int index) throws OException
```

Retrieves the tran field data for the transaction specified. The tran field data corresponds to the data being shown in the selected column in the data grid. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- index - The index of the transaction to retrieve TranFieldData.

**Returns:** It returns a valid TranFieldData on success.

**Throws**
- OException - An OException can be thrown if the TransactionAddinArguments object isn't valid.

**AvsFunction:** TranAddinArguments_GetTranFuncData

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `create`

```java
public static TransactionAddinArguments create( Table argt) throws OException
```

This method instantiates a TransactionAddinArguments object. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- argt - The argument table passed to the plugin. The argument table should have been built from a Transaction Data Grid

**Returns:** It returns a new TransactionAddinArguments object on success.

**Throws**
- OException - An OException can be thrown if an internal error occurs.

**AvsFunction:** TranAddinArguments_New

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

### `TransactionAddinArguments_Destroy`

```java
public static void TransactionAddinArguments_Destroy( TransactionAddinArguments args)
```

This methods destroys and frees up the memory associated with the passed in TransactionAddinArguments object. PREREQUISITES: A TransactionAddinArguments object needs to be instantiated before calling this method. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: No

**Parameters**
- args - TransactionAddinArguments object

**AvsFunction:** TranAddinArguments_Destroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.desktop.datagrid.arguments.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { TransactionAddinArguments args = TransactionAddinArguments.create(context.getArgumentsTable()); int tranCount = args.getNumTrans(); Transaction tran = args.getTran(tranCount); int params = tran.getNumParams(); TranFieldData tfd = args.getTranFieldData(tranCount); int field = tfd.GetField(); int selectedColumn = args.getSelectedColumnNumber(); String message = "\nTran Count = " + tranCount + "\n"; OConsole.oprint(message); args.dispose(); } }
```

## Provenance

Embedded pages: `TransactionAddinArguments.html`, `TransactionAddinArguments_1.html`
