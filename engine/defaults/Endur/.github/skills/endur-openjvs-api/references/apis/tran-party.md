# TranParty

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class TranParty extends OIntPtr implements java.lang.AutoCloseable`

This class contains the methods to set Transaction Party Info

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static TranParty wrapCPtr(long cPtr, boolean ownPtr)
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

### `setPartyTableField`

```java
public int setPartyTableField( TRAN_PARTY_TABLE_COL_NUM col_num, Table source_table, int source_row, int value) throws OException
```

This method will set one field value on the Tran Party Table based on the row of the source table and TRAN_PARTY_TABLE_COL_NUM enum. The source table cannot be null. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- col_num -
- source_table -
- source_row -
- value -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_SetPartyTableFieldByTable

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByRole(1); table.viewTable(); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM, table, 1, 20012); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM, 3, 20011); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `setPartyTableField`

```java
public int setPartyTableField( TRAN_PARTY_TABLE_COL_NUM col_num, int seq_num, int value) throws OException
```

This method set a field value to Tran Party Table based on sequence number and TRAN_PARTY_TABLE_COL_NUM enum PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- col_num -
- seq_num -
- value -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_SetPartyTableFieldBySeqNum

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table tbl = null; int seq_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByRole(1); table.viewTable(); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM, table, 1, 20012); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM, 3, 20011); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `updatePartyTable`

```java
public int updatePartyTable( Table source_table, int source_row) throws OException
```

This method will set values from the row of the input table to the tran party table stored in TRAN_PARTY. If the seq_num on the input row is not found on the party table, then a new row will be added. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- source_table -
- source_row -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_UpdatePartyTableByRow

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Settlement"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id); table.viewTable(); table.copyRowAdd(1, table); table.setInt(1, 1, 6); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_PARTY_FUNCTION_COL_NUM.toInt(), 1, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY.toInt()); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_PARTY_ROLE_COL_NUM.toInt(), 1, Party_role_id); table.viewTable(); tp.updatePartyTable(table, 1); table.destroy(); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type) throws OException
```

No description documented.

**Throws**
- OException

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date) throws OException
```

No description documented.

**Throws**
- OException

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date) throws OException
```

No description documented.

**Throws**
- OException

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

No description documented.

**Throws**
- OException

### `updatePartyTable`

```java
public int updatePartyTable(int seq_num, int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will set values to entire Tran Party table row based on sequence num. If sequence number can't be found on the party table, then a row will be added. Effective start/end dates and the party status are optional parameter. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- seq_num -
- bunit -
- lentity -
- party_function_id -
- party_role_type -
- eff_start_date -
- eff_end_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_UpdatePartyTableBySeqNum

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Settlement"); tp.updatePartyTable(999, 20021, 20022, PARTY_FUNCTION_TYPE.ISSUER_PARTY, Party_role_id); tp.updatePartyTable(2, 20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id , 38000); tp.updatePartyTable(2, 20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 0, 39931, 4, 0); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `addParty`

```java
public int addParty(int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type) throws OException
```

No description documented.

**Throws**
- OException

### `addParty`

```java
public int addParty(int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date) throws OException
```

No description documented.

**Throws**
- OException

### `addParty`

```java
public int addParty(int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date) throws OException
```

No description documented.

**Throws**
- OException

### `addParty`

```java
public int addParty(int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date, int source_id) throws OException
```

This method adds a row to the Tran Party Table with input values. To ensure party function and/or role uniqueness, this function may delete existing row(s) on the tran party table. Effective start and end dates are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- lentity -
- party_function_id -
- party_role_type -
- eff_start_date -
- eff_end_date -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum.

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_AddParty

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39118); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 3, 39220, 39940); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 39110, 0, 4); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `addParty`

```java
public int addParty(int bunit, int lentity, PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int eff_start_date, int eff_end_date, int source_id, int source_seq_num) throws OException
```

This method adds a row to the Tran Party Table with input values. To ensure party function and/or role uniqueness, this function may delete existing row(s) on the tran party table. Effective start and end dates are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- lentity -
- party_function_id -
- party_role_type -
- eff_start_date -
- eff_end_date -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction) and 2 (parameter)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_AddParty

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39118); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 3, 39220, 39940); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 39110, 0, 4, 0); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `deleteParty`

```java
public int deleteParty( Table src_table, int row) throws OException
```

This method deletes a row on the tran party table using the sequence number listed on the row of the source table. If the source table is null, this function deletes the party on the tran party table directly using the row number. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- src_table -
- row -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_DeletePartyByRow

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); tp.deleteParty(table, 1); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); table.destroy(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }

### `getPartyTableCopy`

```java
public Table getPartyTableCopy() throws OException
```

This method will return a copy of Tran Party Table stored in this object PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableCopy

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getTranNum`

