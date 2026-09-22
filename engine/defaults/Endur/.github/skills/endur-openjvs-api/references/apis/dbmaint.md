# DBMaint

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DBMaint extends java.lang.Object`

The DBMaint class allows you to make new database connections to the current database or external databases. It is useful for integrating with external systems. Miscellaneous Notes: - Methods in the DBMaint class require the security privilege DBMAINT_UNLIMITED_ACCESS - This class should not be used to insert/update/delete any non-USER_xxx tables i.e. OLF application tables and should not be used to call OLF delivered stored procedures. It is meant for select access of OLF application tables, and manipulation of USER_ tables. - It is recommended that JDBC be used instead of the DBMaint class as it may be deprecated in the future. - This method will not throw OException upon failure. You will need to check return values and use the retrieveErrorInfo method on this class in order to determine and report if there are errors. Password protected roles: The connect method will work with password protected roles if the app_role parameter is set to the same encrypted string as the AB_ROLE_AUTHENTICATION System Wide Configuration variable.

## Constructors

### `DBMaint`

```java
public DBMaint()
```

No description documented.

## Methods

### `ssqlIsValid`

```java
public static int ssqlIsValid( SQLHandle ssql) throws OException
```

This method is used to determine if a DBMaint database handle is not null. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if the database handle is not null, otherwise it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE if null.

**Throws**
- OException

**AvsFunction:** DBMAINT_SSQL_Is_Valid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `ssqlNew`

```java
public static SQLHandle ssqlNew() throws OException
```

Allocates a database connection handle for use in the methods in the DBMaint class. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns a reference to a database handle to be used with the DBMaint class methods.

**Throws**
- OException

**AvsFunction:** DBMAINT_SSQL_New

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `connect`

```java
public static int connect( SQLHandle ssql, java.lang.String servername, java.lang.String databasename, java.lang.String username, java.lang.String password) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- servername - The database server name.
- databasename - The schema name.
- username - The user name.
- password - The password for that user.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_Connect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }

### `connect`

```java
public static int connect( SQLHandle ssql, java.lang.String servername, java.lang.String databasename, java.lang.String username, java.lang.String password, java.lang.String dbtype_str) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- servername - The database server name.
- databasename - The schema name.
- username - The user name.
- password - The password for that user.
- dbtype_str - If connecting to a database other than the defult current database, what is its database type. Consult the Database Support Document for possible values.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_Connect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }

### `connect`

```java
public static int connect( SQLHandle ssql, java.lang.String servername, java.lang.String databasename, java.lang.String username, java.lang.String password, java.lang.String dbtype_str, int external_authentication) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- servername - The database server name.
- databasename - The schema name.
- username - The user name.
- password - The password for that user.
- dbtype_str - If connecting to a database other than the defult current database, what is its database type. Consult the Database Support Document for possible values.
- external_authentication - Use external application authenticaton. Consult the Database Support Document for more information.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_Connect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle",1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }

### `connect`

```java
public static int connect( SQLHandle ssql, java.lang.String servername, java.lang.String databasename, java.lang.String username, java.lang.String password, java.lang.String dbtype_str, int external_authentication, java.lang.String app_role) throws OException
```

This function is no longer supported in versions 60R1 and up. This function establishes a connection to the data server. This function has been modified to default all values from the existing connection. e.g. If the server name and database name is not specified, it will default to the current system connection. DBMAINT functions require the DBMAINT_UNLIMITED_ACCESS (id: 14000) security privilege This function has been modified to default all values from existing connection. e.g. If the server name and database name is not specified, it will default to the current system connection. connect () should be called after ssqlNew (). As soon as database connectivity is no longer needed, disconnect should be used. See retrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is. Starting in V60, the dbtype argument is available. If this parameter is not set in the function call, the database type of the current connection is used. It should not be used to insert/update/delete any of the application tables (e.g. ab_tran). It also should not be used to execute OpenLink stored procedures. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- servername - The database server name.
- databasename - The schema name.
- username - The user name.
- password - The password for that user.
- dbtype_str - If connecting to a database other than the defult current database, what is its database type. Consult the Database Support Document for possible values.
- external_authentication - Use external application authenticaton. Consult the Database Support Document for more information.
- app_role - The app_role parameter should be set to the same encrypted string as the AB_ROLE_AUTHENTICATION System Wide Configuration variable. Consult the Database Support Document for more information.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_Connect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle",1,"The-Same-Encrypted-String-As-AB_ROLE_AUTHENTICATION"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }

### `disconnect`

```java
public static void disconnect( SQLHandle ssql) throws OException
```

This method is used to disconnect from a database server. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.

**Throws**
- OException

**AvsFunction:** DBMAINT_Disconnect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `setDebug`

```java
public static void setDebug( SQLHandle ssql, int level) throws OException
```

Enables the display of debugging messages on the OpenLink console. To turn on logging, the level parameter should be set. Here are the possible values: 1 - Show all SQL sent to the Database 2 - Also show completion of SQL/Stored Procedure and row counts 3 - Also show Retrieved Data - really slow and clogs your logs MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- level - The debug level setting.

**Throws**
- OException

**AvsFunction:** DBMAINT_SetDebug

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "cpdora1", "jason2", "administrator", "aeCoZosroZDZi"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `execSql`

```java
public static int execSql( SQLHandle ssql, java.lang.String command) throws OException
```

Execute a SQL command string on a specific database connection. Examples of valid SQL statement include "select * from ab_tran" or "create table my_work_table ( value int)". MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Methods in the DBMaint class require the security privilege DBMAINT_UNLIMITED_ACCESS

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- command - SQL command string

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_ExecSql

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `loadTable`

```java
public static int loadTable( SQLHandle ssql, Table table) throws OException
```

Load data from a database into an in-memory Table object based on a previous call to the DBMaint class methods like execSql and ExecProc. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- table - A previously allocated Table object that will contain the resulting database data loaded into the table.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_LoadTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `createTable`

```java
public static int createTable( SQLHandle ssql, Table table) throws OException
```

Creates a database table based on the structure of an in-memory Table object. The database table will not contain any data after creation, even if the in-memory Table contains rows of data. To insert this data use the bcpIn method. To create tables in the database, certains permissions must exist on the database server: For Sybase, the user must be authorized as 'dbo'. For MSSQL, the user must be authorized as 'sysadmin'. For Oracle, the user must have 'create any table' privilege. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- table - A previously created Table object whose title has been set.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_CreateTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `displayErrorInfo`

```java
public static void displayErrorInfo( SQLHandle ssql, int retval, java.lang.String msg) throws OException
```

Display error information from the previous DBMaint call to the console. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- retval - The return value of the previous function call
- msg - A message that will be prepended on the returned error message.

**Throws**
- OException

**AvsFunction:** DBMAINT_DisplayErrorInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `retrieveErrorInfo`

```java
public static java.lang.String retrieveErrorInfo( SQLHandle ssql, int status, java.lang.String error_message_prefix) throws OException
```

This method will return the error information related to a previous DBMaint method call if the call failed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- status - The return value from the previous DBMaint method call whose error information you want to retrieve.
- error_message_prefix - This message will be prepended to the error returned from the prevously called method whose error information you want to retrieve.

**Returns:** Returns a string representing the error.

**Throws**
- OException

**AvsFunction:** SCRIPT_DBMAINT_RetrieveErrorInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `execProc`

```java
public static int execProc( SQLHandle ssql, java.lang.String sp_name, Table table) throws OException
```

