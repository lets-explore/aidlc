# DBaseTable

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DBaseTable extends java.lang.Object`

No class-level description documented.

## Constructors

### `DBaseTable`

```java
public DBaseTable()
```

No description documented.

## Methods

### `loadFromDb`

```java
public static int loadFromDb( Table table, java.lang.String db_tablename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ab_tran; Table header; Table ins_nums; // Example 1 (without select where table) ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("tran_num", COL_TYPE_ENUM.COL_INT); try { DBaseTable.loadFromDb(ab_tran, "ab_tran"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); Util.exitFail(); } // Example 2 (with select where table) ins_nums = Table.tableNew(); ins_nums.addCol("ins_num", COL_TYPE_ENUM.COL_INT); ab_tran.copyColDistinct("ins_num", ins_nums, "ins_num"); header = Table.tableNew(); header.addCol("ins_num", COL_TYPE_ENUM.COL_INT); header.addCol("ticker", COL_TYPE_ENUM.COL_STRING); try { DBaseTable.loadFromDb(header, "header", ins_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); ins_nums.destroy(); Util.exitFail(); } ins_nums.destroy(); ab_tran.destroy(); header.destroy(); } }

### `loadFromDb`

```java
public static int loadFromDb( Table table, java.lang.String db_tablename, Table id_list) throws OException
```

Loads data from the specified database table into dest_table. The column names in dest_table determine the attributes that will be retrieved. The select_where_table may be used to supply additional selection criteria. By default, the function returns DateTime fields as a julian date. To change this behavior, add the columns to the desination table when its created with the COL_TYPE_ENUM.COL_DATE_TIME type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- db_tablename - The name of the database table from which to retrieve data. The column names in dest_table determine the attributes that will be retrieved.
- id_list - (optional, default=0) A list of values to be used as selection criteria. The name of the first column must match the name of a column in the database table. A row from the database table is selected only if the value in the specified column matches a value in the select_where_table.

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ab_tran; Table header; Table ins_nums; // Example 1 (without select where table) ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("tran_num", COL_TYPE_ENUM.COL_INT); try { DBaseTable.loadFromDb(ab_tran, "ab_tran"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); Util.exitFail(); } // Example 2 (with select where table) ins_nums = Table.tableNew(); ins_nums.addCol("ins_num", COL_TYPE_ENUM.COL_INT); ab_tran.copyColDistinct("ins_num", ins_nums, "ins_num"); header = Table.tableNew(); header.addCol("ins_num", COL_TYPE_ENUM.COL_INT); header.addCol("ticker", COL_TYPE_ENUM.COL_STRING); try { DBaseTable.loadFromDb(header, "header", ins_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); ins_nums.destroy(); Util.exitFail(); } ins_nums.destroy(); ab_tran.destroy(); header.destroy(); } }

### `loadFromDbWithWhere`

```java
public static int loadFromDbWithWhere( Table table, java.lang.String db_tablename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhere

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }

### `loadFromDbWithWhere`

```java
public static int loadFromDbWithWhere( Table table, java.lang.String db_tablename, Table id_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -
- id_list -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhere

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }

### `loadFromDbWithWhere`

```java
public static int loadFromDbWithWhere( Table table, java.lang.String db_tablename, Table id_list, java.lang.String where_clause) throws OException
```

Loads data from the specified database table into dest_table. The column names in dest_table determine the attributes that will be retrieved. The optional select_where_table and SQL where clause may be used to supply additional selection criteria. The SQL passed to the sql_command parameter must be compatible for the database platform being used. See dbRetrieveErrorInfo () and DB_DisplayerrorInfo() for retrieving and display error messages when the return from this function is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database.
- db_tablename - The name of the database table from which to retrieve data. The column names in dest_table determine the attributes that will be retrieved.
- id_list - (optional, default=0) A list of values to be used as selection criteria. The name of the first column must match the name of a column in the database table. A row from the database table is selected only if the value in the specified column matches a value in the select_where_table.
- where_clause - (optional, default=0) An SQL where clause excluding the word "where."

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhere

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status = 3 and trade_flag = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }

### `loadFromDbWithWhatWhere`

