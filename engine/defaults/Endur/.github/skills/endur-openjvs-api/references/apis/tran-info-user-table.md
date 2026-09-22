# TranInfoUserTable

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranInfoUserTable extends java.lang.Object`

This class contains methods relating to the tran info user table functionality.

## Constructors

### `TranInfoUserTable`

```java
public TranInfoUserTable()
```

No description documented.

## Methods

### `retrieveByTranNum`

```java
public static Table retrieveByTranNum(java.lang.String tran_info_label, int tran_num) throws OException
```

Retrieves a tran info user table of one row for a specified tran_num Prerequisites - You must first have created a user table in the system and you must "create a transaction information field of type Tran Info User Table. This tran info field must of course be associated with the toolset/ins_type or Transaction type of your transaction. You can use this function even if you didn"t save a user table entry because it will return a newly created a table with the correct structure. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_info_label - label of the tran_info field specified as a tran info user table
- tran_num - Int , transaction number associated with the user table.

**Throws**
- OException

**AvsFunction:** TRAN_INFO_UserTable_RetrieveByTranNum

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int counter, iRetVal, tran_num; Table user_table; tran_num = 20005; user_table = TranInfoUserTable.retrieveByTranNum("test user table", tran_num); if ((user_table.getNumRows()) < 1){ user_table.addRow(); } counter = user_table.getInt("counter", 1); user_table.setInt("counter", 1, counter + 1); iRetVal = TranInfoUserTable.saveForTranNum("test user table", user_table, tran_num); user_table.destroy(); } }

### `saveForTranNum`

```java
public static int saveForTranNum(java.lang.String tran_info_label, Table user_table, int tran_num) throws OException
```

Saves a tran info user table of one row for a specified tran_num Prerequisites: You must first have created a user table in the system and you must create a transaction information field of type Tran Info User Table. This tran info field must of course be associated with the toolset/ins_type or Transaction type of your transaction. user table of one row that should match the table structure of the user table. If you used the corresponding retrieve function, your table structure was created for you. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_info_label - label of the tran_info field specified as a tran info user table
- user_table - user table of one row that should match the table structure of the user table. If you used the corresponding retrieve function, your table structure was created for you.
- tran_num - transaction number to associate with the user table.

**Throws**
- OException

**AvsFunction:** TRAN_INFO_UserTable_SaveForTranNum

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int counter, iRetVal, tran_num; Table user_table; tran_num = 20005; user_table = TranInfoUserTable.retrieveByTranNum("test user table", tran_num); if ((user_table.getNumRows()) < 1){ user_table.addRow(); } counter = user_table.getInt("counter", 1); user_table.setInt("counter", 1, counter + 1); iRetVal = TranInfoUserTable.saveForTranNum("test user table", user_table, tran_num); if (iRetVal <= 0){ OConsole.oprint("ERROR: Failed to user table Into Database.\n"); user_table.destroy(); Util.exitFail(); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int counter, iRetVal, tran_num; Table user_table; tran_num = 20005; user_table = TranInfoUserTable.retrieveByTranNum("test user table", tran_num); if ((user_table.getNumRows()) < 1){ user_table.addRow(); } counter = user_table.getInt("counter", 1); user_table.setInt("counter", 1, counter + 1); iRetVal = TranInfoUserTable.saveForTranNum("test user table", user_table, tran_num); user_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int counter, iRetVal, tran_num; Table user_table; tran_num = 20005; user_table = TranInfoUserTable.retrieveByTranNum("test user table", tran_num); if ((user_table.getNumRows()) < 1){ user_table.addRow(); } counter = user_table.getInt("counter", 1); user_table.setInt("counter", 1, counter + 1); iRetVal = TranInfoUserTable.saveForTranNum("test user table", user_table, tran_num); if (iRetVal <= 0){ OConsole.oprint("ERROR: Failed to user table Into Database.\n"); user_table.destroy(); Util.exitFail(); } } }
```

## Provenance

Embedded pages: `TranInfoUserTable.html`, `TranInfoUserTable_1.html`