Execute a stored procedure on the database server using the arguments from an in-memory Table object. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- sp_name - The name of the stored procedure to run.
- table - A previously allocated Table object containing 1 row and multiple columns representing the arguments to the stored procedure.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_ExecProc

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execProc implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; Table proc_arg_table; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); proc_arg_table = Table.tableNew(); proc_arg_table.addCol("proc_name", COL_TYPE_ENUM.COL_STRING); proc_arg_table.addRow(); proc_arg_table.setString(1, 1, "a string"); // The stored procedure does a "select * from USER_DBMaint_table where // col_string = 1st param to the stored proc retval = DBMaint.execProc(hsql, "get_USER_DBMaint_table", proc_arg_table); proc_arg_table.destroy(); // We've run the proc so this table is no // longer needed if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execProc failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

### `bcpIn`

```java
public static int bcpIn( SQLHandle ssql, Table table, java.lang.String table_name) throws OException
```

This function inserts rows of data from a Table object in memory into a table in the database using the bulk copy method. The in-memory table must have all of the columns and column types that the database table has and in the same order. For Sybase, the database table must have an index. This method is not usable on Tables objects with more than 100 rows. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ssql - A handle to a database connection allocated via the ssqlNew method.
- table - A pointer to a table containing the rows of data that are to be appended to a database table.
- table_name - The name of the database table to be appended.

**Returns:** Returns the following enumeration values: OLF_RETURN_CODE.OLF_RETURN_SUCCEED OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR OLF_RETURN_RETRYABLE_ERROR

**Throws**
- OException

**AvsFunction:** DBMAINT_BCPIn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle",1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_Connect implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "schema", "user", "password","oracle",1,"The-Same-Encrypted-String-As-AB_ROLE_AUTHENTICATION"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } DBMaint.disconnect(hsql); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execSql implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "cpdora1", "jason2", "administrator", "aeCoZosroZDZi"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); retval = DBMaint.execSql(hsql, "select * from USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execSql failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DBMaint_execProc implements IScript { public void execute(IContainerContext context) throws OException { Table returnt = context.getReturnTable(); int retval; Table user_mytable; Table proc_arg_table; SQLHandle hsql = DBMaint.ssqlNew(); if (DBMaint.ssqlIsValid(hsql) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("Invalid DBMaint SQLHandle."); //Turn on Logging // 1 - Show all SQL sent to the Database // 2 - Also show completion of SQL/Stored Procedure and row counts // 3 - Also show Retrieved Data - really slow and clogs your logs DBMaint.setDebug(hsql, 2); // NOTE: DBMaint methods will not throw an OException if they do not use // the current connection retval = DBMaint.connect(hsql, "server", "database", "user", "password"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { DBMaint.displayErrorInfo(hsql, retval, "DBMaint.connect failed"); throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.connect failed")); } user_mytable = Table.tableNew("USER_DBMaint_table"); user_mytable.setTableName("USER_DBMaint_table"); user_mytable.addCol("col_int", COL_TYPE_ENUM.COL_INT); user_mytable.addCol("col_string", COL_TYPE_ENUM.COL_STRING); try { retval = DBMaint.createTable(hsql, user_mytable); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.createTable failed")); int row = user_mytable.addRow(); user_mytable.setInt(1, row, 12345); user_mytable.setString(2, row, "a string"); retval = DBMaint.bcpIn(hsql, user_mytable, "USER_DBMaint_table"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.bcpIn failed")); proc_arg_table = Table.tableNew(); proc_arg_table.addCol("proc_name", COL_TYPE_ENUM.COL_STRING); proc_arg_table.addRow(); proc_arg_table.setString(1, 1, "a string"); // The stored procedure does a "select * from USER_DBMaint_table where // col_string = 1st param to the stored proc retval = DBMaint.execProc(hsql, "get_USER_DBMaint_table", proc_arg_table); proc_arg_table.destroy(); // We've run the proc so this table is no // longer needed if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.execProc failed")); retval = DBMaint.loadTable(hsql, returnt); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException(DBMaint.retrieveErrorInfo(hsql, retval, "DBMaint.loadTable failed")); } finally { DBMaint.disconnect(hsql); } } }
```

## Provenance

Embedded pages: `DBMaint.html`, `DBMaint_1.html`