```java
public int getTranNum() throws OException
```

This method will return the transaction number related to this TRAN_PARTY object PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetTranNum

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; TranParty tp2 = null; int tran_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1)); tp.deleteParty(1); //save to database tran.saveTranParty(); //recreate a new object tp2 = tran.getTranParty(); table = tp2.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByStatus`

```java
public Table getPartyTableByStatus() throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByStatus`

```java
public Table getPartyTableByStatus( TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByStatus`

```java
public Table getPartyTableByStatus( TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on the TRAN_PARTY_STATUS. Party status is an optional parameter. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum.

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByStatus

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByStatus(); table.viewTable(); table.destroy(); table = tp.getPartyTableByStatus(TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByStatus`

```java
public Table getPartyTableByStatus( TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on the TRAN_PARTY_STATUS. Party status is an optional parameter. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByStatus

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByStatus(); table.viewTable(); table.destroy(); table = tp.getPartyTableByStatus(TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByBunit`

```java
public Table getPartyTableByBunit(int bunit) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunit`

```java
public Table getPartyTableByBunit(int bunit, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunit`

```java
public Table getPartyTableByBunit(int bunit, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunit`

```java
public Table getPartyTableByBunit(int bunit, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on the Business Unit Party Id Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByBunit

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunit(20021); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByBunit`

```java
public Table getPartyTableByBunit(int bunit, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on the Business Unit Party Id Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByBunit

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunit(20021); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByLentity`

```java
public Table getPartyTableByLentity(int lentity) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByLentity`

```java
public Table getPartyTableByLentity(int lentity, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByLentity`

```java
public Table getPartyTableByLentity(int lentity, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByLentity`

```java
public Table getPartyTableByLentity(int lentity, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on the Legal Entity Id. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- lentity -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByLentity

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByLentity(20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 38000); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByLentity`

```java
public Table getPartyTableByLentity(int lentity, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on the Legal Entity Id. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- lentity -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByLentity

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByLentity(20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 38000); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByBunitAndLentity`

```java
public Table getPartyTableByBunitAndLentity(int bunit, int lentity) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunitAndLentity`

```java
public Table getPartyTableByBunitAndLentity(int bunit, int lentity, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunitAndLentity`

```java
public Table getPartyTableByBunitAndLentity(int bunit, int lentity, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByBunitAndLentity`

```java
public Table getPartyTableByBunitAndLentity(int bunit, int lentity, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on the Business Unit Party Id and Legal Entity Id. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- lentity -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByBunitAndLentity

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunitAndLentity(20021, 20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByBunitAndLentity`

```java
public Table getPartyTableByBunitAndLentity(int bunit, int lentity, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on the Business Unit Party Id and Legal Entity Id. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- bunit -
- lentity -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByBunitAndLentity

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunitAndLentity(20021, 20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByFunction`

```java
public Table getPartyTableByFunction( PARTY_FUNCTION_TYPE party_function_id) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunction`

```java
public Table getPartyTableByFunction( PARTY_FUNCTION_TYPE party_function_id, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunction`

```java
public Table getPartyTableByFunction( PARTY_FUNCTION_TYPE party_function_id, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunction`

```java
public Table getPartyTableByFunction( PARTY_FUNCTION_TYPE party_function_id, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on Party function in PARTY_FUNCTION_TYPE. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_function_id -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByFunction

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByFunction`

```java
public Table getPartyTableByFunction( PARTY_FUNCTION_TYPE party_function_id, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on Party function in PARTY_FUNCTION_TYPE. Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_function_id -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByFunction

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByRole`

```java
public Table getPartyTableByRole(int party_role_type) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByRole`

```java
public Table getPartyTableByRole(int party_role_type, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByRole`

```java
public Table getPartyTableByRole(int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByRole`

