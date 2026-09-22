# DBUserTable

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DBUserTable extends java.lang.Object`

No class-level description documented.

## Constructors

### `DBUserTable`

```java
public DBUserTable()
```

No description documented.

## Methods

### `structure`

```java
public static int structure( Table table) throws OException
```

Applies the structure (column names and data types) of a database table to the given table in memory. The database table structure to be copied is specified by the name attribute of the table argument. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that is to be given the structure of a database table. The name attribute of the table specifies the database table structure that is to be copied.

**Throws**
- OException

**AvsFunction:** DBTABLE_Structure

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table_structure, user_table_structure; int retval; table_structure = Table.tableNew(); user_table_structure = Table.tableNew("integer/integer/integer"); // Set the name attribute of the table. This should be the name of the database table table_structure.setTableName("ab_tran"); retval = DBUserTable.structure(user_table_structure); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.structure() failed")); } table_structure.destroy(); user_table_structure.destroy(); } }

### `create`

```java
public static int create( Table table) throws OException
```

Creates the structure of a table in the database from a table in memory. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char In practice, this function is used for test databases. In production code, use of this function may result in user system privilege difficulties. For Sybase, the user must be authorized as 'dbo'. For MSSQL, the user must be authorized as 'sysadmin'. For Oracle, the user must have 'create any table' privilege. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. A valid tablename must have been previously assigned using the function setTableName () i.e., setTableName (a_table, "USER_table"). A valid table starts with the prefix "USER_". See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table variable

**Throws**
- OException

**AvsFunction:** DBTABLE_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); retval = DBUserTable.create(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.create() failed")); } // Now add rows and manipulate the table //... user_mytable.destroy(); } }

### `drop`

```java
public static int drop( Table table) throws OException
```

This function drops the specified USER_table from the database by creating a table in memory and assigning it the name of the USER_table you wish to delete. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. For Sybase, the user must be authorized as 'dbo'. For MSSQL, the user must be authorized as 'sysadmin'. For Oracle, the user must have 'drop any table' privilege. A valid tablename must have been previously assigned using the function setTableName (), i.e., setTableName (a_table, "USER_table"). A valid table starts with the prefix "USER_". Note: Database Level privileges are required to create User Tables. Please speak with your Endur Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table variable

**Throws**
- OException

**AvsFunction:** DBTABLE_Drop

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.drop(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.drop() failed")); } user_mytable.destroy(); } }

### `insert`

```java
public static int insert( Table table) throws OException
```

Inserts rows of data from a table in memory into a user table in the database (i.e. a database table prefixed with USER_ ). The name attribute of the memory table is used to specify the database table that is to be updated. The memory table must have the same number of columns and be in the same order as the database table. Note, however, that Table grouping and re-sorting will have to be reapplied once the data is retrieved from the database. The "order" in which data is stored in the database is completely independent of the order in which it is inserted. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Currently, if the table to be inserted contains (one or more) date fields with a null value, the insertion will not be executed. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that contains the rows of data to be inserted into a database user table. The name attribute of the table specifies the user table that is to be updated.

**Throws**
- OException

**AvsFunction:** DBTABLE_Insert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following table insert 2 rows into the USER_mytable database table. Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 457); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.insert(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.insert() failed")); } user_mytable.destroy(); } }

### `update`

```java
public static int update( Table table) throws OException
```

The function updates a database table by building and executing an SQL statements based on the properties of the memory table passed to it. It will build an SQL statement for each row in the memory table. The SQL statement has the format: UPDATE <table name> SET <column 1> = <value 1> ..... <column n> = <value n> WHERE <grouped column 1> = <grouped column 1 value> ..... AND <grouped column n> = <grouped column n value> Where <table name> is the name of the memory table <column 1> is the name of the first column in the memory table. <column n> is the name of the last column in the memory table (a value will be set for every column in the table). <value 1> is the value for column 1 for the current row (a separate update statement is generated for each row). <value n> is the value for column n for the current row <grouped column 1> is the name of the grouped column with the highest sort order (i.e.: sort order = 1). <grouped column n> is the name of the grouped column with the lowest sort order. <grouped column 1 value> is the value for grouped column 1 for the current row. <grouped column n value> is the value for grouped column n for the current row. Note: A separate Update statement is generated for each row of the memory table. Columns that have been grouped are used to build the Where clause. The function requires that at least one column be grouped. If there is no grouping the function will fail. dbRetrieveErrorInfo will get back an appropriate message for the error code. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char For indexed database tables, the memory table grouping must include all of the primary key columns. See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table in memory that contains the columns, values, and grouped columns used to generate an SQL statement to update a database user table. The name attribute of the table specifies the database user table that is to be updated.

**Throws**
- OException

**AvsFunction:** DBTABLE_Update

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // the same as the DB table name. int iRC; Table tUserTable = Util.NULL_TABLE; // Create table structure tUserTable.addCol("string_value", COL_TYPE_ENUM.COL_STRING); tUserTable.addCol("id", COL_TYPE_ENUM.COL_INT); tUserTable.addCol("double_value", COL_TYPE_ENUM.COL_DOUBLE); // Add data to table tUserTable.setString("string_value", 1, "Five Hundred"); tUserTable.setInt("id", 1, 500); tUserTable.setDouble("double_value", 1, 500.0); tUserTable.setString("string_value", 2, "Six Hundred"); tUserTable.setInt("id", 2, 600); tUserTable.setDouble("double_value", 2, 600.0); // Add grouping tUserTable.group("id"); // Update database table iRC = DBUserTable.update (tUserTable); if (iRC != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo (iRC, "DBUserTable.saveUserTable () failed")) } // Clean up tUserTable.viewTable(); tUserTable.destroy(); } }

### `bcpIn`

```java
public static int bcpIn( Table table) throws OException
```

Inserts rows of data from a table in memory into a user table in the database (i.e. a database table prefixed with USER_ ) using the bulk copy method. The rows to be inserted are given in the table argument. The database user table to be updated is specified by the name attribute of the table argument. The table must have all of the columns that the database table has and in the same order. The database user table must have an index. The functionality is similar to insert except that in some cases, using the bulk copy method may be faster. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char In the referenced user table, there is a limit of 100 columns (this function is not usable on tables greater than 100 columns). This function is not applicable in Oracle databases. On Sybase, if you do not have an index on the table, you will get the message: 'You cannot run the non-logged version of bulk copy in this database. Please check with the DBO.' Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that contains the rows of data to be inserted into a database user table. The name attribute of the table specifies the user table that is to be updated.

**Throws**
- OException

**AvsFunction:** DBTABLE_BcpIn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow, retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpIn(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpIn() failed")); } user_mytable.destroy(); } }

### `bcpInWithFill`

```java
public static int bcpInWithFill( Table table) throws OException
```

Inserts rows of data from a table in memory into a user table in the database (i.e. a database table prefixed with USER_ ) using the bulk copy method. The rows to be inserted are given in the table argument. The database user table to be updated is specified by the name attribute of the table argument. Every column in the in-memory table must exist in the database table. Every column in the database table need not exist in the in-memory table. These columns will be populated with NULLs. This differs from the bcpIn () function in which the in-memory table must exactly match the database table. For Sybase, the database user table must have an index. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char The table name must be prefixed with USER_. On Sybase, if you do not have an index on the table, you will get the message: 'You cannot run the non-logged version of bulk copy in this database. Please check with the DBO.' See setTableName for details on setting the name attribute of a table in memory. See bcpInTempDb for details on inserting into a database table that does not have an index for Sybase. See DBTABLE_BcpInOtherDb for details on inserting into a database table that resides in a different database. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). Note: Database Level privileges are required to create User Tables. Please speak with your Endur Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that contains the rows of data to be inserted into a database user table. The name attribute of the table specifies the user table that is to be updated.

**Throws**
- OException

**AvsFunction:** DBTABLE_BcpInWithFill

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpInWithFill(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpInWithFill() failed")); } user_mytable.destroy(); } }

### `bcpInTempDb`

```java
public static int bcpInTempDb( Table table) throws OException
```

Inserts rows of data into a user table in the database(i.e. a database table prefixed with USER_ ) using the bulk copy method. The rows to be inserted are given in the table argument. The database user table to be updated is specified by the name attribute of the table argument. The table must have all of the columns that the database table has and in the same order. The database user table does not have to have an index. The functionality is similar to insert except that in some cases, using the bulk copy method may be faster. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char bcpInTempDb is exactly the same as DBTABLE__BcpIn except for the fact that bcpInTempDb is to be used for SYBASE only. In addition, this function, when used, does not require an index in the targeted database table. For instance, the data is initially inserted into a temporary database prior to being inserted into the targeted database table. See setTableName for details on setting the name attribute of a table in memory. See bcpIn for details on inserting into a database table that has an index. See DBTABLE_BcpInOtherDb for details on inserting into a database table that resides in different database. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). Note: Database Level privileges are required to create User Tables. Please speak with your Endur Database Administrator for details. This function is not applicable in Oracle databases prior to V52. Consider using saveUserTable . For MSSQL and Oracle, data is inserted directly into the target table. In this way, it behaves just like bcpIn (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that contains the rows of data to be inserted into a database user table. The name attribute of the table specifies the user table that is to be updated.

**Throws**
- OException

**AvsFunction:** DBTABLE_BcpInTempDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpInTempDb(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpInTempDb() failed")); } user_mytable.destroy(); } }

### `delete`

```java
public static int delete( Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** DBTABLE_Delete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, emptyT; int retval; t = Table.tableNew("user_me"); t.addCol("status", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, "new"); emptyT = Table.tableNew("user_me"); retval = DBUserTable.delete(t);// this deletes 'new' status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } t.destroy(); emptyT.destroy(); Util.exitSucceed(); } }

### `delete`

```java
public static int delete( Table table, Table existsTable) throws OException
```

This function will delete rows from the specified USER_ .table in the database based on a memory table that was passed in as an argument. The name of the in-memory table will be the name of the table in the delete statement. Each column in the in-memory table will be a member of the where clause. Each row in this table creates one delete statement. Optionally an additional table -'existsTable' - can be passed in . This table would be used to generate an exists clause in the Delete Sql statement. This table has to have 1 col of type int and a name that matches the DB column name and should have at least 1 row. Since only 1 exists statement is generated for all the values in the table, this helps to speed up the delete action. This existsTable can be used by itself, if your delete can be qualified using only 1 int col. However, the first argument table needs to have the matching name, but with no cols and no rows. The table parameter passed to the function is used to build a SQL delete statement. User should be aware of the method by which columns of double and datetime datatypes are passed. For a column of datatype double rounding differences between a user's machine and the database Server machine will cause rows not to be deleted. For example if you try and delete a row where the target value is stored as 0.5678934564 on your PC, but the database has the value stored as 0.56789345636 the delete will not occur. For a column of datatype datetime the differences between the way datetimes are stored on the local machine and the server will cause rows not to be deleted. TIP: If you want to delete multiple rows using the function, and you can identify a field unique to just those rows then you can pass a table containing just that field (column). For example, if you want to delete all rows from a table where the sample_date field = "1-Jan-2004", then you can pass a table containing just one column called sample_date with just one row containing the value "1-Jan-2004". The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char In V7.0 and above, the function (OpenJVS only) delete can either take one or two tables as parameters performing slightly different actions in each case. See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. Security: user needs access to the user table. This is on a table by table basis. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - This is a memory table, whose name should match a valid USER_ table in the db.
- existsTable - This is an optional memory table with the following rules: The rules are as follows : 1. The 'table' argument needs to have the same name as a valid user table name. 2. The user needs security access to delete user tables 3. The 'table' could be empty with no cols and no rows ( the existsTable cannot be empty), in which case one delete statement would be generated with an exists clause only. 4. If the existsTable is empty, then the 'table' needs to have columns and rows, in which case , One delete statement per row would be generated using the cols of table. 5. If both 'table', 'existsTable' are not empty , then one delete statement would be generated per row in 'table'(using cols of table) and appended by exists statement (using existsTable). 6. Both cannot be empty. 7. The existsTable should have only ONE column with the colname matching one of user table columns and it has to be COL_TYPE_ENUM.COL_INT and have at least 1 row.

**Throws**
- OException

**AvsFunction:** DBTABLE_Delete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, existsT, emptyT; int retval; t = Table.tableNew("user_me"); t.addCol("status", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, "new"); existsT = Table.tableNew("table for exists clause"); existsT.addCol("tran_num", COL_TYPE_ENUM.COL_INT); existsT.addNumRows(4); existsT.setInt(1, 1, 20001); existsT.setInt(1, 2, 20002); existsT.setInt(1, 3, 20003); existsT.setInt(1, 4, 20004); emptyT = Table.tableNew("user_me"); retval = DBUserTable.delete(t, existsT);// this deletes 'new' status but only for the 4 tran_nums specified if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } retval = DBUserTable.delete(emptyT, existsT);// this deletes the 4 tran_nums for all status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } retval = DBUserTable.delete(t); // this deletes all 'new' status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } t.destroy(); existsT.destroy(); emptyT.destroy(); Util.exitSucceed(); } }

### `clear`

```java
public static int clear( Table table) throws OException
```

Clears all data rows in a database user table (i.e. a database table prefixed with USER_ ). The database user table to be cleared is specified by the name attribute of the table argument. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory corresponding to the database user table that is to be cleared. The name attribute of the table specifies the user table that is to be cleared.

**Throws**
- OException

**AvsFunction:** DBTABLE_Clear

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In the following example, a database table called USER_mytable should exist. Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.clear(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.clear() failed")); } user_mytable.destroy(); } }

### `load`

```java
public static int load( Table table) throws OException
```

Loads all data rows from a database user table (i.e. a database table prefixed with USER_ ) into a table in memory. The database user table from which to load data is specified by the name attribute of the table argument. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in which to load data from a database user table. The name attribute of the table specifies the user table from which data is to be loaded.

**Throws**
- OException

**AvsFunction:** DBTABLE_Load

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example will load a database table into an 'in memory' table. Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.load(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.load() failed")); } user_mytable.viewTable(); user_mytable.destroy(); } }

### `list`

```java
public static int list( Table table, java.lang.String prefix) throws OException
```

Returns a table with a list of all database tables that are prefixed with the given character string. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table in memory that is to receive the list of database tables.
- prefix - The prefix for which a list of database tables is to be returned.

**Throws**
- OException

**AvsFunction:** DBTABLE_List

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table_list; int retval; table_list= Table.tableNew(); retval = DBUserTable.list(table_list, "ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.list() failed")); } // Lets look at the list table_list.printTable(); table_list.destroy(); } }

### `dbRetrieveErrorInfo`

```java
public static java.lang.String dbRetrieveErrorInfo(int retval, java.lang.String app_msg) throws OException
```

This function will retrieve a string from the database connection containing error information. Thus function should be called when anything other than OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned from a database operation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- retval - The return value of the previous database call.
- app_msg - Text of a string to be prepended to the database error message. Use this parameter to prepend an application message

**Throws**
- OException

**AvsFunction:** SCRIPT_DB_RetrieveErrorInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = DBase.runSql("select * from THIS_TABLE_DOES_NOT_EXIST"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } // The console output using Sybase for this example is: // DBase.runSql() failed // Fatal Database Error: // Unknown Database Error (208) // THIS_TABLE_DOES_NOT_EXIST not found. Specify owner.objectname or use // sp_help to check whether the object exists (sp_help may produce lots of // output). } }

### `userTableIsValid`

```java
public static int userTableIsValid(java.lang.String user_table_name) throws OException
```

Determines if a table with the given name exists in the database. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char Note: Database Level privileges are required to create User Tables. Please speak with your System Database Administrator for details. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_table_name - The name of the database table that is to be checked for existence.

**Throws**
- OException

**AvsFunction:** DBTABLE_UserTableIsValid

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (DBUserTable.userTableIsValid("USER_mytable") == 1){ OConsole.oprint("USER_mytable exists.\n"); } else { OConsole.oprint("USER_mytable does not exist.\n"); } } }