```java
public static int loadFromDbWithWhatWhere( Table table, java.lang.String db_tablename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhatWhere

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }

### `loadFromDbWithWhatWhere`

```java
public static int loadFromDbWithWhatWhere( Table table, java.lang.String db_tablename, Table id_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -
- id_list -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhatWhere

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }

### `loadFromDbWithWhatWhere`

```java
public static int loadFromDbWithWhatWhere( Table table, java.lang.String db_tablename, Table id_list, java.lang.String what_clause) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- db_tablename -
- id_list -
- what_clause -

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhatWhere

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new, "tran_num, version_number, personnel_id trader"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt, what); } catch (OException exception){ tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }

### `loadFromDbWithWhatWhere`

```java
public static int loadFromDbWithWhatWhere( Table table, java.lang.String db_tablename, Table id_list, java.lang.String what_clause, java.lang.String where_clause) throws OException
```

Loads data from the specified database table into dest_table. The select_where_table and SQL what and where clauses may be used to supply selection criteria. By default, the function returns DateTime fields as a julian date. To change this behavior, add the columns to the desination table when its created with the COL_TYPE_ENUM.COL_DATE_TIME type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database. It is recommended that this table have no columns initially. Use the what clause to control which data elements are retrieved. The columns will be added to dest_table.
- db_tablename - The name of the database table from which to retrieve data.
- id_list - (optional, default=0) A list of values to be used as selection criteria. The name of the first column must match the name of a column in the database table. A row from the database table is selected only if the value in the specified column matches a value in the select_where_table.
- what_clause -
- where_clause - (optional, default=0) An SQL where clause excluding the word "where."

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithWhatWhere

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new, "tran_num, version_number, personnel_id trader", "tran_num > 0"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt, what, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }

### `loadFromDbWithSQL`

```java
public static int loadFromDbWithSQL( Table table, java.lang.String what, java.lang.String from, java.lang.String where) throws OException
```

Loads database data into dest_table based on the given SQL what, from, and where clauses. By default, the function returns DateTime fields as a julian date. To change this behavior, add the columns to the desination table when its created with the COL_TYPE_ENUM.COL_DATE_TIME type. The SQL Parser does not like the word 'update' in the sql statement. The trick is to combine the update with the operator:- strWhere = "party_history.last_update > '5-Apr-2002 11:00:00 AM'" ; becomes strWhere = "party_history.last_update> '5-Apr-2002 11:00:00 AM'" ; MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database. It is recommended that this table have no columns initially. Use the what clause to control which data elements are retrieved. The columns will be added to dest_table.
- what - An SQL what clause excluding the word "select."
- from - An SQL from clause excluding the word "from."
- where - An SQL where clause excluding the word "where."

**Throws**
- OException

**AvsFunction:** TABLE_LoadFromDbWithSQL

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dbg, depid, eid, retval; double salary; String errlog, err, what, from, where; Table t_employees; SQLHandle ssql; dbg = Debug.getDEBUG(); if (dbg < 2){ dbg = 2; Debug.setDEBUG(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); } OConsole.oprint("Debugging is set to level" + dbg + "\n"); //intsleep(1000); // let Debug.sleep for a while. // I can't get it compiled, error message 'bad function reference' errlog = "errmsg.log"; Util.errorInitLog(errlog); // Now let's assume you have a database table EMP with columns of // // column name column type // ================================ // eid COL_TYPE_ENUM.COL_INT // ename COL_TYPE_ENUM.COL_STRING // salary COL_TYPE_ENUM.COL_DOUBLE // depid COL_TYPE_ENUM.COL_INT // t_employees = Table.tableNew(); depid = 20; what = "eid, ename, salary"; from = "EMP"; where = "depid = " + Str.intToStr(depid); try { DBaseTable.loadFromDbWithSQL(t_employees, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); t_employees.destroy(); Util.exitFail(); } // If any database error, you'll see on the console. t_employees.printTable(); // see table on the console. t_employees.viewTable(); // see table on window thru viewer. t_employees.setDebugOn(); // Set table debug on. salary = t_employees.getDouble(4, 10); // incorrect column number, and row number may be out of the range. // You'll see error message on the console. t_employees.setDebugOff(); // Set table debug off. Now you won't see any table error on the console. // Now you want to handle errors by yourself. But you must realize that // not all the errors can be handled in the script. t_employees.sortCol(1); eid = 20001; retval = t_employees.findInt(1, eid, SEARCH_ENUM.FIRST_IN_GROUP); if ((retval != 1) && (t_employees.isDebugOn() == 0)){ err = "data not found in the table"; Util.errorWriteString(errlog, err); //ReportError(err); // I can't get it compiled, error message 'bad function reference' ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, err); // Do necessary cleanup. Util.exitFail(); } else { // Do something further, and cleanup. Util.exitSucceed(); } } }

### `initSp`

```java
public static int initSp( Table ytd_broker, int num_param, java.lang.String sp_name) throws OException
```

Initializes the table for the retrieval of rows returned by the stored procedure sp_name taking num_param number of arguments. This function is used in conjunction with the script function loadTableFromSPWithParams (). The table to be passed into the function needs to be created prior to calling the function (i.e. the function does not create the table itself). The stored procedure name must begin with USER_ ,if not an error message is returned. The stored procedure must return the number of rows returned first. The args table has the following format; there must by one column for each argument. The COL_TYPE, and name of the column depends on the argument type. For double arguments, the COL_TYPE is COL_TYPE_ENUM.COL_DOUBLE and the column name is "double". String arguments have a column type of COL_TYPE_ENUM.COL_STRING and a column name of "string". Julian date and Integer arguments use the COL_TYPE_ENUM.COL_INT column type and the column names "date" and "int" respectively. See dbRetrieveErrorInfo () if the return is not OLF_RETURN_CODE.OLF_RETURN_SUCCEED and you want to know what the error message is (See example). See loadTableFromSPWithParams () to retrieve the query results of the stored procedure. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ytd_broker - the table to load the information into, i.e. the destination table.
- num_param - Number of arguments the stored procedure takes.
- sp_name - Name of the stored procedure.

**Throws**
- OException

**AvsFunction:** TABLE_InitSp

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table args, amend_tt; int retval; args = Table.tableNew(); amend_tt = Table.tableNew(); args.addCol("int", COL_TYPE_ENUM.COL_INT); args.addCol("date", COL_TYPE_ENUM.COL_DATE_TIME); args.addNumRows(1); args.setInt("int", 1, 20001); // A business unit args.setDateTimeByParts("date", 1, OCalendar.today(), 0); // Todays date // Load the amended trades from the databases using a stored procedure // The params are the date and the int BU retval = DBaseTable.initSp(amend_tt, 2, "get_amended_trans"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ args.destroy(); Util.exitTerminate(0); } retval = DBaseTable.loadTableFromSPWithParams(amend_tt, args); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ args.destroy(); amend_tt.destroy(); Util.exitTerminate(0); } args.destroy(); amend_tt.destroy(); } }

### `loadTableFromSPWithParamsWithNumRows`

```java
public static int loadTableFromSPWithParamsWithNumRows( Table dest_table, Table arg_table) throws OException
```

Returns a count of the number of rows to be retuned, then retrieves into dest the rows returned by the stored procedure specified in the initSp , using the arguments specified in args. The stored procedure must return the number of rows returned first. The args table has the following format; there must by one column for each argument. The COL_TYPE, and name of the column depends on the argument type. For double arguments, the COL_TYPE is COL_TYPE_ENUM.COL_DOUBLE and the column name is "double". String arguments have a column type of COL_TYPE_ENUM.COL_STRING and a column name of "string". Julian date and Integer arguments use the COL_TYPE_ENUM.COL_INT column type and the column names "date" and "int" respectively. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table - the table to load the information into, i.e. the destination table.
- arg_table - the table containing the arguments for the stored procedure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTableFromSPWithParamsWithNumRows

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Stored Procedure that returns num of rows first, then data String sp; int num_sp_params, num_rows, retval; Table args, sp_result; //Setup SP Parameters args = Table.tableNew(); args.addCol("String", COL_TYPE_ENUM.COL_STRING); args.addRow(); args.setString(1, 1, ""); num_sp_params = 1; sp = "example_sp"; //Initialize and Run SP sp_result = Table.tableNew(); retval = DBaseTable.initSp(sp_result, num_sp_params, sp); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Initialized Stored Procedure"); num_rows = DBaseTable.loadTableFromSPWithParamsWithNumRows(sp_result, args); if (num_rows > 0){ OConsole.oprint("\nLoad " + num_rows + " Results from Stored Procedure"); sp_result.viewTable(); } else { OConsole.oprint("\nStored Procedure Failed"); } } else { OConsole.oprint("\n\nFailed initializing Stored Procedure"); } args.destroy(); sp_result.destroy(); } }

### `loadTableFromSPWithParams`

```java
public static int loadTableFromSPWithParams( Table dest_table, Table arg_table) throws OException
```

Retrieves into dest the rows returned by the stored procedure specified in the initSp , using the arguments specified in args. The args table has the following format; There must by one column for each argument. The COL_TYPE, and name of the column depend on the argument type. For double arguments, the COL_TYPE is COL_TYPE_ENUM.COL_DOUBLE and the column name is "double". String arguments have a column type of COL_TYPE_ENUM.COL_STRING and a column name of "string". Julian date and Integer arguments use the COL_TYPE_ENUM.COL_INT column type and the column names "date" and "int" respectively. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table - the table to load the information into, i.e. the destination table.
- arg_table - the table containing the arguments for the stored procedure.

**Throws**
- OException

**AvsFunction:** TABLE_LoadTableFromSPWithParams

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table args, output; today = OCalendar.today(); args = Table.tableNew(); args.addCol("date", COL_TYPE_ENUM.COL_INT); args.addRow(); output = Table.tableNew(); DBaseTable.initSp(output, 1, "find_missing_resets"); args.setInt(1, 1, today); DBaseTable.loadTableFromSPWithParams(output, args); } }

### `execISql`

```java
public static int execISql( Table table, java.lang.String sql_commands) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database. It is recommended that this table have no columns initially. Use the what clause to control which data elements are retrieved. The columns will be added to dest_table.
- sql_commands - A valid read only SQL statement.

