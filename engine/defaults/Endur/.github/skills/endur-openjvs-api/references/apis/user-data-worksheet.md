# UserDataWorksheet

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class UserDataWorksheet extends UserDataWorksheetBase`

This class provides functionality for handling a user data worksheet.

## Constructors

### `UserDataWorksheet`

```java
public UserDataWorksheet()
```

No description documented.

## Methods

### `getTradeData`

```java
public static Table getTradeData() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetTradeData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table, tradeData, argt; argt = context.getArgumentsTable(); if (0 == argt.getNumRows()){ Util.exitSucceed(); } // Get the data, the properties, and the trade data tables from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); tradeData = UserDataWorksheet.getTradeData(); // Perform additional functionality Util.exitSucceed(); } }

### `retrieveNumTrans`

```java
public static int retrieveNumTrans( Table trade_data) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_data -

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RetrieveNumTrans

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tradeData; int numTrans; tradeData = UserDataWorksheet.getTradeData(); numTrans = UserDataWorksheet.retrieveNumTrans(tradeData); OConsole.oprint(numTrans + " transactions exist.\n"); } }

### `retrieveTran`

```java
public static Transaction retrieveTran( Table trade_data, int narg) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- trade_data -
- narg -

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RetrieveTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tradeData; Transaction tran; tradeData = UserDataWorksheet.getTradeData(); tran = UserDataWorksheet.retrieveTran(tradeData, 0); } }

### `viewTransaction`

```java
public static int viewTransaction( Table table, int tran_num) throws OException
```

This function allows a script to display a transaction. This function should be invoked when it is desired to launch the Transaction Screen associated with the given transaction number. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - Table , Table of data.
- tran_num - int , A transaction number.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_ViewTransaction

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table; int col, col_num, row, tran_num; data_table = UserDataWorksheet.getData(); col = UserDataWorksheet.getCallbackCol(); row = UserDataWorksheet.getCallbackRow(); col_num = data_table.getColNum("tran_num"); if (col == col_num){ tran_num = data_table.getInt(col, row) ; // Launch the Trade Input Screen associated with this transaction number. UserDataWorksheet.viewTransaction(data_table, tran_num); } } }

### `getPreProcessTransaction`

```java
public static Transaction getPreProcessTransaction() throws OException
```

This function allows a script to retrieve the transaction that is about to be processed. This function should be called when processing the ENUM_UDW_EVENT.UDW_PRE_PROCESS_EVENT event to access the transaction. MINIMUM_SYSTEM_VERSION: V11.0.2

**Returns:** Returns the transaction that is about to be processed.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetPreProcessTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_EDIT_ACTION: switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_PRE_PROCESS_EVENT: Transaction tran = UserDataWorksheet.getPreProcessTransaction(); int tranNum = tran.getTranNum(); OConsole.oprint("Transaction number " + tranNum + ".\n"); break; } break; } } }

### `getPostProcessTransaction`

```java
public static Transaction getPostProcessTransaction() throws OException
```

This function allows a script to retrieve the transaction that has just been processed. This function should be called when processing the ENUM_UDW_EVENT.UDW_POST_PROCESS_EVENT event to access the transaction. MINIMUM_SYSTEM_VERSION: V12

**Returns:** Returns the transaction that has just been processed.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetPostProcessTransaction

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_EDIT_ACTION: switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_POST_PROCESS_EVENT: Transaction tran = UserDataWorksheet.getPostProcessTransaction(); int tranNum = tran.getTranNum(); OConsole.oprint("Transaction number " + tranNum + ".\n"); break; } break; } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table data_table, properties_table, tradeData, argt; argt = context.getArgumentsTable(); if (0 == argt.getNumRows()){ Util.exitSucceed(); } // Get the data, the properties, and the trade data tables from argt data_table = UserDataWorksheet.getData(); properties_table = UserDataWorksheet.getProperties(); tradeData = UserDataWorksheet.getTradeData(); // Perform additional functionality Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tradeData; int numTrans; tradeData = UserDataWorksheet.getTradeData(); numTrans = UserDataWorksheet.retrieveNumTrans(tradeData); OConsole.oprint(numTrans + " transactions exist.\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { @Override public void execute(IContainerContext context) throws OException { Table tradeData; Transaction tran; tradeData = UserDataWorksheet.getTradeData(); tran = UserDataWorksheet.retrieveTran(tradeData, 0); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table data_table; int col, col_num, row, tran_num; data_table = UserDataWorksheet.getData(); col = UserDataWorksheet.getCallbackCol(); row = UserDataWorksheet.getCallbackRow(); col_num = data_table.getColNum("tran_num"); if (col == col_num){ tran_num = data_table.getInt(col, row) ; // Launch the Trade Input Screen associated with this transaction number. UserDataWorksheet.viewTransaction(data_table, tran_num); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_EDIT_ACTION: switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_PRE_PROCESS_EVENT: Transaction tran = UserDataWorksheet.getPreProcessTransaction(); int tranNum = tran.getTranNum(); OConsole.oprint("Transaction number " + tranNum + ".\n"); break; } break; } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { switch(ENUM_UDW_ACTION.fromInt(UserDataWorksheet.getCallbackAction())) { case UDW_EDIT_ACTION: switch (ENUM_UDW_EVENT.fromInt(UserDataWorksheet.getCallbackEvent())) { case UDW_POST_PROCESS_EVENT: Transaction tran = UserDataWorksheet.getPostProcessTransaction(); int tranNum = tran.getTranNum(); OConsole.oprint("Transaction number " + tranNum + ".\n"); break; } break; } } }
```

## Provenance

Embedded pages: `UserDataWorksheet.html`, `UserDataWorksheet_1.html`