### `saveUserTable`

```java
public static int saveUserTable( Table user_table, int use_bcp) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_table -
- use_bcp -

**Throws**
- OException

**AvsFunction:** DBTABLE_SaveUserTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }

### `saveUserTable`

```java
public static int saveUserTable( Table user_table, int use_bcp, int clear_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_table -
- use_bcp -
- clear_table -

**Throws**
- OException

**AvsFunction:** DBTABLE_SaveUserTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }

### `saveUserTable`

```java
public static int saveUserTable( Table user_table, int use_bcp, int clear_table, int drop_table) throws OException
```

This function will insert data provided in the user_table argument into a database user table (i.e. a database table prefixed with USER_). The name attribute of the user_table argument specifies the name of the database table to be saved. If the user table does not already exist in the database, it will be created, provided the user has the correct privileges. If the user table already exists in the database, it will be dropped and recreated if the drop_table parameter is set to one(1). If the user table already exists in the database and the clear_table parameter is set to one(1), the database table will be cleared before the insertion of data. If the use_bcp flag is set to one (1), the bulk copy utility is used to insert the data. If it is set to zero (0), regular row inserts are used. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char See setTableName for details on setting the name attribute of a table in memory. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user_table - A pointer to the table in memory containing the data that is to be saved in a database user table. The name attribute of the table must be set to the name of the user table that is to be updated.
- use_bcp - A flag to indicate whether or not to use the bulk copy utility. One (1) indicates the bulk copy utility is to be used. Zero (0) indicates that regular row inserts are to be used.
- clear_table - If the database table already exists and this parameter is set to one(1), clear the table before inserting the new data.
- drop_table - If the database table already exists and this parameter is set to one(1), drop the table and re-create it before inserting the new data.

