# Query

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Query extends java.lang.Object`

This class provides functionality for dealing with saved queries, creating them, running them, clearing their results and so on.

## Constructors

### `Query`

```java
public Query()
```

No description documented.

## Methods

### `run`

```java
public static int run(java.lang.String reference) throws OException
```

Runs the specified saved trading query. Every call to the function will overwrite the results of the previous call. If you call run a second time in the same script, the query id returned will be the same as for the first call and the output of the first call will be destroyed. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference - The name of the query to execute. This query must be defined in the Trading Manger or Trading Desktops.

**Throws**
- OException

**AvsFunction:** QUERY_RunWithPath

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `run`

```java
public static int run(java.lang.String reference, java.lang.String directory_path) throws OException
```

Runs the specified saved trading query. If a path is entered, that path would be used to find the saved query. If there is no 2nd argument. The first saved query found by that name is used. The directory path argument can be left out and the saved query will be found by searching through the directories. If you have more than one saved query by the same name in different directories, then you should set the directory path argument. Every call to the function will overwrite the results of the previous call. If you call run a second time in the same script, the query id returned will be the same as for the first call and the output of the first call will be destroyed. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference - The name of the query to execute. This query must be defined in the Trading Manger or Trading Desktops.
- directory_path - (Optional) Available in V6.0R2 and above. This argument specifies the directory path of the saved query in order to find the correct query by name. This argument would be used when saving a query with the same name in different directories.

**Throws**
- OException

**AvsFunction:** QUERY_RunWithPath

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name, 0); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `run`

```java
public static int run(java.lang.String reference, java.lang.String directory_path, java.lang.String extra_tables, java.lang.String extra_where) throws OException
```

Runs the specified saved trading query. If a path is entered, that path would be used to find the saved query. If there is no 2nd argument. The first saved query found by that name is used. In V8.0R1 and up, the use of the extra_tables and extra_where values allow adding additional criteria to the query. The extra_tables value is a string added to the query that specifies additional database tables to be joined to. It can be an empty or NULL string if the extra_where criteria does not utilize any database tables other than the table utilized by the saved query. Otherwise, the additional tables must be specified. The extra_where is additional 'where' criteria that will be added to the query. The directory path argument can be left out and the saved query will be found by searching through the directories. If you have more than one saved query by the same name in different directories, then you should set the directory path argument. Every call to the function will overwrite the results of the previous call. If you call run a second time in the same script, the query id returned will be the same as for the first call and the output of the first call will be destroyed. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference - The name of the query to execute. This query must be defined in the Trading Manger or Trading Desktops.
- directory_path - (Optional) Available in V6.0R2 and above. This argument specifies the directory path of the saved query in order to find the correct query by name. This argument would be used when saving a query with the same name in different directories.
- extra_tables - string which may be empty or NULL.
- extra_where - string which may be empty or NULL.

**Throws**
- OException

**AvsFunction:** QUERY_ExecuteFilter

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_tbl; String query_name, extra_tables = "", extra_where = ""; int qid; query_tbl = Table.tableNew(); query_name = "EOD_Base"; qid = Query.run(query_name, "/Query/myspecialqueryies", extra_tables, extra_where); // runs saved query in specified directory and gets query id. OConsole.oprint(qid); // show query id on console // will load all tran_nums for query from the query_result table try { DBaseTable.loadFromDbWithSQL(query_tbl, "query_result.query_result", "query_result", "query_result.unique_id = " + qid); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); query_tbl.destroy(); Util.exitFail(); } // display all tran_nums for query query_tbl.viewTable(); // delete the table variable query_tbl.destroy(); } }

### `executeDirect`

```java
public static int executeDirect(java.lang.String reference, java.lang.String directory_path, Table t, java.lang.String what) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference -
- directory_path - (Optional) Available in V6.0R2 and above. This argument specifies the directory path of the saved query in order to find the correct query by name. This argument would be used when saving a query with the same name in different directories.
- t -
- what - string which may be empty or Null.

**Throws**
- OException

**AvsFunction:** QUERY_ExecuteDirect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }

### `executeDirect`