**Throws**
- OException - An OException is thrown upon failure.

**AvsFunction:** SCRIPT_TABLE_ExecISql

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String str; Table test; test = Table.tableNew(); str = "select reference from ab_tran where reference like \'HH%%\' " + " and start_date = \'28-oct-00\' " + " and maturity_date = \'28-oct-00\' " + " and right(reference, 2) >= \'44\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date > \'28-oct-00\' " + " and maturity_date < \'29-oct-00\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date = \'29-oct-00\' " + " and maturity_date = \'29-oct-00\' " + " and right(reference, 2) < \'50\'"; try { ret = DBaseTable.execISql(test, str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); test.destroy(); Util.exitFail(); } OConsole.oprint("\nstr = " + str); test.viewTable(); test.destroy(); } }

### `execISql`

```java
public static int execISql( Table table, java.lang.String sql_commands, int max_rows) throws OException
```

Executes the SQL query given in sql_command and populates dest_table with the results. This function should not be used to update the database. tableNew () should be called on the dest_table to create the in-memory table. The SQL passed to the sql_command parameter must be compatible for the database platform being used. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive data retrieved from the database. It is recommended that this table have no columns initially. Use the what clause to control which data elements are retrieved. The columns will be added to dest_table.
- sql_commands - A valid read only SQL statement.
- max_rows - This parameter is currently not implemented.

