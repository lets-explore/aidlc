# DBase

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DBase extends java.lang.Object`

No class-level description documented.

## Constructors

### `DBase`

```java
public DBase()
```

No description documented.

## Methods

### `setBCPFlag`

```java
public static int setBCPFlag(int bcp_enum) throws OException
```

Sets the value of the BCP (Bulk Copy Protocol) flag for the default database connection of a specific process (module, engine, ...).Setting this value will change the behavior of underlying APIs that insert data into the database, either enabling or disabling Bulk Copy Protocol operations. This allows BCP to be enabled or disabled from a plugin. For example, it may be desirable to disallow bulk copying when inserting into a table that has row level locking, or to aid in debugging due to more detailed logging when BCP is disabled, etc... MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- bcp_enum - Setting the value to 1 will turn off BCP operations. Setting the value to 2 will enable BCP operations.

**Throws**
- OException

**AvsFunction:** DBASE_SetBCPFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Value == 1 will turn on BCP // Value == 2 will turn off BCP Table user_bcptest; int numrow; user_bcptest= Table.tableNew(); user_bcptest.setTableName( "USER_setBcpTest"); user_bcptest.addCol( "x", COL_TYPE_ENUM.COL_STRING); user_bcptest.addCol( "y", COL_TYPE_ENUM.COL_INT); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "maybe"); user_bcptest.setInt(2, numrow, 3); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "possibly"); user_bcptest.setInt(2, numrow, 4); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "ok"); user_bcptest.setInt(2, numrow, 5); //Turn off BCP. A setting of 2 will do this... int originalBCPsetting = DBase.getBCPFlag(); DBase.setBCPFlag(2); //Let's prove to ourselves that the 2 is set... int currentBCPsetting = DBase.getBCPFlag(); DBUserTable.bcpIn(user_bcptest); //Restore to previous setting DBase.setBCPFlag(originalBCPsetting); //Prove that we restored the setting back to the original currentBCPsetting = DBase.getBCPFlag(); DBase.runSql("select * from USER_setBcpTest"); DBase.createTableOfQueryResults(user_bcptest); user_bcptest.viewTableForDebugging(); user_bcptest.destroy(); } catch (OException e) { Ask.ok(e.getLocalizedMessage()); } } }

### `getBCPFlag`

```java
public static int getBCPFlag() throws OException
```

Gets the value of the BCP (Bulk Copy Protocol) flag for the default database connection of a specific process (module, engine, ...).Setting this value will change the behavior of underlying APIs that insert data into the database, either enabling or disabling Bulk Copy Protocol operations. This allows BCP to be enabled or disabled from a plugin. For example, it may be desirable to disallow bulk copying when inserting into a table that has row level locking, or to aid in debugging due to more detailed logging when BCP is disabled, etc... Getting the value will allow you to save the previously set value so that it can be restored when when changing the BCP values via the setBCPFlag method. MINIMUM_SYSTEM_VERSION: V12

**Throws**
- OException

**AvsFunction:** DBASE_GetBCPFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Value == 1 will turn on BCP // Value == 2 will turn off BCP Table user_bcptest; int numrow; user_bcptest= Table.tableNew(); user_bcptest.setTableName( "USER_setBcpTest"); user_bcptest.addCol( "x", COL_TYPE_ENUM.COL_STRING); user_bcptest.addCol( "y", COL_TYPE_ENUM.COL_INT); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "maybe"); user_bcptest.setInt(2, numrow, 3); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "possibly"); user_bcptest.setInt(2, numrow, 4); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "ok"); user_bcptest.setInt(2, numrow, 5); //Turn off BCP. A setting of 2 will do this... int originalBCPsetting = DBase.getBCPFlag(); DBase.setBCPFlag(2); //Let's prove to ourselves that the 2 is set... int currentBCPsetting = DBase.getBCPFlag(); DBUserTable.bcpIn(user_bcptest); //Restore to previous setting DBase.setBCPFlag(originalBCPsetting); //Prove that we restored the setting back to the original currentBCPsetting = DBase.getBCPFlag(); DBase.runSql("select * from USER_setBcpTest"); DBase.createTableOfQueryResults(user_bcptest); user_bcptest.viewTableForDebugging(); user_bcptest.destroy(); } catch (OException e) { Ask.ok(e.getLocalizedMessage()); } } }

### `getBCPFlagFromEnv`

```java
public static int getBCPFlagFromEnv() throws OException
```

Uses the value of the AB_DB_ALLOW_BCP environment variable to set the value of the BCP (Bulk Copy Protocol) flag of the default database connection of a module or a script engine. If AB_DB_ALLOW_BCP is either unset, or is FALSE, the BCP flag will be set to DB_NO_BCP. If AB_DB_ALLOW_BCP is TRUE, the BCP flag will be set to DB_ALLOW_BCP. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** DBASE_GetBCPFlagFromEnv

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = DBase.getBCPFlagFromEnv(); if (retval == 1){ OConsole.oprint("BCP flag is set on from the environment\n"); } } }

### `getDbType`

```java
public static int getDbType() throws OException
```

Returns the type of the current database. Endur/Findur currently supports Sybase, Oracle, and MS-SQL. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** DBASE_GetDbType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int database_type; database_type = DBase.getDbType(); if (database_type == DBTYPE_ENUM.DBTYPE_SYBASE.toInt()){ OConsole.oprint("You are connected to a Sybase database."); } } }

### `runProc`

```java
public static int runProc(java.lang.String sp_name, Table arg_table) throws OException
```

This function will run a database stored procedure using the arguments specified in the arg_table parameter. The argument table should contain only 1 row. It should contain a column for every argument to the stored procedure. A column should be added using addCol () for each parameter, and should be added with the proper column type to match the argument type of the stored procedure i.e. an int column for an int parameter, a double column for a double parameter, etc~ Functions should be typed in upper case USER_ (e.g.. USER_set_process) to ensure that they are correctly referenced. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). See tableNew () to create storage for an in-memory table. See destroy () to free memory of an in-memory table. See addCol () to add a column to an in-memory table. See TABLE_SetXXXX() functions for setting values into an in-memory table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sp_name - a string containing the name of the stored procedure to run.
- arg_table - a table with 1 row and multiple columns, each column representing a parameter to a stored procedure.

**Throws**
- OException

**AvsFunction:** DBASE_RunProc

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will run the stored procedure tran_get_event_number. // The stored procedure takes 2 arguments, the tran number and the // event type. It will then retrieve the rows into an in-memory // table and will view the table. int retval; Table arg_table, target_table; arg_table= Table.tableNew(); arg_table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg_table.addCol("event_type", COL_TYPE_ENUM.COL_INT); arg_table.addRow(); // The first argument, the tran number arg_table.setInt(1, 1, 22370); // The second argument, the event type arg_table.setInt(2, 1, 2); retval = DBase.runProc("tran_get_event_number", arg_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runProc() failed")); } target_table = Table.tableNew("target_table"); retval = DBase.createTableOfQueryResults(target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); } target_table.viewTable(); arg_table.destroy(); target_table.destroy(); } }

### `createTableOfQueryResults`

```java
public static int createTableOfQueryResults( Table target_table) throws OException
```

This function will create an in-memory table of row results based on a previous query. The target_table must be created with a call to the function tableNew () before being used in createTableOfQueryResults (). See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). See tableNew () to create storage for an in-memory table. See destroy () to free memory of an in-memory table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- target_table - a table that will contain the row results of the previous query.

**Throws**
- OException

**AvsFunction:** DBASE_CreateTableOfQueryResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will select all the records from the ab_tran table and // retrieve them into an in-memory table. It will then display the table, // then destroy the in-memory table. Table target_table; int retval; target_table = Table.tableNew(); retval = DBase.runSql("select * from ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } retval = DBase.createTableOfQueryResults(target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); } target_table.viewTable(); target_table.destroy(); } }

### `runSql`

```java
public static int runSql(java.lang.String sql) throws OException
```

Performs an SQL operation on a database using the default database connection. The SQL string must be a valid string. This means the following keywords must not be used: delete update truncate dbcc drop create select into commit rollback use insert This function should be limited to SQL that is a query of the database. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sql - A string containg the SQL to perform on the database.

**Throws**
- OException

**AvsFunction:** DBASE_RunSql

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This call is required for retrieving the result of DBase.runSql. Table user_mytable; int retval; user_mytable = Table.tableNew(); retval = DBase.runSql("select * from ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } DBase.createTableOfQueryResults(user_mytable); user_mytable.destroy(); } }

### `runQueryWithIdList`

```java
public static int runQueryWithIdList(java.lang.String sql, Table id_list, java.lang.String join_field_name, Table result_table) throws OException
```

This function will run a query against the database, joining the column provided by the join_field_name parameter against the query_result table. The table parameter id_list will contain a list of integers that will be inserted into the query_result table before the query, and is used in the above join. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). tableNew () must be called on the result table before calling runQueryWithIdList () to allocate space for the in-memory table. The sql string must contain a where clause. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sql - A string containing the actual query.
- id_list - A table containing the integer values that will be used to join against the query_result table. The function always uses the first column of the table.
- join_field_name - The name of the field of the table that will be joined against the query_result table.
- result_table - An in-memory table that will contain the results of this query.

**Throws**
- OException

**AvsFunction:** DBASE_RunQueryWithIdList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example will query the header table for all instruments // (ins_num) that are of toolset 11(repo). // It will then join the result of this query against ab_tran // to get all the transaction records. int retval; Table ins_num_table, result_table; retval = DBase.runSql("select ins_num from header where toolset = 11 " + "where reference != '' "); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); return; } ins_num_table = Table.tableNew("ins_num_table"); retval = DBase.createTableOfQueryResults(ins_num_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); ins_num_table.destroy(); return; } ins_num_table.viewTable(); result_table = Table.tableNew("result_table"); retval = DBase.runQueryWithIdList("select * from ab_tran", ins_num_table, "ins_num", result_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runQueryWithIdList()" + "failed")); ins_num_table.destroy(); result_table.destroy(); return; } result_table.viewTable(); ins_num_table.destroy(); result_table.destroy(); } }

### `runSqlFillTable`

```java
public static int runSqlFillTable(java.lang.String sql_str, Table result_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sql_str -
- result_table -

**Throws**
- OException

**AvsFunction:** DBASE_RunSqlFillTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This call is required for retrieving the result of DBase.runSql. Table user_mytable; int retval; user_mytable = Table.tableNew(); retval = DBase.runSqlFillTable("select * from ab_tran", user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSqlFillTable() failed")); } user_mytable.destroy(); } }

### `runProcFillTable`

```java
public static int runProcFillTable(java.lang.String sp_name, Table arg_table, Table result_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sp_name -
- arg_table -
- result_table -

**Throws**
- OException

**AvsFunction:** DBASE_RunProcFillTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will run the stored procedure tran_get_event_number. // The stored procedure takes 2 arguments, the tran number and the // event type. It will then retrieve the rows into an in-memory // table and will view the table. int retval; Table arg_table, target_table; arg_table= Table.tableNew(); arg_table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg_table.addCol("event_type", COL_TYPE_ENUM.COL_INT); arg_table.addRow(); // The first argument, the tran number arg_table.setInt(1, 1, 22370); // The second argument, the event type arg_table.setInt(2, 1, 2); target_table = Table.tableNew("target_table"); retval = DBase.runProcFillTable("tran_get_event_number", arg_table, target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runProcFillTable() failed")); } target_table.viewTable(); arg_table.destroy(); target_table.destroy(); } }

### `fixSqlStr`

```java
public static java.lang.String fixSqlStr(java.lang.String str) throws OException
```

Converts a SQL string to a legal SQL string for Sybase/Informix. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- str - the string variable

**Throws**
- OException

**AvsFunction:** SCRIPT_STR_FixSqlStr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, my_user_id, retval; String tod_str, my_user_name, what, where, from, new_where; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = Ref.getUserName(); my_user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); ab_tran = Table.tableNew(); // Get tran_num, internal contract and internal bunit what = "tran_num, internal_contact, internal_bunit, ins_type"; from = "ab_tran"; where = "tran_status = 3 and trade_flag = 1"; new_where = DBase.fixSqlStr(where); try { if (DBase.getDbType() == DBTYPE_ENUM.DBTYPE_SYBASE.toInt()){ retval = DBaseTable.loadFromDbWithSQL(ab_tran, what, from, new_where); } else { retval = DBaseTable.loadFromDbWithSQL(ab_tran, what, from, where); } } catch (OException exception){ OConsole.oprint("\nError retrieving from database"); } ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); ab_tran.viewTable(); } }

### `getDatabaseName`

```java
public static java.lang.String getDatabaseName() throws OException
```

Get the name of the database schema. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Name of the database

**Throws**
- OException

**AvsFunction:** DBASE_GetDatabaseName

**Example:** // sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table; import com.olf.openjvs.DBase; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getDatabaseName(); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }

### `getServerName`

```java
public static java.lang.String getServerName() throws OException
```

MINIMUM_SYSTEM_VERSION: V24

**Returns:** Returns the database server name (internal/normalized or external). Returns NULL on error.

**Throws**
- OException - No exceptions

**AvsFunction:** DBASE_GetServerNameEx

**Example:** // sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.DBase ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getServerName(); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }

### `getServerName`

```java
public static java.lang.String getServerName(boolean bNormalizedName) throws OException
```

The parameter bNormalizedName when true, lets the function return the internal , normalized version of the server name. Otherwise, the external original form of the name is returned. MINIMUM_SYSTEM_VERSION: V24

**Parameters**
- bNormalizedName - Request the normalized version of the name

**Returns:** Returns the database server name (internal/normalized or external). Returns NULL on error.

**Throws**
- OException - No exceptions

**AvsFunction:** DBASE_GetServerNameEx

**Example:** // sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.DBase ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getServerName(true); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Value == 1 will turn on BCP // Value == 2 will turn off BCP Table user_bcptest; int numrow; user_bcptest= Table.tableNew(); user_bcptest.setTableName( "USER_setBcpTest"); user_bcptest.addCol( "x", COL_TYPE_ENUM.COL_STRING); user_bcptest.addCol( "y", COL_TYPE_ENUM.COL_INT); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "maybe"); user_bcptest.setInt(2, numrow, 3); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "possibly"); user_bcptest.setInt(2, numrow, 4); numrow = user_bcptest.addRow(); user_bcptest.setString(1, numrow, "ok"); user_bcptest.setInt(2, numrow, 5); //Turn off BCP. A setting of 2 will do this... int originalBCPsetting = DBase.getBCPFlag(); DBase.setBCPFlag(2); //Let's prove to ourselves that the 2 is set... int currentBCPsetting = DBase.getBCPFlag(); DBUserTable.bcpIn(user_bcptest); //Restore to previous setting DBase.setBCPFlag(originalBCPsetting); //Prove that we restored the setting back to the original currentBCPsetting = DBase.getBCPFlag(); DBase.runSql("select * from USER_setBcpTest"); DBase.createTableOfQueryResults(user_bcptest); user_bcptest.viewTableForDebugging(); user_bcptest.destroy(); } catch (OException e) { Ask.ok(e.getLocalizedMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = DBase.getBCPFlagFromEnv(); if (retval == 1){ OConsole.oprint("BCP flag is set on from the environment\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int database_type; database_type = DBase.getDbType(); if (database_type == DBTYPE_ENUM.DBTYPE_SYBASE.toInt()){ OConsole.oprint("You are connected to a Sybase database."); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will run the stored procedure tran_get_event_number. // The stored procedure takes 2 arguments, the tran number and the // event type. It will then retrieve the rows into an in-memory // table and will view the table. int retval; Table arg_table, target_table; arg_table= Table.tableNew(); arg_table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg_table.addCol("event_type", COL_TYPE_ENUM.COL_INT); arg_table.addRow(); // The first argument, the tran number arg_table.setInt(1, 1, 22370); // The second argument, the event type arg_table.setInt(2, 1, 2); retval = DBase.runProc("tran_get_event_number", arg_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runProc() failed")); } target_table = Table.tableNew("target_table"); retval = DBase.createTableOfQueryResults(target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); } target_table.viewTable(); arg_table.destroy(); target_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will select all the records from the ab_tran table and // retrieve them into an in-memory table. It will then display the table, // then destroy the in-memory table. Table target_table; int retval; target_table = Table.tableNew(); retval = DBase.runSql("select * from ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } retval = DBase.createTableOfQueryResults(target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); } target_table.viewTable(); target_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This call is required for retrieving the result of DBase.runSql. Table user_mytable; int retval; user_mytable = Table.tableNew(); retval = DBase.runSql("select * from ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } DBase.createTableOfQueryResults(user_mytable); user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This example will query the header table for all instruments // (ins_num) that are of toolset 11(repo). // It will then join the result of this query against ab_tran // to get all the transaction records. int retval; Table ins_num_table, result_table; retval = DBase.runSql("select ins_num from header where toolset = 11 " + "where reference != '' "); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); return; } ins_num_table = Table.tableNew("ins_num_table"); retval = DBase.createTableOfQueryResults(ins_num_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.createTableOfQueryResults() failed")); ins_num_table.destroy(); return; } ins_num_table.viewTable(); result_table = Table.tableNew("result_table"); retval = DBase.runQueryWithIdList("select * from ab_tran", ins_num_table, "ins_num", result_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runQueryWithIdList()" + "failed")); ins_num_table.destroy(); result_table.destroy(); return; } result_table.viewTable(); ins_num_table.destroy(); result_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This call is required for retrieving the result of DBase.runSql. Table user_mytable; int retval; user_mytable = Table.tableNew(); retval = DBase.runSqlFillTable("select * from ab_tran", user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSqlFillTable() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This script will run the stored procedure tran_get_event_number. // The stored procedure takes 2 arguments, the tran number and the // event type. It will then retrieve the rows into an in-memory // table and will view the table. int retval; Table arg_table, target_table; arg_table= Table.tableNew(); arg_table.addCol("tran_num", COL_TYPE_ENUM.COL_INT); arg_table.addCol("event_type", COL_TYPE_ENUM.COL_INT); arg_table.addRow(); // The first argument, the tran number arg_table.setInt(1, 1, 22370); // The second argument, the event type arg_table.setInt(2, 1, 2); target_table = Table.tableNew("target_table"); retval = DBase.runProcFillTable("tran_get_event_number", arg_table, target_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runProcFillTable() failed")); } target_table.viewTable(); arg_table.destroy(); target_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, my_user_id, retval; String tod_str, my_user_name, what, where, from, new_where; Table ab_tran; today = OCalendar.today(); tod_str = OCalendar.formatDateInt(today); my_user_name = Ref.getUserName(); my_user_id = Ref.getValue(SHM_USR_TABLES_ENUM.PERSONNEL_TABLE, my_user_name); ab_tran = Table.tableNew(); // Get tran_num, internal contract and internal bunit what = "tran_num, internal_contact, internal_bunit, ins_type"; from = "ab_tran"; where = "tran_status = 3 and trade_flag = 1"; new_where = DBase.fixSqlStr(where); try { if (DBase.getDbType() == DBTYPE_ENUM.DBTYPE_SYBASE.toInt()){ retval = DBaseTable.loadFromDbWithSQL(ab_tran, what, from, new_where); } else { retval = DBaseTable.loadFromDbWithSQL(ab_tran, what, from, where); } } catch (OException exception){ OConsole.oprint("\nError retrieving from database"); } ab_tran.setColFormatAsRef("ins_type", SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE); ab_tran.viewTable(); } }
```

```java
// sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table; import com.olf.openjvs.DBase; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getDatabaseName(); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }
```

```java
// sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.DBase ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getServerName(); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }
```

```java
// sample code for Java toolkit package com.olf.JavaTkSamples; import com.olf.openjvs.*; import com.olf.openjvs.toolkit.*; import com.olf.openjvs.Table ; import com.olf.openjvs.DBase ; public class SampleMain { public static void main(String[] args) throws OException { try { OLFToolkitAttach javaToolkit = new OLFToolkitAttach(); javaToolkit.attachApp("Java Tookit Sample Main", false); String t = DBase.getServerName(true); System.out.println(t); javaToolkit.detachApp(); } catch (OException e){ e.printStackTrace(); } } }
```

## Provenance

Embedded pages: `DBase.html`, `DBase_1.html`