```java
public static int executeDirect(java.lang.String reference, java.lang.String directory_path, Table t, java.lang.String what, java.lang.String extra_tables) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference -
- directory_path - (Optional) Available in V6.0R2 and above. This argument specifies the directory path of the saved query in order to find the correct query by name. This argument would be used when saving a query with the same name in different directories.
- t -
- what - string which may be empty or Null.
- extra_tables - string which may be empty or NULL.

**Throws**
- OException

**AvsFunction:** QUERY_ExecuteDirect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, "", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }

### `executeDirect`

```java
public static int executeDirect(java.lang.String reference, java.lang.String directory_path, Table t, java.lang.String what, java.lang.String extra_tables, java.lang.String extra_where) throws OException
```

This function is similar to run , except that it returns the query results directly in a table, rather than in the query_result database table. The "what" parameter utilizes standard SQL, and specifies which fields from the queried database tables is returned. The extra_tables value is a string added to the query that specifies additional database tables to be joined to. It can be an empty or NULL string if the extra_where criteria does not utilize any database tables other than the table utilized by the saved query. Otherwise, the additional tables must be specified. The extra_where is additional 'where' criteria that will be added to the query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference - The name of the saved query to be executed.
- directory_path - (Optional) Available in V6.0R2 and above. This argument specifies the directory path of the saved query in order to find the correct query by name. This argument would be used when saving a query with the same name in different directories.
- t -
- what - string which may be empty or Null.
- extra_tables - string which may be empty or NULL.
- extra_where - string which may be empty or NULL.

**Throws**
- OException

**AvsFunction:** QUERY_ExecuteDirect

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, "", "", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }

### `append`

```java
public static int append(java.lang.String reference, int query_id) throws OException
```

Appends a query MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- reference - a string of reference
- query_id - the query id

**Throws**
- OException

**AvsFunction:** QUERY_Append

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `getQueryIdFromBrowser`

```java
public static int getQueryIdFromBrowser() throws OException
```

Gets the query id number from the current browser. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException - Exposed to OpenJVS only. This function will throw an exception if called from a toolkit application.

**AvsFunction:** QUERY_GetQueryIdFromBrowser

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int module_id, qid; String module; Table tblInfo = Table.tableNew(); //Refer to MODULE_NAME_TAG Enumerations for reference module_id = Ref.getModuleId(); module = Ref.getModuleName(); if (module_id == 0){ //In a Workflow OConsole.oprint("\nRunning in a WORKFLOW"); qid = Query.run("SAVED_QUERY_FOR_WORKFLOW"); } else { OConsole.oprint("\nRunning in:"+ module); //Retrieve qid from browser qid = Query.getQueryIdFromBrowser(); } tblInfo.addCol("col_1", COL_TYPE_ENUM.COL_INT); Query.tableLoadQueryResult(tblInfo, "col_1", qid); tblInfo.viewTable(); } }

### `getQueryNameFromBrowser`

```java
public static java.lang.String getQueryNameFromBrowser() throws OException
```

Gets the name of the saved query that was used to populate the current browser. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** QUERY_GetQueryNameFromBrowser

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table au, argt = Util.NULL_TABLE; int query_id, run_id, pfolio; String query_name; au = Query.updateCreateTableFromBrowser(); Query.updateBrowser(au); // save the criteria table - au - in argt for use in the main script argt.addCol("update_criteria", COL_TYPE_ENUM.COL_TABLE); if (argt.getNumRows() < 1){ argt.addRow(); } argt.setTable("update_criteria", 1, au); query_name = Query.getQueryNameFromBrowser(); Sim.createRevalTable(argt); query_id = Query.getQueryIdFromBrowser(); run_id = Sim.getNewSimRunId(query_id); Sim.prepareForReval(query_id, run_id); pfolio = Sim.getPfolio(); argt.setInt("QueryId", 1, query_id); argt.setInt("Portfolio", 1, pfolio); argt.setInt("SimRunId", 1, run_id); argt.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); argt.setString("QueryName", 1, query_name); Sim.cleanup(); } }

### `getQueryIdFromCaller`

```java
public static int getQueryIdFromCaller() throws OException
```

This function retrieves the associated query result id, set by the caller that executed the script. First tries to retrieve the query id set by the caller on the scriptdata structure. If no query id has been set, then it calls getQueryIdFromBrowser to try and retrieve the query id from the Browser (via the qreq field). If no valid query id exists, then 0 is returned. This function is similar to the function getQueryIdFromBrowser . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** QUERY_GetQueryIdFromCaller

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String select, from, where; int query_id; Table ab_tran_history; query_id = Query.getQueryIdFromCaller(); ab_tran_history = Table.tableNew(); select = "*"; from = " ab_tran_history_view, query_result"; where = "query_result.unique_id = " + query_id + " and ab_tran_history_view.tran_num = query_result.query_result"; try { DBaseTable.loadFromDbWithSQL(ab_tran_history, select, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran_history.destroy(); Util.exitFail(); } ab_tran_history.destroy(); } }

### `clear`

```java
public static void clear(int query_id) throws OException
```

Clear the data from the specified query MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - the query id

**Throws**
- OException

**AvsFunction:** QUERY_Clear

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id, query_id, ret, exit_fail; String simname, scen, index_name, query; Table simdef, result_list, reval_param, index_mod_list, reval_table, scen_results, tblData; result_list = Util.NULL_TABLE; reval_table = Util.NULL_TABLE; scen_results = Util.NULL_TABLE; exit_fail = 0; query_id = 0; index_mod_list = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(index_mod_list, "DISTINCT disc_index", "idx_def", "market = 0 and db_status = 1 and index_status = 2 and disc_index > 0 and disc_index < 1020020"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); index_mod_list.destroy(); Util.exitFail(); } query = "select ab_tran.ins_num, ab_tran.tran_num, ab_tran.deal_tracking_num, ab_tran.reference, ab_tran.internal_portfolio, ab_tran.ins_type, " + "ab_tran.ins_sub_type, ab_tran.tran_status, ab_tran.toolset, ab_tran.internal_bunit, ab_tran.start_date, ab_tran.maturity_date, ab_tran.reference " + "from ab_tran, header " + "where ab_tran.tran_status = 3 and header.ins_num = ab_tran.ins_num and ab_tran.toolset in(36) and ab_tran.trade_flag = 1 and ab_tran.deal_tracking_num not in(0)"; DBase.runSql(query); tblData = Table.tableNew(); ret = DBase.createTableOfQueryResults(tblData); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(ret, "DBASE_CreateTableOfQueryResults() failed")); exit_fail = 1; } else { try { query_id = Query.tableQueryInsert(tblData, "tran_num"); } catch (OException exception)( OConsole.oprint("Table query insert failed."); index_mod_list.destroy(); tblData.destroy(); Util.exitFail(); } simname = "Exposure SIM " + Ref.getUserName() + " " + OCalendar.formatDateInt(OCalendar.today()); reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); reval_table.setInt("QueryId", 1, query_id); reval_table.addCol("idx_mod_list", COL_TYPE_ENUM.COL_TABLE); reval_table.setTable("idx_mod_list", 1, index_mod_list); // Create Result list for use with SIM_RunRevalByParamFixed result_list = Sim.createResultListForSim(); SimResult.addResultForSim(result_list, SimResultType.create("PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_RESULT")); simdef = Sim.createSimDefTable(); if (Table.isTableValid(simdef) != 1){ OConsole.oprint("Unable to create simulation definition table"); exit_fail = 1; } else { simdef.setTableTitle(simname); simdef.viewTable(); Sim.addSimulation(simdef, simname); scen = "Base_mod"; if (Sim.addScenario(simdef, simname, scen) == Util.NULL_TABLE){ OConsole.oprint("Unable add scenario to simulation"); exit_fail = 1; } else { Sim.addResultListToScenario(simdef, simname, scen, result_list); for (int j = 1; j <= index_mod_list.getNumRows(); j ++){ index_id = index_mod_list.getInt("disc_index", j); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); if (Sim.addIndexEffectiveMod(simdef, simname, scen, index_name) == Util.NULL_TABLE){ OConsole.oprint("Unable to add index effective modification to scenario "); } else { Sim.setIndexEffectiveModValue(simdef, simname, scen, index_name, "=0.0"); // setting all of the discounting indexes to 0... turns off discounting } // Turn off The delta shift for Discounting Indexes if (Sim.addDeltaShiftMod(simdef, simname, scen, index_name) == Util.NULL_TABLE){ OConsole.oprint("Unable to add delta shift modification for index " + index_name); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, index_name, "=0.0"); } } // get rid of the spot delta // Turn off The delta shift for Discounting Indexes if (Sim.addDeltaShiftMod(simdef, simname, scen, "SPOT_PRICE") == Util.NULL_TABLE){ OConsole.oprint("Unable to set delta shift modification for SPOT_PRICE index"); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, "SPOT_PRICE", "=0.0"); } if (Sim.addDeltaShiftMod(simdef, simname, scen, "USD.CAD") == Util.NULL_TABLE){ OConsole.oprint("Unable to set delta shift modification for USD.CAD index"); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, "USD.CAD", "=0.0"); } reval_param = Table.tableNew(); Sim.createRevalTable(reval_param); reval_param.setInt("SimRunId", 1, -1); reval_param.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); reval_param.setInt("QueryId", 1, reval_table.getInt("QueryId", 1)); reval_param.setInt("Currency", 1, Ref.getLocalCurrency()); reval_param.setInt("SimDefId", 1, simdef.getInt("sim_def_id", 1)); reval_param.setTable("SimulationDef", 1, simdef); reval_param.viewTable(); reval_table.addCol("RevalParam", COL_TYPE_ENUM.COL_TABLE); reval_table.setTable("RevalParam", 1, reval_param); scen_results = Sim.runRevalByParamFixed(reval_table); scen_results.viewTable(); } } } if (query_id != 0){ Query.clear(query_id); } tblData.destroy(); if (Table.isTableValid(result_list) == 1){ result_list.destroy(); } if (Table.isTableValid(reval_table) == 1){ reval_table.destroy(); } if (Table.isTableValid(scen_results) == 1){ scen_results.destroy(); } if (exit_fail == 1){ Util.exitFail(); } else { Util.exitSucceed(); } } }

### `insert`

```java
public static int insert(int query_id, int value) throws OException
```

Inserts a value into an existing query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - the query id number
- value - the value

**Throws**
- OException

**AvsFunction:** QUERY_Insert

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `delete`

```java
public static int delete(int query_id, int value) throws OException
```

Deletes the specified value from a query. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- query_id - the query id number
- value - the value to remove.

**Throws**
- OException

**AvsFunction:** QUERY_Delete

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `cleanQueryTables`

```java
public static int cleanQueryTables() throws OException
```

Deletes unused information in the query_info and associated query result tables. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** QUERY_CleanQueryTables

**Example:** import com.olf.openjvs.*; public class CleanQueryTablesSample implements IScript { public static final int NO_OP_FLAG = 16; @Override public void execute(IContainerContext context) throws OException { // run in no-op mode to see what data would be deleted Table deletionLogOut = Table.tableNew(); Query.cleanQueryTables(NO_OP_FLAG, deletionLogOut); OConsole.oprint("Candidate deletion data:\n"); deletionLogOut.clearRows(); // clean up query data and log results to deletionLogOut Query.cleanQueryTables(0, deletionLogOut); OConsole.oprint("Deleted data:\n"); // clean up query data without logging Query.cleanQueryTables(); } }

### `cleanQueryTables`

```java
public static int cleanQueryTables(int what_to_run) throws OException
```

This function deletes unused information in the query_info and associated query result tables. To carry out a dry run of the function, run with the NO_OP flag of 16 passed as the 'what_to_run' parameter. The use of past flags for the 'what_to_run' parameter is deprecated and other flags will be ignored. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- what_to_run - Run with the NO_OP flag of 16 to carry out a dry-run of the function. Run with a 0 value to carry out the deletion.

**Returns:** com.olf.openjvs.enums.OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, another OLF_RETURN_* on failure

**Throws**
- OException

**AvsFunction:** QUERY_CleanQueryTables

**Example:** import com.olf.openjvs.*; public class CleanQueryTablesSample implements IScript { public static final int NO_OP_FLAG = 16; @Override public void execute(IContainerContext context) throws OException { // run in no-op mode to see what data would be deleted Table deletionLogOut = Table.tableNew(); Query.cleanQueryTables(NO_OP_FLAG, deletionLogOut); OConsole.oprint("Candidate deletion data:\n"); deletionLogOut.clearRows(); // clean up query data and log results to deletionLogOut Query.cleanQueryTables(0, deletionLogOut); OConsole.oprint("Deleted data:\n"); // clean up query data without logging Query.cleanQueryTables(); } }

### `cleanQueryTables`

```java
public static int cleanQueryTables(int what_to_run, Table deletion_log_out) throws OException
```

This function deletes unused information in the query_info and associated query result tables. Data regarding what information is/would be deleted is put into the 'deletion_log_out' parameter if supplied. To only retrieve deletion data, run with the NO_OP flag of 16 passed as the 'what_to_run' parameter. The use of past flags for the 'what_to_run' parameter is deprecated and other flags will be ignored. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- what_to_run - Run with the NO_OP flag of 16 to carry out a dry-run of the function
- deletion_log_out - Pass an initialized table to use as an out parameter recording data scheduled for or actually deleted depending on the NO_OP functionality

**Returns:** com.olf.openjvs.enums.OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, another OLF_RETURN_* on failure

**Throws**
- OException

**AvsFunction:** QUERY_CleanQueryTables

**Example:** import com.olf.openjvs.*; public class CleanQueryTablesSample implements IScript { public static final int NO_OP_FLAG = 16; @Override public void execute(IContainerContext context) throws OException { // run in no-op mode to see what data would be deleted Table deletionLogOut = Table.tableNew(); Query.cleanQueryTables(NO_OP_FLAG, deletionLogOut); OConsole.oprint("Candidate deletion data:\n"); deletionLogOut.clearRows(); // clean up query data and log results to deletionLogOut Query.cleanQueryTables(0, deletionLogOut); OConsole.oprint("Deleted data:\n"); // clean up query data without logging Query.cleanQueryTables(); } }

### `tableLoadQueryResult`

```java
public static int tableLoadQueryResult( Table table, int col, int query_id) throws OException
```

Loads results for the specified query id from the query_result database table into dest_table. The results are returned in the column specified by dest_col. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive the returned query results.
- col - The number of the column in which the query results are to be returned.
- query_id - The query id for which results are to be retrieved.

**Throws**
- OException

**AvsFunction:** TABLE_LoadQueryResult

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }

### `tableLoadQueryResult`

```java
public static int tableLoadQueryResult( Table table, java.lang.String col, int query_id) throws OException
```

Loads results for the specified query id from the query_result database table into dest_table. The results are returned in the column specified by dest_colname. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to receive the returned query results.
- col - The name of the column in which the query results are to be returned.
- query_id - The query id for which results are to be retrieved.

**Throws**
- OException

**AvsFunction:** TABLE_LoadQueryResultN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, "deal_num", qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }

### `tableQueryInsert`

```java
public static int tableQueryInsert( Table table, int col) throws OException
```

Insert a column of values into a query. This method only works on the COL_TYPE_ENUM.COL_INT and COL_TYPE_ENUM.COL_INT64 column types. If the column type is COL_TYPE_ENUM.COL_INT the default query table is query_result. If the column type is COL_TYPE_ENUM.COL_INT64 then the default query table is query_result64. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the method automatically makes the data set unique in the database. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data to be inserted.
- col - The number of the column containing the data to insert.

**Returns:** This method returns a valid query id on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_QueryInsert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, 1); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }

### `tableQueryInsert`

```java
public static int tableQueryInsert( Table table, int col, java.lang.String result_table) throws OException
```

Insert a column of values into a query. This method only works on the COL_TYPE_ENUM.COL_INT and COL_TYPE_ENUM.COL_INT64 column types. If the column type is COL_TYPE_ENUM.COL_INT the default query table is query_result. If the column type is COL_TYPE_ENUM.COL_INT64 then the default query table is query_result64. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the method automatically makes the data set unique in the database. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data to be inserted.
- col - The number of the column containing the data to insert.
- result_table - Optional query result table name. NOTE: Starting in V11.0, scripts can store database results within the database table "query_result_plugin" instead of the generally shared "query_result" database table. This can help with overall performance of the system by reducing the amount of data that is accessed within the shared query_result table.

**Returns:** This method returns a valid query id on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_QueryInsert

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, 1, "query_result"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }

### `tableQueryInsert`

```java
public static int tableQueryInsert( Table table, java.lang.String col) throws OException
```

Insert a column of values into a query. This method only works on the COL_TYPE_ENUM.COL_INT and COL_TYPE_ENUM.COL_INT64 column types. If the column type is COL_TYPE_ENUM.COL_INT the default query table is query_result. If the column type is COL_TYPE_ENUM.COL_INT64 then the default query table is query_result64. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the method automatically makes the data set unique in the database. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data to be inserted.
- col - The name of the column containing the data to insert.

**Returns:** This method returns a valid query id on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_QueryInsertN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }

### `tableQueryInsert`

```java
public static int tableQueryInsert( Table table, java.lang.String col, java.lang.String result_table) throws OException
```

Insert a column of values into a query. This method only works on the COL_TYPE_ENUM.COL_INT and COL_TYPE_ENUM.COL_INT64 column types. If the column type is COL_TYPE_ENUM.COL_INT the default query table is query_result. If the column type is COL_TYPE_ENUM.COL_INT64 then the default query table is query_result64. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the method automatically makes the data set unique in the database. This function requires a call to clear (id) after use. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data to be inserted.
- col - The name of the column of data to insert.
- result_table - Optional query result table name. NOTE: Starting in V11.0, scripts can store database results within the database table "query_result_plugin" instead of the generally shared "query_result" database table. This can help with overall performance of the system by reducing the amount of data that is accessed within the shared query_result table.

**Returns:** This method returns a valid query id on success and throws an OException on failure.

**Throws**
- OException

**AvsFunction:** TABLE_QueryInsertN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num", "query_result"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }

### `tableInsertColIntoQuery`

```java
public static int tableInsertColIntoQuery( Table table, int col, int query_id) throws OException
```

Insert a column of information into a query id. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the returns values must be unique. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table variable
- col - the column number
- query_id - the query id number

**Throws**
- OException

**AvsFunction:** TABLE_InsertColIntoQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = 123456; Query.tableInsertColIntoQuery(tblTrades, 1, qid); //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }

### `tableInsertColIntoQuery`

```java
public static int tableInsertColIntoQuery( Table table, java.lang.String col, int query_id) throws OException
```

Insert a column of information into a query id. Prior to V50, the query results generated by this function could contain duplicate values. After V50, the returns values must be unique. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table variable
- col - the column name
- query_id - the query id number

**Throws**
- OException

**AvsFunction:** TABLE_InsertColIntoQueryN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = 123456; Query.tableInsertColIntoQuery(tblTrades, "deal_num", qid); //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }

### `delete`

```java
public static int delete(int query_id, int value1, int value2) throws OException
```

Deletes a compound key consisting of two integers from a query result table, such as query_result2_acs. The key is specified by the value1 and value 2 parameters. The query_id parameter specifies the unique id of the query request. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- query_id - The unique_id of the query
- value1 - First integer of the compound key
- value2 - Second integer of the compound key

**Returns:** OLF_RETURN_*

**Throws**
- OException - Throws OException upon failure.

**AvsFunction:** QUERY_DeleteWithCompoundKey

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677, 88893 from query Query.delete(query_id, 36677, 88893); //Re-add 36677, 77793 to query Query.insert(query_id, 36677, 77793); before_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(before_table, what, from, where); //Append the current query loaded in browser to other query query_name2 =Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(after_table, what, from, where); before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `insert`

```java
public static int insert(int query_id, int value1, int value2) throws OException
```

Inserts a compound key consisting of two integers into a query result table, such as query_result2_acs. The key is specified by the value1 and value 2 parameters. The query_id parameter specifies the unique id of the query request. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- query_id - The unique_id of the query
- value1 - First integer of the compound key
- value2 - Second integer of the compound key

**Returns:** OLF_RETURN_*

**Throws**
- OException - Throws OException upon failure.

**AvsFunction:** QUERY_InsertWithCompoundKey

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677, 88893 from query Query.delete(query_id, 36677, 88893); //Re-add 36677, 77793 to query Query.insert(query_id, 36677, 77793); before_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(before_table, what, from, where); //Append the current query loaded in browser to other query query_name2 =Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(after_table, what, from, where); before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `getQueryResultTableNames`

```java
public static Table getQueryResultTableNames() throws OException
```

The method returns a table that contains one column, populated with all of the possible names of the query result tables. PREREQUISITES: No Prerequisites. MINIMUM_SYSTEM_VERSION: V10 SECURITY: There is no Sequrity Privilege required. SPECIFIC_CONTEXT: No Specific Context required.

**Returns:** It will return a new Table with one column named "result_table", populated with all of the possible query result table names.

**Throws**
- OException - If the method cannot create a valid Table or a valid HPA an exception will be thrown.

**AvsFunction:** SCRIPT_GetQueryResultTableNames

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DTS82037 implements IScript { public void execute(IContainerContext context) throws OException { Table tblTable; int qid; tblTable = Table.tableNew(); tblTable.addCol("Value", COL_TYPE_ENUM.COL_INT, "Value"); tblTable.addNumRows(5); tblTable.setInt("Value", 1, 1); tblTable.setInt("Value", 2, 2); tblTable.setInt("Value", 3, 3); tblTable.setInt("Value", 4, 4); tblTable.setInt("Value", 5, 5); qid = Query.tableQueryInsert(tblTable, "Value", "query_result_plugin"); tblTable.viewTable(); tblTable.destroy(); tblTable = Query.getQueryResultTableNames(); tblTable.viewTable(); tblTable.destroy(); } }

### `getResultTableForId`

```java
public static java.lang.String getResultTableForId(int query_request_id) throws OException
```

The method retrieves the name of the query result table associated with the query request id (unique_id) specified. MINIMUM_SYSTEM_VERSION: V100R2

**Parameters**
- query_request_id - The query request id (unique_id) for which a result table name is expected.

**Returns:** The method returns a query result table name upon success and returns NULL otherwise.

**Throws**
- OException - An OException will be thrown if there is no entry in query_info for the query request id.

**AvsFunction:** SCRIPT_QUERY_GetResultTableForId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq = QueryRequest.loadSavedQuery(20296); int query_id = qreq.executeQuery(); String result_table = Query.queryGetResultTableForId(query_id); } }

### `insert`

```java
public static int insert(int query_id, long value) throws OException
```

Inserts a 64bit integer value to the query results table for a given query result id. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - A unque query result id.
- value - Value to be inserted.

**Returns:** OLF_RETURN_SUCCEED if successful.

**Throws**
- OException - OException will be thrown on failure.

**AvsFunction:** SCRIPT_QUERY_Insert64

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; long value = 36677; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, value); //Re-add 36677 to query Query.insert(query_id, value); before_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

### `delete`

```java
public static int delete(int query_id, long value) throws OException
```

Deletes the specified value from a query result table for a given query result id. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - A unique query result id
- value - value to be deleted

**Returns:** OLF_RETURN_SUCCEED if successful.

**Throws**
- OException - An OException will be thrown upon failure.

**AvsFunction:** SCRIPT_QUERY_Delete64

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; long value = 36677; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, value); //Re-add 36677 to query Query.insert(query_id, value); before_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name, 0); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_tbl; String query_name, extra_tables = "", extra_where = ""; int qid; query_tbl = Table.tableNew(); query_name = "EOD_Base"; qid = Query.run(query_name, "/Query/myspecialqueryies", extra_tables, extra_where); // runs saved query in specified directory and gets query id. OConsole.oprint(qid); // show query id on console // will load all tran_nums for query from the query_result table try { DBaseTable.loadFromDbWithSQL(query_tbl, "query_result.query_result", "query_result", "query_result.unique_id = " + qid); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); query_tbl.destroy(); Util.exitFail(); } // display all tran_nums for query query_tbl.viewTable(); // delete the table variable query_tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, "", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table tblTrades; tblTrades = Table.tableNew(); retval = Query.executeDirect("OpenJVS_Example2", "", tblTrades, "", "", ""); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tblTrades.viewTable(); OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } tblTrades.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int module_id, qid; String module; Table tblInfo = Table.tableNew(); //Refer to MODULE_NAME_TAG Enumerations for reference module_id = Ref.getModuleId(); module = Ref.getModuleName(); if (module_id == 0){ //In a Workflow OConsole.oprint("\nRunning in a WORKFLOW"); qid = Query.run("SAVED_QUERY_FOR_WORKFLOW"); } else { OConsole.oprint("\nRunning in:"+ module); //Retrieve qid from browser qid = Query.getQueryIdFromBrowser(); } tblInfo.addCol("col_1", COL_TYPE_ENUM.COL_INT); Query.tableLoadQueryResult(tblInfo, "col_1", qid); tblInfo.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table au, argt = Util.NULL_TABLE; int query_id, run_id, pfolio; String query_name; au = Query.updateCreateTableFromBrowser(); Query.updateBrowser(au); // save the criteria table - au - in argt for use in the main script argt.addCol("update_criteria", COL_TYPE_ENUM.COL_TABLE); if (argt.getNumRows() < 1){ argt.addRow(); } argt.setTable("update_criteria", 1, au); query_name = Query.getQueryNameFromBrowser(); Sim.createRevalTable(argt); query_id = Query.getQueryIdFromBrowser(); run_id = Sim.getNewSimRunId(query_id); Sim.prepareForReval(query_id, run_id); pfolio = Sim.getPfolio(); argt.setInt("QueryId", 1, query_id); argt.setInt("Portfolio", 1, pfolio); argt.setInt("SimRunId", 1, run_id); argt.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); argt.setString("QueryName", 1, query_name); Sim.cleanup(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String select, from, where; int query_id; Table ab_tran_history; query_id = Query.getQueryIdFromCaller(); ab_tran_history = Table.tableNew(); select = "*"; from = " ab_tran_history_view, query_result"; where = "query_result.unique_id = " + query_id + " and ab_tran_history_view.tran_num = query_result.query_result"; try { DBaseTable.loadFromDbWithSQL(ab_tran_history, select, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran_history.destroy(); Util.exitFail(); } ab_tran_history.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id, query_id, ret, exit_fail; String simname, scen, index_name, query; Table simdef, result_list, reval_param, index_mod_list, reval_table, scen_results, tblData; result_list = Util.NULL_TABLE; reval_table = Util.NULL_TABLE; scen_results = Util.NULL_TABLE; exit_fail = 0; query_id = 0; index_mod_list = Table.tableNew(); try { DBaseTable.loadFromDbWithSQL(index_mod_list, "DISTINCT disc_index", "idx_def", "market = 0 and db_status = 1 and index_status = 2 and disc_index > 0 and disc_index < 1020020"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); index_mod_list.destroy(); Util.exitFail(); } query = "select ab_tran.ins_num, ab_tran.tran_num, ab_tran.deal_tracking_num, ab_tran.reference, ab_tran.internal_portfolio, ab_tran.ins_type, " + "ab_tran.ins_sub_type, ab_tran.tran_status, ab_tran.toolset, ab_tran.internal_bunit, ab_tran.start_date, ab_tran.maturity_date, ab_tran.reference " + "from ab_tran, header " + "where ab_tran.tran_status = 3 and header.ins_num = ab_tran.ins_num and ab_tran.toolset in(36) and ab_tran.trade_flag = 1 and ab_tran.deal_tracking_num not in(0)"; DBase.runSql(query); tblData = Table.tableNew(); ret = DBase.createTableOfQueryResults(tblData); if (ret != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint(DBUserTable.dbRetrieveErrorInfo(ret, "DBASE_CreateTableOfQueryResults() failed")); exit_fail = 1; } else { try { query_id = Query.tableQueryInsert(tblData, "tran_num"); } catch (OException exception)( OConsole.oprint("Table query insert failed."); index_mod_list.destroy(); tblData.destroy(); Util.exitFail(); } simname = "Exposure SIM " + Ref.getUserName() + " " + OCalendar.formatDateInt(OCalendar.today()); reval_table = Table.tableNew(); Sim.createRevalTable(reval_table); reval_table.setInt("QueryId", 1, query_id); reval_table.addCol("idx_mod_list", COL_TYPE_ENUM.COL_TABLE); reval_table.setTable("idx_mod_list", 1, index_mod_list); // Create Result list for use with SIM_RunRevalByParamFixed result_list = Sim.createResultListForSim(); SimResult.addResultForSim(result_list, SimResultType.create("PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_RESULT")); simdef = Sim.createSimDefTable(); if (Table.isTableValid(simdef) != 1){ OConsole.oprint("Unable to create simulation definition table"); exit_fail = 1; } else { simdef.setTableTitle(simname); simdef.viewTable(); Sim.addSimulation(simdef, simname); scen = "Base_mod"; if (Sim.addScenario(simdef, simname, scen) == Util.NULL_TABLE){ OConsole.oprint("Unable add scenario to simulation"); exit_fail = 1; } else { Sim.addResultListToScenario(simdef, simname, scen, result_list); for (int j = 1; j <= index_mod_list.getNumRows(); j ++){ index_id = index_mod_list.getInt("disc_index", j); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); if (Sim.addIndexEffectiveMod(simdef, simname, scen, index_name) == Util.NULL_TABLE){ OConsole.oprint("Unable to add index effective modification to scenario "); } else { Sim.setIndexEffectiveModValue(simdef, simname, scen, index_name, "=0.0"); // setting all of the discounting indexes to 0... turns off discounting } // Turn off The delta shift for Discounting Indexes if (Sim.addDeltaShiftMod(simdef, simname, scen, index_name) == Util.NULL_TABLE){ OConsole.oprint("Unable to add delta shift modification for index " + index_name); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, index_name, "=0.0"); } } // get rid of the spot delta // Turn off The delta shift for Discounting Indexes if (Sim.addDeltaShiftMod(simdef, simname, scen, "SPOT_PRICE") == Util.NULL_TABLE){ OConsole.oprint("Unable to set delta shift modification for SPOT_PRICE index"); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, "SPOT_PRICE", "=0.0"); } if (Sim.addDeltaShiftMod(simdef, simname, scen, "USD.CAD") == Util.NULL_TABLE){ OConsole.oprint("Unable to set delta shift modification for USD.CAD index"); } else { Sim.setDeltaShiftModValue(simdef, simname, scen, "USD.CAD", "=0.0"); } reval_param = Table.tableNew(); Sim.createRevalTable(reval_param); reval_param.setInt("SimRunId", 1, -1); reval_param.setInt("RunType", 1, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE.toInt()); reval_param.setInt("QueryId", 1, reval_table.getInt("QueryId", 1)); reval_param.setInt("Currency", 1, Ref.getLocalCurrency()); reval_param.setInt("SimDefId", 1, simdef.getInt("sim_def_id", 1)); reval_param.setTable("SimulationDef", 1, simdef); reval_param.viewTable(); reval_table.addCol("RevalParam", COL_TYPE_ENUM.COL_TABLE); reval_table.setTable("RevalParam", 1, reval_param); scen_results = Sim.runRevalByParamFixed(reval_table); scen_results.viewTable(); } } } if (query_id != 0){ Query.clear(query_id); } tblData.destroy(); if (Table.isTableValid(result_list) == 1){ result_list.destroy(); } if (Table.isTableValid(reval_table) == 1){ reval_table.destroy(); } if (Table.isTableValid(scen_results) == 1){ scen_results.destroy(); } if (exit_fail == 1){ Util.exitFail(); } else { Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, 36677); //Re-add 36677 to query Query.insert(query_id, 36677); before_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class CleanQueryTablesSample implements IScript { public static final int NO_OP_FLAG = 16; @Override public void execute(IContainerContext context) throws OException { // run in no-op mode to see what data would be deleted Table deletionLogOut = Table.tableNew(); Query.cleanQueryTables(NO_OP_FLAG, deletionLogOut); OConsole.oprint("Candidate deletion data:\n"); deletionLogOut.clearRows(); // clean up query data and log results to deletionLogOut Query.cleanQueryTables(0, deletionLogOut); OConsole.oprint("Deleted data:\n"); // clean up query data without logging Query.cleanQueryTables(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, "deal_num", qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, 1); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, 1, "query_result"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); try { qid = Query.tableQueryInsert(tblTrades, "deal_num", "query_result"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tblTrades.destroy(); Util.exitFail(); } retval = TradeMaint.tmaintRebookTradeGivenQuery(qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nRebooked Trades"); } else { OConsole.oprint("\nFailed to Rebook Trades"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = 123456; Query.tableInsertColIntoQuery(tblTrades, 1, qid); //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int qid, retval; Table tblTrades; tblTrades = Table.tableNew(); tblTrades.addCol("deal_num", COL_TYPE_ENUM.COL_INT); tblTrades.addNumRows(2); tblTrades.setInt(1, 1, 36621); tblTrades.setInt(1, 1, 36624); qid = 123456; Query.tableInsertColIntoQuery(tblTrades, "deal_num", qid); //Reload information into table tblTrades.clearRows(); retval = Query.tableLoadQueryResult(tblTrades, 1, qid); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nReloaded Deal Nums"); } else { OConsole.oprint("\nFailed to Reload Deal Nums"); } Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677, 88893 from query Query.delete(query_id, 36677, 88893); //Re-add 36677, 77793 to query Query.insert(query_id, 36677, 77793); before_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(before_table, what, from, where); //Append the current query loaded in browser to other query query_name2 =Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result1, query_result2"; from = "query_result2_acs"; where = "unique_id = " + Str.intToStr(query_id); DBaseTable.loadFromDbWithSQL(after_table, what, from, where); before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DTS82037 implements IScript { public void execute(IContainerContext context) throws OException { Table tblTable; int qid; tblTable = Table.tableNew(); tblTable.addCol("Value", COL_TYPE_ENUM.COL_INT, "Value"); tblTable.addNumRows(5); tblTable.setInt("Value", 1, 1); tblTable.setInt("Value", 2, 2); tblTable.setInt("Value", 3, 3); tblTable.setInt("Value", 4, 4); tblTable.setInt("Value", 5, 5); qid = Query.tableQueryInsert(tblTable, "Value", "query_result_plugin"); tblTable.viewTable(); tblTable.destroy(); tblTable = Query.getQueryResultTableNames(); tblTable.viewTable(); tblTable.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { QueryRequest qreq = QueryRequest.loadSavedQuery(20296); int query_id = qreq.executeQuery(); String result_table = Query.queryGetResultTableForId(query_id); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; long value = 36677; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, value); //Re-add 36677 to query Query.insert(query_id, value); before_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table before_table, after_table; String query_name, what, from, where; String query_name2; int query_id, return_status; long value = 36677; // TestQuery is the name of a saved query. query_name = "OpenJVS_Glossary"; query_id = Query.run(query_name); //Remove 36677 from query Query.delete(query_id, value); //Re-add 36677 to query Query.insert(query_id, value); before_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(before_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); Util.exitFail(); } //Append the current query loaded in browser to other query query_name2 = Query.getQueryNameFromBrowser(); return_status = Query.append(query_name2, query_id); OConsole.oprint("\n Ret Status = "); OConsole.oprint(return_status); after_table = Table.tableNew(); what = "query_result"; from = "query_result64"; where = "unique_id = " + Str.intToStr(query_id); try { DBaseTable.loadFromDbWithSQL(after_table, what, from, where); } catch (OException exception){ OConsole.oprint("Failed to load table from database"); before_table.destroy(); after_table.destroy(); Util.exitFail(); } before_table.viewTable(); after_table.viewTable(); Query.clear(query_id); before_table.destroy(); after_table.destroy(); } }
```

## Provenance

Embedded pages: `Query.html`, `Query_1.html`