**Throws**
- OException

**AvsFunction:** DBTABLE_SaveUserTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1, 0, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }

### `getAccess`

```java
public static int getAccess(java.lang.String userTableName, int accessType) throws OException
```

Retrieves security group id allowed to modify user table. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char GUI: Admin Mgr | Security/Sys Admin | Extension Security MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- userTableName - user table name should be prefixed with valid prefix (eg "USER_").
- accessType - int , either ExtensionSecurityAccessType.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION or ExtensionSecurityAccessType.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT to retrieve, respectively, application or script security group id

**Throws**
- OException

**AvsFunction:** DBTABLE_GetAccess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt())); OConsole.oprint(DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt())); } }

### `setAccess`

```java
public static int setAccess(java.lang.String userTableName, int accessType, int securityGroupId) throws OException
```

Sets security group id allowed to modify user table. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char Security Privilege ADMIN_MGR_EXTENSION_SECURITY = 3005 is necessary to use this function. GUI: Admin Mgr | Security/Sys Admin | Extension Security MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- userTableName - user table name should be prefixed with valid prefix (eg "USER_").
- accessType - int , either ExtensionSecurityAccessType.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION or ExtensionSecurityAccessType.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT to set, respectively, appilcation or script security group id
- securityGroupId - int , security group id allowed to modify user table or ExtensionSecurityGroupId.EXTENSION_SECURITY_GROUP_ID_NONE

