# TranProcessing

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranProcessing extends java.lang.Object`

Used to insert multiple trades in a single database transaction.

## Constructors

### `TranProcessing`

```java
public TranProcessing()
```

No description documented.

## Methods

### `createInputTranTable`

```java
public static Table createInputTranTable() throws OException
```

Creates the input table for insertMultipleByStatus MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns a freeable table.

**Throws**
- OException

**AvsFunction:** create_input_tran_table

**Example:** package com.customer.insertmultiplebystatus; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class InsertMultipleByStatusScript implements IScript { private static final boolean TEST_InsertMultipleByStatus = true; private Table GetTestTransactionsFromDB() throws OException { PrintMessage("Loading transactions from database query."); Table DbTable = Table.tableNew("database_table"); DBaseTable.loadFromDbWithSQL(DbTable, "MAX(tran_num), toolset, ins_type", "ab_tran", "tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + " and tran_type = " + TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt() //+ " and toolset in (9, 10)" + " group by toolset, ins_type order by toolset, ins_type"); PrintMessage(DbTable.getNumRows() + " transactions loaded from database."); return DbTable; } private static final String TRAN_POINTER_COL_NAME = "tran_pointer"; private static final int TRAN_TABLES_COL_NUM = 1; private static final int TRAN_STATUS_COL_NUM = 2; private static final int TRAN_POINTER_COL_NUM = 1; public void execute(IContainerContext context) throws OException { PrintMessage("****** BEGIN TranProcessing.insertMultipleByStatus() TEST PLUGIN *****"); Table DbTable = GetTestTransactionsFromDB(); try { for (int row = 1; row <= DbTable.getNumRows(); row++) { OLF_RETURN_CODE retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED; Table inputTranTable = TranProcessing.createInputTranTable(); Table inputTranSubTable = CreateInputSubTable(); int testTranNum = DbTable.getInt(1, row); PrintDBTableRow(DbTable, row); SetInputSubTable(inputTranTable, inputTranSubTable, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); Transaction transaction = SetTranPtr(inputTranSubTable, testTranNum); if (TEST_InsertMultipleByStatus) { PrintMessage("Calling: TranProcessing.insertMultipleByStatus()\n"); retval = TranProcessing.insertMultipleByStatus(inputTranTable); } else { PrintMessage("Calling: Transaction.insertByStatus()\n"); if (transaction.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED) != 1) { retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE; } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED && testTranNum != transaction.getTranNum()) { PrintMessage("TEST PASSED - New Transaction Number: " + transaction.getTranNum()); } inputTranTable.destroy(); } } catch (OException exception) { PrintMessage("EXCEPTION THROWN:\n" + exception.getMessage()); } DbTable.destroy(); PrintMessage(""); PrintMessage(""); PrintMessage("****** END TranProcessing.insertMultipleByStatus() TEST PLUGIN *****\n\n\n\n\n"); } private void PrintMessage(String message) throws OException { OConsole.oprint("\nInsertMultipleByStatusScript_TEST:\t" + message); } private void PrintDBTableRow(Table DbTable, int row) throws OException { int tranNum = DbTable.getInt(1, row); String toolset = Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, DbTable.getInt(2, row)); String instrument = Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, DbTable.getInt(3, row)); PrintMessage(""); PrintMessage(""); PrintMessage("Test Transaction: " + tranNum + " - " + toolset + " - " + instrument); } private Table CreateInputSubTable() throws OException { Table inputTranSubTable = Table.tableNew("input_tran_sub_table"); inputTranSubTable.addCol(TRAN_POINTER_COL_NAME, COL_TYPE_ENUM.COL_TRAN); return inputTranSubTable; } private void SetInputSubTable(Table inputTranTable, Table inputTranSubTable, TRAN_STATUS_ENUM tranStatus) throws OException { int newRow = inputTranTable.addRow(); inputTranTable.setTable (TRAN_TABLES_COL_NUM, newRow, inputTranSubTable); inputTranTable.setInt (TRAN_STATUS_COL_NUM, newRow, tranStatus.toInt()); } private Transaction SetTranPtr(Table inputTranSubTable, int tranNum) throws OException { int newSubRow = inputTranSubTable.addRow(); Transaction transaction = Transaction.retrieveCopy(tranNum); inputTranSubTable.setTran (TRAN_POINTER_COL_NUM, newSubRow, transaction); return transaction; } }

### `insertMultipleByStatus`

```java
public static OLF_RETURN_CODE insertMultipleByStatus( Table tran_table) throws OException
```

Inserts multiple trades with a single database transaction. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- tran_table - Input table created by createInputTranTable.

**Returns:** Returns an OLF_RETUR_CODE.

**Throws**
- OException

**AvsFunction:** TRAN_InsertMultipleByStatus

**Example:** package com.customer.insertmultiplebystatus; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class InsertMultipleByStatusScript implements IScript { private static final boolean TEST_InsertMultipleByStatus = true; private Table GetTestTransactionsFromDB() throws OException { PrintMessage("Loading transactions from database query."); Table DbTable = Table.tableNew("database_table"); DBaseTable.loadFromDbWithSQL(DbTable, "MAX(tran_num), toolset, ins_type", "ab_tran", "tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + " and tran_type = " + TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt() //+ " and toolset in (9, 10)" + " group by toolset, ins_type order by toolset, ins_type"); PrintMessage(DbTable.getNumRows() + " transactions loaded from database."); return DbTable; } private static final String TRAN_POINTER_COL_NAME = "tran_pointer"; private static final int TRAN_TABLES_COL_NUM = 1; private static final int TRAN_STATUS_COL_NUM = 2; private static final int TRAN_POINTER_COL_NUM = 1; public void execute(IContainerContext context) throws OException { PrintMessage("****** BEGIN TranProcessing.insertMultipleByStatus() TEST PLUGIN *****"); Table DbTable = GetTestTransactionsFromDB(); try { for (int row = 1; row <= DbTable.getNumRows(); row++) { OLF_RETURN_CODE retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED; Table inputTranTable = TranProcessing.createInputTranTable(); Table inputTranSubTable = CreateInputSubTable(); int testTranNum = DbTable.getInt(1, row); PrintDBTableRow(DbTable, row); SetInputSubTable(inputTranTable, inputTranSubTable, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); Transaction transaction = SetTranPtr(inputTranSubTable, testTranNum); if (TEST_InsertMultipleByStatus) { PrintMessage("Calling: TranProcessing.insertMultipleByStatus()\n"); retval = TranProcessing.insertMultipleByStatus(inputTranTable); } else { PrintMessage("Calling: Transaction.insertByStatus()\n"); if (transaction.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED) != 1) { retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE; } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED && testTranNum != transaction.getTranNum()) { PrintMessage("TEST PASSED - New Transaction Number: " + transaction.getTranNum()); } inputTranTable.destroy(); } } catch (OException exception) { PrintMessage("EXCEPTION THROWN:\n" + exception.getMessage()); } DbTable.destroy(); PrintMessage(""); PrintMessage(""); PrintMessage("****** END TranProcessing.insertMultipleByStatus() TEST PLUGIN *****\n\n\n\n\n"); } private void PrintMessage(String message) throws OException { OConsole.oprint("\nInsertMultipleByStatusScript_TEST:\t" + message); } private void PrintDBTableRow(Table DbTable, int row) throws OException { int tranNum = DbTable.getInt(1, row); String toolset = Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, DbTable.getInt(2, row)); String instrument = Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, DbTable.getInt(3, row)); PrintMessage(""); PrintMessage(""); PrintMessage("Test Transaction: " + tranNum + " - " + toolset + " - " + instrument); } private Table CreateInputSubTable() throws OException { Table inputTranSubTable = Table.tableNew("input_tran_sub_table"); inputTranSubTable.addCol(TRAN_POINTER_COL_NAME, COL_TYPE_ENUM.COL_TRAN); return inputTranSubTable; } private void SetInputSubTable(Table inputTranTable, Table inputTranSubTable, TRAN_STATUS_ENUM tranStatus) throws OException { int newRow = inputTranTable.addRow(); inputTranTable.setTable (TRAN_TABLES_COL_NUM, newRow, inputTranSubTable); inputTranTable.setInt (TRAN_STATUS_COL_NUM, newRow, tranStatus.toInt()); } private Transaction SetTranPtr(Table inputTranSubTable, int tranNum) throws OException { int newSubRow = inputTranSubTable.addRow(); Transaction transaction = Transaction.retrieveCopy(tranNum); inputTranSubTable.setTran (TRAN_POINTER_COL_NUM, newSubRow, transaction); return transaction; } }

## Source examples

```java
package com.customer.insertmultiplebystatus; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class InsertMultipleByStatusScript implements IScript { private static final boolean TEST_InsertMultipleByStatus = true; private Table GetTestTransactionsFromDB() throws OException { PrintMessage("Loading transactions from database query."); Table DbTable = Table.tableNew("database_table"); DBaseTable.loadFromDbWithSQL(DbTable, "MAX(tran_num), toolset, ins_type", "ab_tran", "tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + " and tran_type = " + TRAN_TYPE_ENUM.TRAN_TYPE_TRADING.toInt() //+ " and toolset in (9, 10)" + " group by toolset, ins_type order by toolset, ins_type"); PrintMessage(DbTable.getNumRows() + " transactions loaded from database."); return DbTable; } private static final String TRAN_POINTER_COL_NAME = "tran_pointer"; private static final int TRAN_TABLES_COL_NUM = 1; private static final int TRAN_STATUS_COL_NUM = 2; private static final int TRAN_POINTER_COL_NUM = 1; public void execute(IContainerContext context) throws OException { PrintMessage("****** BEGIN TranProcessing.insertMultipleByStatus() TEST PLUGIN *****"); Table DbTable = GetTestTransactionsFromDB(); try { for (int row = 1; row <= DbTable.getNumRows(); row++) { OLF_RETURN_CODE retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED; Table inputTranTable = TranProcessing.createInputTranTable(); Table inputTranSubTable = CreateInputSubTable(); int testTranNum = DbTable.getInt(1, row); PrintDBTableRow(DbTable, row); SetInputSubTable(inputTranTable, inputTranSubTable, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); Transaction transaction = SetTranPtr(inputTranSubTable, testTranNum); if (TEST_InsertMultipleByStatus) { PrintMessage("Calling: TranProcessing.insertMultipleByStatus()\n"); retval = TranProcessing.insertMultipleByStatus(inputTranTable); } else { PrintMessage("Calling: Transaction.insertByStatus()\n"); if (transaction.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED) != 1) { retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE; } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED && testTranNum != transaction.getTranNum()) { PrintMessage("TEST PASSED - New Transaction Number: " + transaction.getTranNum()); } inputTranTable.destroy(); } } catch (OException exception) { PrintMessage("EXCEPTION THROWN:\n" + exception.getMessage()); } DbTable.destroy(); PrintMessage(""); PrintMessage(""); PrintMessage("****** END TranProcessing.insertMultipleByStatus() TEST PLUGIN *****\n\n\n\n\n"); } private void PrintMessage(String message) throws OException { OConsole.oprint("\nInsertMultipleByStatusScript_TEST:\t" + message); } private void PrintDBTableRow(Table DbTable, int row) throws OException { int tranNum = DbTable.getInt(1, row); String toolset = Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, DbTable.getInt(2, row)); String instrument = Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, DbTable.getInt(3, row)); PrintMessage(""); PrintMessage(""); PrintMessage("Test Transaction: " + tranNum + " - " + toolset + " - " + instrument); } private Table CreateInputSubTable() throws OException { Table inputTranSubTable = Table.tableNew("input_tran_sub_table"); inputTranSubTable.addCol(TRAN_POINTER_COL_NAME, COL_TYPE_ENUM.COL_TRAN); return inputTranSubTable; } private void SetInputSubTable(Table inputTranTable, Table inputTranSubTable, TRAN_STATUS_ENUM tranStatus) throws OException { int newRow = inputTranTable.addRow(); inputTranTable.setTable (TRAN_TABLES_COL_NUM, newRow, inputTranSubTable); inputTranTable.setInt (TRAN_STATUS_COL_NUM, newRow, tranStatus.toInt()); } private Transaction SetTranPtr(Table inputTranSubTable, int tranNum) throws OException { int newSubRow = inputTranSubTable.addRow(); Transaction transaction = Transaction.retrieveCopy(tranNum); inputTranSubTable.setTran (TRAN_POINTER_COL_NUM, newSubRow, transaction); return transaction; } }
```

## Provenance

Embedded pages: `TranProcessing.html`, `TranProcessing_1.html`