```java
public Table getPartyTableByRole(int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on Party Role Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_role_type -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum.

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByRole

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByRole(Party_role_id); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39220); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByRole`

```java
public Table getPartyTableByRole(int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on Party Role Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_role_type -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByRole

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByRole(Party_role_id); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39220); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByFunctionAndRole`

```java
public Table getPartyTableByFunctionAndRole( PARTY_FUNCTION_TYPE party_function_id, int party_role_type) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunctionAndRole`

```java
public Table getPartyTableByFunctionAndRole( PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int effective_date) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunctionAndRole`

```java
public Table getPartyTableByFunctionAndRole( PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status) throws OException
```

No description documented.

**Throws**
- OException

### `getPartyTableByFunctionAndRole`

```java
public Table getPartyTableByFunctionAndRole( PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status, int source_id) throws OException
```

This method will return a copy of tran party table based on Party Function and Party Role Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_function_id -
- party_role_type -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum.

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByFunctionAndRole

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39200); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `getPartyTableByFunctionAndRole`

```java
public Table getPartyTableByFunctionAndRole( PARTY_FUNCTION_TYPE party_function_id, int party_role_type, int effective_date, TRAN_PARTY_STATUS party_status, int source_id, int source_seq_num) throws OException
```

This method will return a copy of tran party table based on Party Function and Party Role Effective date and party status are optional parameters. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party_function_id -
- party_role_type -
- effective_date -
- party_status -
- source_id - Determines where the party information exists, this is determined by the INS_SOURCE_TYPE enum. Valid values are 4 (transaction), 2 (parameter) and -1 (both)
- source_seq_num - The sequence number of the source party information data

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_GetPartyTableByFunctionAndRole

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39200); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `deleteParty`

```java
public int deleteParty( Table src_table) throws OException
```

This method deletes the row(s) on the tran party table using the sequence number listed in all the rows on the source table. If the source table is null, this function deletes the party on the tran party table directly using the row number. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- src_table -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_DeletePartyByTable

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); tp.deleteParty(table); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); table.destroy(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }

### `deleteParty`

```java
public int deleteParty(int seq_num) throws OException
```

This method deletes a row on the tran party table that has the same input sequence number. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- seq_num -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_DeletePartyBySeqNum

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); tp.deleteParty(6); //tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.saveTranParty(); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }

### `updatePartyTable`

```java
public int updatePartyTable( Table src_table) throws OException
```

This method will update the tran party table based on the values listed on all the rows of the source table. If the seq_num of the input table row is found on the tran_party table, then the values of the row will be updated accordingly. If no row is being found using the seq_num as key, then a new row will be added. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- src_table -

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_UpdatePartyTable

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 4, 39110, 0, 4, 0); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM.toInt(), 1, 20056); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM.toInt(), 1, 0); table.viewTable(); tp.updatePartyTable(table); table.destroy(); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }

### `reset`

```java
public int reset() throws OException
```

This method will reset TRAN_PARTY object using transaction's tran_party_roles_hpa table PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_Reset

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; int tran_num; Table tbl = Table.tableNew(); try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(36289); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.clearPartyTableRows(); tbl = tp.getPartyTableCopy(); tbl.viewTable(); tbl.clearRows(); tp.reset(); tbl = tp.getPartyTableCopy(); tbl.viewTable(); tbl.clearRows(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); tbl.destroy(); } } }

### `clearPartyTableRows`

```java
public int clearPartyTableRows() throws OException
```

This method will clear all rows on TRAN_PARTY's party table PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Returns:** on success OLF_RETURN_SUCCEED

**Throws**
- OException

**AvsFunction:** TRANPARTY_ClearPartyTableRows

**Example:** package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; int tran_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(36291); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.clearPartyTableRows(); //save to database tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); //tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }

### `destroy`

```java
public static void destroy( TranParty party)
```

This method does nothing. Transaction Class will destroy the TranParty object. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SECURITY: no SPECIFIC_CONTEXT: no

**Parameters**
- party -

**AvsFunction:** TRANPARTY_Destroy