**Throws**
- OException

**AvsFunction:** DBTABLE_SetAccess

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DBUserTable.setAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt(), EXTENSIONSECURITYGROUPID.EXTENSION_SECURITY_GROUP_ID_NONE.toInt()); DBUserTable.setAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt(), EXTENSIONSECURITYGROUPID.EXTENSION_SECURITY_GROUP_ID_NONE.toInt()); } }

### `getAccessSecurityGroups`

```java
public static Table getAccessSecurityGroups(java.lang.String userTableName, int accessType) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- userTableName -
- accessType -

**Throws**
- OException

**AvsFunction:** DBTABLE_GetAccessSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table secGroupIdTable; int secGroupId; secGroupIdTable = DBUserTable.getAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt()); secGroupId = DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt()); } }

### `setAccessSecurityGroups`

```java
public static int setAccessSecurityGroups(java.lang.String userTableName, int accessType, Table securityGroups) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- userTableName -
- accessType -
- securityGroups -

**Throws**
- OException

**AvsFunction:** DBTABLE_SetAccessSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table app_grp_sec_table, script_grp_sec_table; int numrow, retval; SQLHandle sqlHandle = DBMaint.ssqlNew(); app_grp_sec_table = Table.tableNew(); script_grp_sec_table = Table.tableNew(); app_grp_sec_table.addCol("security_group_id", COL_TYPE_ENUM.COL_INT); script_grp_sec_table.addCol("security_group_id", COL_TYPE_ENUM.COL_INT); // Insert some data into the table numrow = app_grp_sec_table.addRow(); app_grp_sec_table.setInt(1, numrow, 20005); numrow = app_grp_sec_table.addRow(); app_grp_sec_table.setInt(1, numrow, 2); numrow = script_grp_sec_table.addRow(); script_grp_sec_table.setInt(1, numrow,1); script_grp_sec_table.setInt(1, numrow,20002 ); retval = DBUserTable.setAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt(), app_grp_sec_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBMaint.retrieveErrorInfo(sqlHandle, retval, "DBTABLE_SetAccessSecurityGroups() failed")); } app_grp_sec_table.destroy(); retval = DBUserTable.setAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt(), script_grp_sec_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBMaint.retrieveErrorInfo(sqlHandle, retval, "DBTABLE_SetAccessSecurityGroups() failed")); } script_grp_sec_table.destroy(); } }