**Throws**
- OException - An OException is thrown upon failure.

**AvsFunction:** SCRIPT_TABLE_ExecISql

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String str; Table test; int max_rows = 0; //Not implemented at this time test = Table.tableNew(); str = "select reference from ab_tran where reference like \'HH%%\' " + " and start_date = \'28-oct-00\' " + " and maturity_date = \'28-oct-00\' " + " and right(reference, 2) >= \'44\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date > \'28-oct-00\' " + " and maturity_date < \'29-oct-00\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date = \'29-oct-00\' " + " and maturity_date = \'29-oct-00\' " + " and right(reference, 2) < \'50\'"; try { ret = DBaseTable.execISql(test, str, max_rows); } catch (OException exception){ OConsole.oprint("ExecISql failed."); test.destroy(); Util.exitFail(); } OConsole.oprint("\nstr = " + str); test.viewTable(); test.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ab_tran; Table header; Table ins_nums; // Example 1 (without select where table) ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("tran_num", COL_TYPE_ENUM.COL_INT); try { DBaseTable.loadFromDb(ab_tran, "ab_tran"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); Util.exitFail(); } // Example 2 (with select where table) ins_nums = Table.tableNew(); ins_nums.addCol("ins_num", COL_TYPE_ENUM.COL_INT); ab_tran.copyColDistinct("ins_num", ins_nums, "ins_num"); header = Table.tableNew(); header.addCol("ins_num", COL_TYPE_ENUM.COL_INT); header.addCol("ticker", COL_TYPE_ENUM.COL_STRING); try { DBaseTable.loadFromDb(header, "header", ins_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); header.destroy(); ins_nums.destroy(); Util.exitFail(); } ins_nums.destroy(); ab_tran.destroy(); header.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = 0; Table deal_nums, ab_tran; deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); deal_nums.addRow(); deal_nums.setInt(1, 1, 25769); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("internal_portfolio", COL_TYPE_ENUM.COL_INT); try { retval = DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status = 3 and trade_flag = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); deal_nums.destroy(); ab_tran.destroy(); Util.exitFail(); } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ ab_tran.viewTable(); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(retval, "Script Failed")); } deal_nums.destroy(); ab_tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new, "tran_num, version_number, personnel_id trader"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt, what); } catch (OException exception){ tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String what, from, where; Table ab_tran = Util.NULL_TABLE; Table tran_num_new; Table ab_tran_history = Util.NULL_TABLE; Table t_ab_tran_settle_view; Table argt = Util.NULL_TABLE; // Example1 tran_num_new = Table.tableNew(); tran_num_new.select(ab_tran, "DISTINCT, new_tran(tran_num)", "new_tran GT 0"); try { DBaseTable.loadFromDbWithWhatWhere(ab_tran_history, "ab_tran_history", tran_num_new, "tran_num, version_number, personnel_id trader", "tran_num > 0"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); Util.exitFail(); } // Example 2 what = "distinct tran_num, tran_status, deal_tracking_num deal_num, internal_portfolio," + " intype, delivery_ccy, delivery_type, int_settle_id, ext_settle_id, internal_bunit"; from = "ab_tran_settle_view"; where = "internal_bunit > 0 and (int_account_id = 0 or ext_account_id = 0) and tran_status = 3"; t_ab_tran_settle_view = Table.tableNew(); if (argt.getNumRows() != 0){ argt.setColName(1, "internal_bunit"); try { DBaseTable.loadFromDbWithWhatWhere(t_ab_tran_settle_view, from, argt, what, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); tran_num_new.destroy(); t_ab_tran_settle_view.destroy(); Util.exitFail(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dbg, depid, eid, retval; double salary; String errlog, err, what, from, where; Table t_employees; SQLHandle ssql; dbg = Debug.getDEBUG(); if (dbg < 2){ dbg = 2; Debug.setDEBUG(DEBUG_LEVEL_ENUM.DEBUG_MEDIUM); } OConsole.oprint("Debugging is set to level" + dbg + "\n"); //intsleep(1000); // let Debug.sleep for a while. // I can't get it compiled, error message 'bad function reference' errlog = "errmsg.log"; Util.errorInitLog(errlog); // Now let's assume you have a database table EMP with columns of // // column name column type // ================================ // eid COL_TYPE_ENUM.COL_INT // ename COL_TYPE_ENUM.COL_STRING // salary COL_TYPE_ENUM.COL_DOUBLE // depid COL_TYPE_ENUM.COL_INT // t_employees = Table.tableNew(); depid = 20; what = "eid, ename, salary"; from = "EMP"; where = "depid = " + Str.intToStr(depid); try { DBaseTable.loadFromDbWithSQL(t_employees, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); t_employees.destroy(); Util.exitFail(); } // If any database error, you'll see on the console. t_employees.printTable(); // see table on the console. t_employees.viewTable(); // see table on window thru viewer. t_employees.setDebugOn(); // Set table debug on. salary = t_employees.getDouble(4, 10); // incorrect column number, and row number may be out of the range. // You'll see error message on the console. t_employees.setDebugOff(); // Set table debug off. Now you won't see any table error on the console. // Now you want to handle errors by yourself. But you must realize that // not all the errors can be handled in the script. t_employees.sortCol(1); eid = 20001; retval = t_employees.findInt(1, eid, SEARCH_ENUM.FIRST_IN_GROUP); if ((retval != 1) && (t_employees.isDebugOn() == 0)){ err = "data not found in the table"; Util.errorWriteString(errlog, err); //ReportError(err); // I can't get it compiled, error message 'bad function reference' ssql = DBMaint.ssqlNew(); DBMaint.displayErrorInfo(ssql, retval, err); // Do necessary cleanup. Util.exitFail(); } else { // Do something further, and cleanup. Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table args, amend_tt; int retval; args = Table.tableNew(); amend_tt = Table.tableNew(); args.addCol("int", COL_TYPE_ENUM.COL_INT); args.addCol("date", COL_TYPE_ENUM.COL_DATE_TIME); args.addNumRows(1); args.setInt("int", 1, 20001); // A business unit args.setDateTimeByParts("date", 1, OCalendar.today(), 0); // Todays date // Load the amended trades from the databases using a stored procedure // The params are the date and the int BU retval = DBaseTable.initSp(amend_tt, 2, "get_amended_trans"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ args.destroy(); Util.exitTerminate(0); } retval = DBaseTable.loadTableFromSPWithParams(amend_tt, args); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ args.destroy(); amend_tt.destroy(); Util.exitTerminate(0); } args.destroy(); amend_tt.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Stored Procedure that returns num of rows first, then data String sp; int num_sp_params, num_rows, retval; Table args, sp_result; //Setup SP Parameters args = Table.tableNew(); args.addCol("String", COL_TYPE_ENUM.COL_STRING); args.addRow(); args.setString(1, 1, ""); num_sp_params = 1; sp = "example_sp"; //Initialize and Run SP sp_result = Table.tableNew(); retval = DBaseTable.initSp(sp_result, num_sp_params, sp); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\n\nSuccessfully Initialized Stored Procedure"); num_rows = DBaseTable.loadTableFromSPWithParamsWithNumRows(sp_result, args); if (num_rows > 0){ OConsole.oprint("\nLoad " + num_rows + " Results from Stored Procedure"); sp_result.viewTable(); } else { OConsole.oprint("\nStored Procedure Failed"); } } else { OConsole.oprint("\n\nFailed initializing Stored Procedure"); } args.destroy(); sp_result.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; Table args, output; today = OCalendar.today(); args = Table.tableNew(); args.addCol("date", COL_TYPE_ENUM.COL_INT); args.addRow(); output = Table.tableNew(); DBaseTable.initSp(output, 1, "find_missing_resets"); args.setInt(1, 1, today); DBaseTable.loadTableFromSPWithParams(output, args); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String str; Table test; test = Table.tableNew(); str = "select reference from ab_tran where reference like \'HH%%\' " + " and start_date = \'28-oct-00\' " + " and maturity_date = \'28-oct-00\' " + " and right(reference, 2) >= \'44\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date > \'28-oct-00\' " + " and maturity_date < \'29-oct-00\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date = \'29-oct-00\' " + " and maturity_date = \'29-oct-00\' " + " and right(reference, 2) < \'50\'"; try { ret = DBaseTable.execISql(test, str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); test.destroy(); Util.exitFail(); } OConsole.oprint("\nstr = " + str); test.viewTable(); test.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; String str; Table test; int max_rows = 0; //Not implemented at this time test = Table.tableNew(); str = "select reference from ab_tran where reference like \'HH%%\' " + " and start_date = \'28-oct-00\' " + " and maturity_date = \'28-oct-00\' " + " and right(reference, 2) >= \'44\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date > \'28-oct-00\' " + " and maturity_date < \'29-oct-00\' " + " union " + " select reference " + " from ab_tran " + " where reference like \'HH%%\' " + " and start_date = \'29-oct-00\' " + " and maturity_date = \'29-oct-00\' " + " and right(reference, 2) < \'50\'"; try { ret = DBaseTable.execISql(test, str, max_rows); } catch (OException exception){ OConsole.oprint("ExecISql failed."); test.destroy(); Util.exitFail(); } OConsole.oprint("\nstr = " + str); test.viewTable(); test.destroy(); } }
```

## Provenance

Embedded pages: `DBaseTable.html`, `DBaseTable_1.html`