## Source examples

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByRole(1); table.viewTable(); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM, table, 1, 20012); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM, 3, 20011); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table tbl = null; int seq_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByRole(1); table.viewTable(); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM, table, 1, 20012); tp.setPartyTableField(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM, 3, 20011); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Settlement"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id); table.viewTable(); table.copyRowAdd(1, table); table.setInt(1, 1, 6); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_PARTY_FUNCTION_COL_NUM.toInt(), 1, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY.toInt()); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_PARTY_ROLE_COL_NUM.toInt(), 1, Party_role_id); table.viewTable(); tp.updatePartyTable(table, 1); table.destroy(); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Settlement"); tp.updatePartyTable(999, 20021, 20022, PARTY_FUNCTION_TYPE.ISSUER_PARTY, Party_role_id); tp.updatePartyTable(2, 20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id , 38000); tp.updatePartyTable(2, 20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 0, 39931, 4, 0); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39118); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 3, 39220, 39940); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 39110, 0, 4); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39118); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 3, 39220, 39940); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id, 39110, 0, 4, 0); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); tp.deleteParty(table, 1); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); table.destroy(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); tp.deleteParty(1); table = tp.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; TranParty tp2 = null; int tran_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1)); tp.deleteParty(1); //save to database tran.saveTranParty(); //recreate a new object tp2 = tran.getTranParty(); table = tp2.getPartyTableCopy(); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByStatus(); table.viewTable(); table.destroy(); table = tp.getPartyTableByStatus(TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunit(20021); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunit(20021, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByLentity(20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 38000); table.viewTable(); table.destroy(); table = tp.getPartyTableByLentity(20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByBunitAndLentity(20021, 20022); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByBunitAndLentity(20021, 20022, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_INACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; //Table searchTable = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39200); table.viewTable(); table.destroy(); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByRole(Party_role_id); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39220); table.viewTable(); table.destroy(); table = tp.getPartyTableByRole(1, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyAccessFuncTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30913); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, 1); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39200); table.viewTable(); table.destroy(); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Credit"); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id, 39931, TRAN_PARTY_STATUS.TRAN_PARTY_ACTIVE); table.viewTable(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); table = tp.getPartyTableByFunction(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY); table.viewTable(); tp.deleteParty(table); tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); table.destroy(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PartyTranProcessTest implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); OConsole.oprint("\n\n*** TP is set to tran num " + tp.getTranNum() + "*****"); tp.deleteParty(6); //tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); tran.saveTranParty(); OConsole.oprint("\n\n*** tran num is now change to " + tran.getTranNum() + "*****"); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; Table table = null; int tran_num; int Party_role_id = -1; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(30915); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); Party_role_id = Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_ROLE_TYPE_TABLE, "Agreement"); tp.addParty(20056, 20055, PARTY_FUNCTION_TYPE.OTC_CLEARING_BROKING_PARTY, Party_role_id); tp.addParty(20021, 20022, PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, 4, 39110, 0, 4, 0); table = tp.getPartyTableByFunctionAndRole(PARTY_FUNCTION_TYPE.CLEARINGHOUSE_PARTY, Party_role_id); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_BUNIT_COL_NUM.toInt(), 1, 20056); table.setInt(TRAN_PARTY_TABLE_COL_NUM.TRAN_PARTY_LENTITY_COL_NUM.toInt(), 1, 0); table.viewTable(); tp.updatePartyTable(table); table.destroy(); table = tp.getPartyTableByStatus(); table.viewTable(); //save to database tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); table.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; int tran_num; Table tbl = Table.tableNew(); try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(36289); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.clearPartyTableRows(); tbl = tp.getPartyTableCopy(); tbl.viewTable(); tbl.clearRows(); tp.reset(); tbl = tp.getPartyTableCopy(); tbl.viewTable(); tbl.clearRows(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); tbl.destroy(); } } }
```

```java
package com.customer.AbTranPartyTest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TranPartytest1 implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = null; TranParty tp = null; int tran_num; try { OConsole.oprint("\n\n*** Start Tran Party Test ***\n"); tran = Transaction.retrieve(36291); tp = tran.getTranParty(); tran_num = tp.getTranNum(); OConsole.oprint("\n\n*** TP is set to tran num " + tran_num + "*****"); tp.clearPartyTableRows(); //save to database tran.insertByStatus(TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED); //tran.saveTranParty(); } catch (Exception e) { Util.exitFail("Error creating Tran Party Object..." + e.toString()); } finally { tran.destroy(); } } }
```

## Provenance

Embedded pages: `TranParty.html`, `TranParty_1.html`