### `clearAllAccess`

```java
public static int clearAllAccess(java.lang.String userTableName) throws OException
```

Clears all security settings for user table. The following is a list of supported table types per Database for the "USER_" table definitions. The current information is valid for V7.0 and above. ORACLE/SYBASE/Sql Server integer/integer/integer varchar2/varchar/varchar double precision/float/float smallint/tinyint/tinyint date/datetime/datetime smallint/smallint/smallint blob/image/image clob/text/text clob/text/text integer/numeric(16,0)/numeric(16,0) char/char/char MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- userTableName - user table name should be prefixed with valid prefix (eg "USER_")

**Throws**
- OException

**AvsFunction:** DBTABLE_ClearAllAccess

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DBUserTable.clearAllAccess("USER_FRENCH_INDEX"); } }

### `getUniqueId`

```java
public static int getUniqueId() throws OException
```

Gets a unique id from the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** DBTABLE_GetUniqueId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique_id; unique_id = DBUserTable.getUniqueId(); Ask.ok("The unique id returned from the database is " + unique_id); Util.exitSucceed(); } }

### `saveMultipleUserTables`

```java
public static int saveMultipleUserTables( Table batch_user_table) throws OException
```

Wraps the save operation of several memory tables to User Tables in the Database within a single transaction. Any error will rollback the database transaction. The function expects the first column to be a table column that must a nested memory table. The second column must contain an integer (0 or1) indicating if BCP employed for insert operations. Each nested memory table must use group columns to indicate key columns, and at least one must be defined. Each nested memory table must have a column named "modify_type" indicating the save operation for each row and must contain an integer with one of the following values: DBTABLE_STATE_TYPE.DBTABLE_STATE_NO_CHANGE = 0 DBTABLE_STATE_TYPE.DBTABLE_STATE_DELETE = 1 DBTABLE_STATE_TYPE.DBTABLE_STATE_UPDATE = 2 DBTABLE_STATE_TYPE. DBTABLE_STATE_INSERT = 3 MINIMUM_SYSTEM_VERSION: V11 SECURITY: Requires Security Privilege 2910.

**Parameters**
- batch_user_table -

**Returns:** OLF_RETURN_APP_FAILURE on failure OLF_RETURN_SUCCEED on success

**Throws**
- OException - An OException is thrown upon errors.

**AvsFunction:** DBTABLE_SaveMultipleUserTables

**Example:** package com.customer.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DBUserTable; public class TestScript implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table user_mytable1; Table user_mytable2; String d1 = "user_test1"; String d2 = "user_test2"; Table supertable; int retval; int row; // assumes these two tables exist in the database user_mytable1 = Table.tableNew(d1); retval = DBUserTable.load(user_mytable1); user_mytable2 = Table.tableNew(d2); retval = DBUserTable.load(user_mytable2); user_mytable1.addCol("modify_type",COL_TYPE_ENUM.COL_INT); row=user_mytable1.addRow(); user_mytable1.setInt("modify_type",row,DBTABLE_STATE_ENUM.DBTABLE_STATE_INSERT.toInt()); // new row, 3 = insert user_mytable1.setInt(1, row, 337); // 1st col, row, id = 337 user_mytable1.setString(2, row, "NewName"); // 2nd col, row, new name user_mytable1.setString(3, row, "NewOrg"); // 3rd col, row, new name user_mytable1.setInt("modify_type",3,DBTABLE_STATE_ENUM.DBTABLE_STATE_DELETE.toInt()); // 3rd row, modify type is 1 = delete user_mytable1.clearGroupBy(); user_mytable1.addGroupBy(1); user_mytable1.groupBy(); user_mytable2.addCol("modify_type",COL_TYPE_ENUM.COL_INT); user_mytable2.setString(3, 3, "SomeName"); // 3rd col, 3rd row, new name user_mytable2.setInt("modify_type",3,DBTABLE_STATE_ENUM.DBTABLE_STATE_UPDATE.toInt()); // 3rd row, modify type is 2 = update row=user_mytable2.addRow(); user_mytable2.setInt("modify_type",row,DBTABLE_STATE_ENUM.DBTABLE_STATE_INSERT.toInt()); // row, 3 = insert user_mytable2.setInt(1, row, 444); // 1st col, row, new id = 444 user_mytable2.setString(2, row, "DifferentName"); // 2nd col, row, new name user_mytable2.setString(3, row, "DifferentName"); // 3rd col, row, new name user_mytable2.clearGroupBy(); user_mytable2.addGroupBy(1); user_mytable2.groupBy(); supertable= Table.tableNew("Super"); supertable.addCol("table", COL_TYPE_ENUM.COL_TABLE); supertable.addCol("bcp_flag", COL_TYPE_ENUM.COL_INT); supertable.addRow(); supertable.addRow(); supertable.setTable(1, 1, user_mytable1); supertable.setInt(2,1,1); // bcp on supertable.setTable(1, 2, user_mytable2); supertable.setInt(2,2,0); // bcp off retval = DBUserTable.saveMultipleUserTables(supertable); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table_structure, user_table_structure; int retval; table_structure = Table.tableNew(); user_table_structure = Table.tableNew("integer/integer/integer"); // Set the name attribute of the table. This should be the name of the database table table_structure.setTableName("ab_tran"); retval = DBUserTable.structure(user_table_structure); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.structure() failed")); } table_structure.destroy(); user_table_structure.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); retval = DBUserTable.create(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.create() failed")); } // Now add rows and manipulate the table //... user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.drop(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.drop() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //The following table insert 2 rows into the USER_mytable database table. Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 457); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.insert(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.insert() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // the same as the DB table name. int iRC; Table tUserTable = Util.NULL_TABLE; // Create table structure tUserTable.addCol("string_value", COL_TYPE_ENUM.COL_STRING); tUserTable.addCol("id", COL_TYPE_ENUM.COL_INT); tUserTable.addCol("double_value", COL_TYPE_ENUM.COL_DOUBLE); // Add data to table tUserTable.setString("string_value", 1, "Five Hundred"); tUserTable.setInt("id", 1, 500); tUserTable.setDouble("double_value", 1, 500.0); tUserTable.setString("string_value", 2, "Six Hundred"); tUserTable.setInt("id", 2, 600); tUserTable.setDouble("double_value", 2, 600.0); // Add grouping tUserTable.group("id"); // Update database table iRC = DBUserTable.update (tUserTable); if (iRC != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo (iRC, "DBUserTable.saveUserTable () failed")) } // Clean up tUserTable.viewTable(); tUserTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow, retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpIn(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpIn() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpInWithFill(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpInWithFill() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // In the following example, a database table called USER_mytable should exist with // 2 columns, col_int as an integer, and col_string as a String. Correct permissions // should also be set on the table to allow inserts. An index should also exist on // the table if the database is Sybase. Table user_mytable; int numrow; int retval; user_mytable = Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); numrow = user_mytable.addRow(); // Insert some data into the table user_mytable.setInt("col_int", numrow, 456); user_mytable.setString("col_string", numrow, "a String value"); retval = DBUserTable.bcpInTempDb(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.bcpInTempDb() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, emptyT; int retval; t = Table.tableNew("user_me"); t.addCol("status", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, "new"); emptyT = Table.tableNew("user_me"); retval = DBUserTable.delete(t);// this deletes 'new' status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } t.destroy(); emptyT.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, existsT, emptyT; int retval; t = Table.tableNew("user_me"); t.addCol("status", COL_TYPE_ENUM.COL_STRING); t.addRow(); t.setString(1, 1, "new"); existsT = Table.tableNew("table for exists clause"); existsT.addCol("tran_num", COL_TYPE_ENUM.COL_INT); existsT.addNumRows(4); existsT.setInt(1, 1, 20001); existsT.setInt(1, 2, 20002); existsT.setInt(1, 3, 20003); existsT.setInt(1, 4, 20004); emptyT = Table.tableNew("user_me"); retval = DBUserTable.delete(t, existsT);// this deletes 'new' status but only for the 4 tran_nums specified if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } retval = DBUserTable.delete(emptyT, existsT);// this deletes the 4 tran_nums for all status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } retval = DBUserTable.delete(t); // this deletes all 'new' status if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failure Deleting Rows in user_me\n"); } t.destroy(); existsT.destroy(); emptyT.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //In the following example, a database table called USER_mytable should exist. Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.clear(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.clear() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example will load a database table into an 'in memory' table. Table user_mytable; int retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); retval = DBUserTable.load(user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.load() failed")); } user_mytable.viewTable(); user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table_list; int retval; table_list= Table.tableNew(); retval = DBUserTable.list(table_list, "ab_tran"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.list() failed")); } // Lets look at the list table_list.printTable(); table_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = DBase.runSql("select * from THIS_TABLE_DOES_NOT_EXIST"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBase.runSql() failed")); } // The console output using Sybase for this example is: // DBase.runSql() failed // Fatal Database Error: // Unknown Database Error (208) // THIS_TABLE_DOES_NOT_EXIST not found. Specify owner.objectname or use // sp_help to check whether the object exists (sp_help may produce lots of // output). } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (DBUserTable.userTableIsValid("USER_mytable") == 1){ OConsole.oprint("USER_mytable exists.\n"); } else { OConsole.oprint("USER_mytable does not exist.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table user_mytable; int numrow, retval; user_mytable= Table.tableNew(); // Set the name attribute of the table. This should be the name of the database table user_mytable.setTableName("USER_mytable"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); // Insert some data into the table numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 500); user_mytable.setString("col_string", numrow, "a String value"); numrow = user_mytable.addRow(); user_mytable.setInt("col_int", numrow, 501); user_mytable.setString("col_string", numrow, "another String value"); retval = DBUserTable.saveUserTable(user_mytable, 1, 0, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint (DBUserTable.dbRetrieveErrorInfo(retval, "DBUserTable.saveUserTable() failed")); } user_mytable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint(DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt())); OConsole.oprint(DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt())); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DBUserTable.setAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt(), EXTENSIONSECURITYGROUPID.EXTENSION_SECURITY_GROUP_ID_NONE.toInt()); DBUserTable.setAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt(), EXTENSIONSECURITYGROUPID.EXTENSION_SECURITY_GROUP_ID_NONE.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table secGroupIdTable; int secGroupId; secGroupIdTable = DBUserTable.getAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt()); secGroupId = DBUserTable.getAccess("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table app_grp_sec_table, script_grp_sec_table; int numrow, retval; SQLHandle sqlHandle = DBMaint.ssqlNew(); app_grp_sec_table = Table.tableNew(); script_grp_sec_table = Table.tableNew(); app_grp_sec_table.addCol("security_group_id", COL_TYPE_ENUM.COL_INT); script_grp_sec_table.addCol("security_group_id", COL_TYPE_ENUM.COL_INT); // Insert some data into the table numrow = app_grp_sec_table.addRow(); app_grp_sec_table.setInt(1, numrow, 20005); numrow = app_grp_sec_table.addRow(); app_grp_sec_table.setInt(1, numrow, 2); numrow = script_grp_sec_table.addRow(); script_grp_sec_table.setInt(1, numrow,1); script_grp_sec_table.setInt(1, numrow,20002 ); retval = DBUserTable.setAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_APPLICATION.toInt(), app_grp_sec_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBMaint.retrieveErrorInfo(sqlHandle, retval, "DBTABLE_SetAccessSecurityGroups() failed")); } app_grp_sec_table.destroy(); retval = DBUserTable.setAccessSecurityGroups("USER_FRENCH_INDEX", EXTENSIONSECURITYACCESSTYPE.EXTENSION_SECURITY_ACCESS_TYPE_SCRIPT.toInt(), script_grp_sec_table); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBMaint.retrieveErrorInfo(sqlHandle, retval, "DBTABLE_SetAccessSecurityGroups() failed")); } script_grp_sec_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { DBUserTable.clearAllAccess("USER_FRENCH_INDEX"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int unique_id; unique_id = DBUserTable.getUniqueId(); Ask.ok("The unique id returned from the database is " + unique_id); Util.exitSucceed(); } }
```

```java
package com.customer.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.DBUserTable; public class TestScript implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table user_mytable1; Table user_mytable2; String d1 = "user_test1"; String d2 = "user_test2"; Table supertable; int retval; int row; // assumes these two tables exist in the database user_mytable1 = Table.tableNew(d1); retval = DBUserTable.load(user_mytable1); user_mytable2 = Table.tableNew(d2); retval = DBUserTable.load(user_mytable2); user_mytable1.addCol("modify_type",COL_TYPE_ENUM.COL_INT); row=user_mytable1.addRow(); user_mytable1.setInt("modify_type",row,DBTABLE_STATE_ENUM.DBTABLE_STATE_INSERT.toInt()); // new row, 3 = insert user_mytable1.setInt(1, row, 337); // 1st col, row, id = 337 user_mytable1.setString(2, row, "NewName"); // 2nd col, row, new name user_mytable1.setString(3, row, "NewOrg"); // 3rd col, row, new name user_mytable1.setInt("modify_type",3,DBTABLE_STATE_ENUM.DBTABLE_STATE_DELETE.toInt()); // 3rd row, modify type is 1 = delete user_mytable1.clearGroupBy(); user_mytable1.addGroupBy(1); user_mytable1.groupBy(); user_mytable2.addCol("modify_type",COL_TYPE_ENUM.COL_INT); user_mytable2.setString(3, 3, "SomeName"); // 3rd col, 3rd row, new name user_mytable2.setInt("modify_type",3,DBTABLE_STATE_ENUM.DBTABLE_STATE_UPDATE.toInt()); // 3rd row, modify type is 2 = update row=user_mytable2.addRow(); user_mytable2.setInt("modify_type",row,DBTABLE_STATE_ENUM.DBTABLE_STATE_INSERT.toInt()); // row, 3 = insert user_mytable2.setInt(1, row, 444); // 1st col, row, new id = 444 user_mytable2.setString(2, row, "DifferentName"); // 2nd col, row, new name user_mytable2.setString(3, row, "DifferentName"); // 3rd col, row, new name user_mytable2.clearGroupBy(); user_mytable2.addGroupBy(1); user_mytable2.groupBy(); supertable= Table.tableNew("Super"); supertable.addCol("table", COL_TYPE_ENUM.COL_TABLE); supertable.addCol("bcp_flag", COL_TYPE_ENUM.COL_INT); supertable.addRow(); supertable.addRow(); supertable.setTable(1, 1, user_mytable1); supertable.setInt(2,1,1); // bcp on supertable.setTable(1, 2, user_mytable2); supertable.setInt(2,2,0); // bcp off retval = DBUserTable.saveMultipleUserTables(supertable); } }
```

## Provenance

Embedded pages: `DBUserTable.html`, `DBUserTable_1.html`
