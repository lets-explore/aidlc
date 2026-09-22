# SimResult

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SimResult extends java.lang.Object`

This class provides functionality for handling simulation results generated after running a simulation reval

## Constructors

### `SimResult`

```java
public SimResult()
```

No description documented.

## Methods

### `getResultClass`

```java
public static int getResultClass( SimResultType result_type) throws OException
```

This method returns the result class for a given result type.

**Parameters**
- result_type - The result type

**Returns:** The RESULT_CLASS enumeration converted to an integer.

**Throws**
- OException

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table res_table, sim_results; int today, pfolio_id, res_class; today = OCalendar.today(); pfolio_id = Ref.getValue(PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); res_class = SimResult.getResultClass(SimResultType.create("PV_RESULT")); if (res_class == RESULT_CLASS.RESULT_TRAN.toInt()) { res_table = SimResult.getTranResults(sim_results); } else if (res_class == RESULT_CLASS.RESULT_TRAN_CUM.toInt()) { res_table = SimResult.getTranCumResults(sim_results); } else { res_table = SimResult.getTranLegResults(sim_results); } res_table.viewTable(); sim_results.destroy(); } }

### `addResultForSim`

```java
public static void addResultForSim( Table result_list, SimResultType result_type) throws OException
```

This method adds a result to a table.

**Parameters**
- result_list - The current list of results.
- result_type - The result type to add.

**Throws**
- OException

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table resultList; resultList = Table.tableNew("resultList"); resultList.addCol("result_type", COL_TYPE_ENUM.COL_INT); SimResult.addResultForSim(resultList, SimResultType.create("PV_RESULT")); resultList.viewTable(); resultList.destroy(); } }

### `tableLoadSimByPfolios`

```java
@Deprecated public static int tableLoadSimByPfolios( Table table, Table pfolio_list, Table restype_list, SIMULATION_RUN_TYPE run_type, int date) throws OException
```

Deprecated.

**Parameters**
- table -
- pfolio_list -
- restype_list -
- run_type - An integer code indicating the simulation run type to retrieve. See simulation_run_type_enumerations for valid result type ID numbers and their description.
- date -

**Throws**
- OException - Throws OException on error

**AvsFunction:** TABLE_LoadSimByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; int simResults; Table table, pfolio_list, restype_list; int run_type, date; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSimByPfolios(table, pfolio_list, restype_list, run_type, date); } }

### `tableLoadSrun`

```java
public static Table tableLoadSrun(int pfolio, SIMULATION_RUN_TYPE run_type, int date) throws OException
```

This function loads a saved set of simulation results from the database. Please be advised, if the 'cache_srun' argument is set 1 and this function is in a loop, you may run out of memory due to memory limitations. Use this function when simulation run type is user defined and have to be passed as an int. Use isTableValid () after this function call to confirm that a valid table was returned. In addition to the cache_srun parameter (described above), the caching parameter in setInt (reval_parameter, "ClearCache", 1, 1) can also be used to affect caching behavior. Setting the 'ClearCache' option to '1' will ensure that the simulation result and instrument caches are dropped once the associated simulation completes. Note: the main table returned should be destroyed. Any sub tables returned should not be individually destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. Possible values are (SIMULATION_RUN_TYPE.GEN_SIM_TYPE, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, SIMULATION_RUN_TYPE.BOD_SIM_TYPE, SIMULATION_RUN_TYPE.ARE_SIM_TYPE, SIMULATION_RUN_TYPE.NT_SIM_TYPE, SIMULATION_RUN_TYPE.AMD_SIM_TYPE, SIMULATION_RUN_TYPE.BNCHMRK_SIM_TYPE, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE, SIMULATION_RUN_TYPE.P_EOD_SIM_TYPE )
- date - The julian date of the saved simulation results.

**Throws**
- OException

**AvsFunction:** TABLE_LoadSrun

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type, date); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }

### `tableLoadSrun`

```java
public static Table tableLoadSrun(int pfolio, SIMULATION_RUN_TYPE run_type, int date, int cache_srun) throws OException
```

This function loads a saved set of simulation results from the database. Please be advised, if the 'cache_srun' argument is set 1 and this function is in a loop, you may run out of memory due to memory limitations. Use isTableValid () after this function call to confirm that a valid table was returned. In addition to the cache_srun parameter (described above), the caching parameter in setInt (reval_parameter, "ClearCache", 1, 1) can also be used to affect caching behavior. Setting the 'ClearCache' option to '1' will ensure that the simulation result and instrument caches are dropped once the associated simulation completes. Note: the main table returned should be destroyed. Any sub tables returned should not be individually destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. Possible values are (SIMULATION_RUN_TYPE.GEN_SIM_TYPE, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, SIMULATION_RUN_TYPE.BOD_SIM_TYPE, SIMULATION_RUN_TYPE.ARE_SIM_TYPE, SIMULATION_RUN_TYPE.NT_SIM_TYPE, SIMULATION_RUN_TYPE.AMD_SIM_TYPE, SIMULATION_RUN_TYPE.BNCHMRK_SIM_TYPE, SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE, SIMULATION_RUN_TYPE.P_EOD_SIM_TYPE )
- date - The julian date of the saved simulation results.
- cache_srun - This is an optional argument that is used to tell the system whether or not to cache the saved results in memory. The default value is 1. Zero is used to de-activate caching, 1 activates caching.

**Throws**
- OException - Throws OException on error

**AvsFunction:** TABLE_LoadSrun

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type, date, 0); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }

### `loadSingleResult`

```java
public static Table loadSingleResult(int pfolio, int run_type, int date, java.lang.String scenarioName, int result) throws OException
```

On success a Table will be returned representing the specified simulation result. On Failure an exception will be thrown with an appropriate error message. PREREQUISITES: Saved Simulation Results with the specified portfolio, run type, date, scenario, and result should available in the database. ASSOCIATED_GUI_PROCESS: A Right Click Menu item in Raw Results Viewer performs a similar operation MINIMUM_SYSTEM_VERSION: V18_0

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. The SIMULATION_RUN_TYPE enum provides the core values. User Defined Run Types should be referenced by their ID.
- date - The julian date of the saved simulation results.
- scenarioName - The name of the scenario where the single simulation result should be found.
- result - The id of the simulation result to retrieve. Use PFOLIO_RESULT_TYPE enum for core results or the id of the User Defined Simulation Result.

**Returns:** Returns a Table representing a single simulation result from the specified Portfolio, RunType, Date, and Scenario.

**Throws**
- OException - OExceptions will be thrown if the system can't find a simulation result that matches the specified inputs. Invalid portfolio id's, run types, dates, scenario names, or sim result types will cause an exception to occur

**AvsFunction:** TABLE_LoadSingleResult

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestLoadingSimResultsScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolioId = 20013; int revalType = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); int date = 37993; String scenarioName = "Base"; int result = PFOLIO_RESULT_TYPE.PV_RESULT.toInt(); boolean success = true; try { Table results = SimResult.loadSingleResult(pfolioId, revalType, date, scenarioName, result); if (results == null || !Table.isValidTable(results)) { success = false; } else if (results.getNumCols() <= 0 || results.getNumRows() <= 0) { success = false; results.destroy(); } else { System.out.println("Successfully retrieved single result for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " result: " + result); results.viewTable(); results.destroy(); } } catch(Exception e) { System.out.println("Error retrieving a single result for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " result: " + result + " Error: " + e.getMessage()); success = false; } if(success == false) throw new OException("Error calling SimResult.loadSingleResult"); } }

### `loadSpecifiedResults`

```java
public static Table loadSpecifiedResults(int pfolio, int run_type, int date, java.lang.String scenarioName, Table resultIds) throws OException
```

On success a Table will be returned representing the specified simulation results. On Failure an exception will be thrown with an appropriate error message. PREREQUISITES: Saved Simulation Results with the specified portfolio, run type, date, scenario, and result should available in the database. MINIMUM_SYSTEM_VERSION: V18_0

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. The SIMULATION_RUN_TYPE enum provides the core values. User Defined Run Types should be referenced by their ID.
- date - The julian date of the saved simulation results.
- scenarioName - The name of the scenario where the simulation results can be found.
- resultIds - A one column Table that represents result ids to retrieve. Use PFOLIO_RESULT_TYPE enum for core results or the id of the User Defined Simulation Results.

**Returns:** Returns a Table representing the specified collection of simulation result from the specified Portfolio, RunType, Date, and Scenario.

**Throws**
- OException - OExceptions will be thrown if the system can't find the simulation results that matche the specified inputs. Invalid portfolio id's, run types, dates, scenario names, or sim result types will cause an exception to occur

**AvsFunction:** TABLE_LoadSpecifiedResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestLoadingSimResultsScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolioId = 20013; int revalType = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); int date = 37993; String scenarioName = "Base"; int result = PFOLIO_RESULT_TYPE.PV_RESULT.toInt(); boolean success = true; try { Table resultIds = Table.tableNew(); resultIds.addCol("result_ids", COL_TYPE_ENUM.COL_INT); resultIds.addNumRows(5); resultIds.setInt(1, 1, PFOLIO_RESULT_TYPE.PV_RESULT.toInt()); resultIds.setInt(1, 2, PFOLIO_RESULT_TYPE.UNREALIZED_PNL_LTD_RESULT.toInt()); resultIds.setInt(1, 3, PFOLIO_RESULT_TYPE.PV_BY_LEG_RESULT.toInt()); resultIds.setInt(1, 4, PFOLIO_RESULT_TYPE.PNL_DETAIL_RESULT.toInt()); resultIds.setInt(1, 5, PFOLIO_RESULT_TYPE.INDEX_RATE_RESULT.toInt()); Table results = SimResult.loadSpecifiedResults(pfolioId, revalType, date, scenarioName, resultIds); if (results == null || !Table.isValidTable(results)) { success = false; } else if (results.getNumCols() <= 0 || results.getNumRows() <= 0) { success = false; results.destroy(); } else { System.out.println("Successfully retrieved specified results for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario); results.viewTable(); results.destroy(); } resultIds.destroy(); } catch(Exception e) { System.out.println("Error retrieving specified results for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " Error: " + e.getMessage()); success = false; resultIds.destroy(); } if(success == false) throw new OException("Error calling SimResult.loadSpecifiedResults"); } }

### `findGenResultTable`

```java
public static Table findGenResultTable( Table gen, int type, int ins_type, int disc_index, int proj_index) throws OException
```

Find the table in the general result table for specified criteria. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gen - the general result table
- type - the result type
- ins_type - the instrument type. The value of -2 will act as a wildcard. It will consider any ins_type in the table, a match.
- disc_index - the discount index id. The value of -2 will act as a wildcard. It will consider any disc_index in the table, a match.
- proj_index - the projection index id. Any value <=0 (including -2) will make the function consider any proj_index in the table a match.

**Throws**
- OException

**AvsFunction:** RESULT_FindGenResultTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i, i_expdate, i_pfolio; Table t_result, t_pfolio = Util.NULL_TABLE, sim_results = Util.NULL_TABLE, gen_results = Util.NULL_TABLE, fx_table = Util.NULL_TABLE, argt = Util.NULL_TABLE; String s_expdate; body: { t_result = argt.getTable("script_source_table", 1); if (t_result.getNumRows() > 0){ i_expdate = argt.getInt("expdate", 1); s_expdate = OCalendar.formatDateInt(i_expdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); t_pfolio = Table.tableNew(); //DBaseTable.loadFromDbWithSQL(t_pfolio, "internal_portfolio", "ab_tran", "tran_num = " + t_result.getInt("tran_num", 1)); DBaseTable.loadFromDbWithWhatWhere(t_pfolio, "ab_tran", argt.getTable("tran_num_table", 1), "internal_portfolio", "tran_num > 0"); if (t_pfolio.getNumRows() <= 0){ OConsole.oprint("WARNING: Empty portfolio list. There's nothing to convert to local currency\n"); break body; } for (i = t_pfolio.getNumRows(); i>0; i--){ i_pfolio = t_pfolio.getInt(1, i); sim_results = SimResult.tableLoadSrun(i_pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, i_expdate, 0); if (sim_results.getNumRows() > 0) t_result.addCol("spot_fx", COL_TYPE_ENUM.COL_DOUBLE); t_result.select(fx_table, "result(spot_fx)", "id EQ $currency"); t_result.mathDivCol("amount", "spot_fx", "amount"); t_result.setColValInt("currency", Ref.getLocalCurrency()); t_result.delCol("spot_fx"); break body; } gen_results = SimResult.getGenResults(sim_results); fx_table = SimResult.findGenResultTable(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT.toInt(), 0, 0, 0); if (fx_table.getNumRows() <= 0){ OConsole.oprint("ERROR: FX rates for date " + s_expdate + " don't exist.\nCannot convert to local currency\n"); break body; } t_result.addCol("spot_fx", COL_TYPE_ENUM.COL_DOUBLE); t_result.select(fx_table, "result(spot_fx)", "id EQ $currency"); t_result.mathDivCol("amount", "spot_fx", "amount"); t_result.setColValInt("currency", Ref.getLocalCurrency()); t_result.delCol("spot_fx"); } } t_pfolio.destroy(); sim_results.destroy(); } }

### `findGenResultRow`

```java
public static int findGenResultRow( Table gen, int type, int ins_type, int disc_index, int proj_index) throws OException
```

This function is used to find a specific row in the general results sub-table of a simulation results table. A value of -2 can be used for ins_type, disc_index, and proj_index fields. This tells the function to ignore that field in the search. The result type of the result row to find. The general results sub-table of a simulation results table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gen - the general result table
- type - the result type
- ins_type - The value in the ins_type column of the gen_results table to find.
- disc_index - The value in the disc_idx column of the gen_results table to find.
- proj_index - The value in the proj_idx column of the gen_results table to find.

**Throws**
- OException

**AvsFunction:** RESULT_FindGenResultRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table sim_results, gen_results; today = OCalendar.today(); pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); gen_results = SimResult.getGenResults(sim_results); if (SimResult.findGenResultRow(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT.toInt(),-2,-2,-2) <= 0) { OConsole.oprint("No FX Results in the reval\n"); sim_results.destroy(); Util.exitFail(); } OConsole.oprint("FX Results Found\n"); sim_results.destroy(); Util.exitSucceed(); } }

### `getGenResultTables`

```java
public static Table getGenResultTables( Table gen, int type) throws OException
```

This function is typically used when you need to use the specified sim results, but do not need to save changes to them. If you need to save changes to the specified sim results, see the findGenResultTable () function. This table should be freed by the caller. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gen - the general results table
- type - the result type

**Throws**
- OException

**AvsFunction:** RESULT_GetGenResultTables

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_results, gen_result_table, proj_cash_table, known_cash_table, results_table = Util.NULL_TABLE, proj_cash_results_table = Util.NULL_TABLE, known_cash_results_table = Util.NULL_TABLE, resultList = Util.NULL_TABLE; Reval ins_data = Util.NULL_REVAL_DATA; int num_proj_rows, num_cash_rows, new_row, ins_num_col = 0, ins_num = 0, int_bunit_col = 0, int_lentity_col = 0, int_portfolio_col = 0, ext_bunit_col = 0, ext_lentity_col = 0, ext_portfolio_col = 0; String int_bunit_str = "", int_lentity_str = "", int_portfolio_str = "", ext_bunit_str = "", ext_lentity_str = "", ext_portfolio_str = ""; // run the simulation and get project cash and known cash results and copy the results to results_table sim_results = ins_data.computeResults(resultList); gen_result_table = SimResult.getGenResults(sim_results); proj_cash_table = SimResult.getGenResultTables(gen_result_table, PFOLIO_RESULT_TYPE.CFLOW_PROJECTED_BY_DEAL_RESULT.toInt()); known_cash_table = SimResult.getGenResultTables(gen_result_table, PFOLIO_RESULT_TYPE.CFLOW_FUTURE_BY_DEAL_RESULT.toInt()); if (proj_cash_table.getNumRows() > 0) { proj_cash_results_table = proj_cash_table.getTable("results", 1); } if (known_cash_table.getNumRows() > 0) { known_cash_results_table = known_cash_table.getTable("results", 1); } num_proj_rows = proj_cash_results_table.getNumRows(); num_cash_rows = known_cash_results_table.getNumRows(); for (int row = 1; row <= num_proj_rows; row++) { new_row = results_table.addRow(); results_table.setInt(ins_num_col, new_row, ins_num); results_table.setString(int_bunit_col, new_row, int_bunit_str); results_table.setString(int_lentity_col, new_row, int_lentity_str); results_table.setString(int_portfolio_col, new_row, int_portfolio_str); results_table.setString(ext_bunit_col, new_row, ext_bunit_str); results_table.setString(ext_lentity_col, new_row, ext_lentity_str); results_table.setString(ext_portfolio_col, new_row, ext_portfolio_str); results_table.setInt("cflow_date_col", new_row, proj_cash_results_table.getInt("cflow_date", row)); results_table.setDouble("cflow_col", new_row, proj_cash_results_table.getDouble("cflow", row)); results_table.setDouble("df_col", new_row, proj_cash_results_table.getDouble("df", row)); results_table.setInt("ins_seq_num_col", new_row, proj_cash_results_table.getInt("ins_seq_num", row)); results_table.setInt("currency_col", new_row, proj_cash_results_table.getInt("currency", row)); results_table.setInt("result_type_col", new_row, 1); // "Future Projected Cash" } proj_cash_table.destroy(); known_cash_table.destroy(); sim_results.destroy(); } }

### `getTranResults`

```java
public static Table getTranResults( Table sim_results) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results -

**Throws**
- OException

**AvsFunction:** RESULT_GetTranResults

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today -1 ; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } }

### `getTranResults`

```java
public static Table getTranResults( Table sim_results, int scenario) throws OException
```

Get the transaction results MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results - the sim result table name
- scenario - the scenario number (Optional, default value is 1, the first scenario)

**Throws**
- OException

**AvsFunction:** RESULT_GetTranResults

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0, scenario = 1; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod, scenario); gen_results_tod = SimResult.getGenResults(sim_results_tod, scenario); tran_results_yest = SimResult.getTranResults(sim_results_yest, scenario); gen_results_yest = SimResult.getGenResults(sim_results_yest, scenario); } }

### `getTranCumResults`

```java
public static Table getTranCumResults( Table sim_results) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results -

**Throws**
- OException

**AvsFunction:** RESULT_GetTranCumResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_today = Util.NULL_TABLE, sim_yesterday = Util.NULL_TABLE, tran_results, tran_results_yest, cum_results, deal_nums, ab_tran; int scenario = 0, portfolio, sim_run_type; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); date = OCalendar.today(); sim_today= SimResult.tableLoadSrun(portfolio, sim_run_type, date); sim_yest = SimResult.tableLoadSrun(portfolio, sim_run_type, date-1); // Check to see if there were any results for today. Alert the user is otherwise if (Table.isTableValid(sim_today) == 0) { sim_today.destroy(); sim_yesterday.destroy(); OConsole.oprint("\nNo EOD results for Portfolio: ***"); OConsole.oprint(pfolio_name); OConsole.oprint("*** for TODAY so I am skipping this Portfolio and moving on to the next one."); } tran_results = SimResult.getTranResults(sim_today); tran_results_yest = SimResult.getTranResults(sim_yesterday); cum_results = SimResult.getTranCumResults(sim_today); deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); cum_results.copyColDistinct("deal_num", deal_nums, "deal_tracking_num"); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("trade_date", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("ins_type", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status in (3,4)"); //Continue with populating table~ } }

### `getTranCumResults`

```java
public static Table getTranCumResults( Table sim_results, int scenario) throws OException
```

Get the transaction cumulative results MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results - the simulation result table
- scenario - the scenario number(Optional, default value is 1, the first scenario)

**Throws**
- OException

**AvsFunction:** RESULT_GetTranCumResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_today = Util.NULL_TABLE, sim_yesterday = Util.NULL_TABLE, tran_results, tran_results_yest, cum_results, deal_nums, ab_tran; int scenario = 0, portfolio, sim_run_type; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); date = OCalendar.today(); sim_today= SimResult.tableLoadSrun(portfolio, sim_run_type, date); sim_yest = SimResult.tableLoadSrun(portfolio, sim_run_type, date-1); // Check to see if there were any results for today. Alert the user is otherwise if (Table.isTableValid(sim_today) == 0) { sim_today.destroy(); sim_yesterday.destroy(); OConsole.oprint("\nNo EOD results for Portfolio: ***"); OConsole.oprint(pfolio_name); OConsole.oprint("*** for TODAY so I am skipping this Portfolio and moving on to the next one."); } tran_results = SimResult.getTranResults(sim_today); tran_results_yest = SimResult.getTranResults(sim_yesterday); cum_results = SimResult.getTranCumResults(sim_today, scenario); deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); cum_results.copyColDistinct("deal_num", deal_nums, "deal_tracking_num"); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("trade_date", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("ins_type", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status in (3,4)"); //Continue with populating table~ } }

### `getTranLegResults`

```java
public static Table getTranLegResults( Table sim_results) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results -

**Throws**
- OException

**AvsFunction:** RESULT_GetTranLegResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list = Util.NULL_TABLE, saved_sim_res, leg_result, saved_leg_res, output = Util.NULL_TABLE, maturity_table = Util.NULL_TABLE; int i_pfolio, i_prev_pfolio = 0, exp_date = 0, eom_date = 0; String what, sexp_date = ""; // For each portfolio/date combination retrieve saved EOD results for (int i = 1; i <= pfolio_list.getNumRows(); i++){ i_pfolio = pfolio_list.getInt("internal_portfolio", i); if (i_pfolio != i_prev_pfolio){ saved_sim_res = Acct.getSimForDate(i_pfolio, exp_date); leg_result = SimResult.getTranLegResults(saved_sim_res); if (leg_result.getNumRows() > 0){ saved_leg_res = leg_result.copyTable(); saved_leg_res.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); for (int j = 1; j <=saved_leg_res.getNumRows(); j++){ saved_leg_res.setInt("period_end_date", j, Math.doubleToInt(saved_leg_res.getDouble("196", j))); } what = "deal_num, ins_num, deal_leg, #PFOLIO_RESULT_TYPE.PV_TOTAL_BY_LEG_RESULT(amount)"; output.select(saved_leg_res, what, "period_end_date GT " + eom_date); maturity_table.select(saved_leg_res, what, "period_end_date EQ 0"); saved_leg_res.destroy(); } else { OConsole.oprint("\n========================================\n"); OConsole.oprint("\nCould not find saved results for portfolio " + i_pfolio + " on " + sexp_date + " date. Results could not be posted."); } //Continue with script } } } }

### `getTranLegResults`

```java
public static Table getTranLegResults( Table sim_results, int scenario) throws OException
```

Retrieves the tran leg results for a given scenario. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results - the simulation result table name
- scenario - the scenario number (Optional, default value is 1, the first scenario)

**Throws**
- OException

**AvsFunction:** RESULT_GetTranLegResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list = Util.NULL_TABLE, saved_sim_res, leg_result, saved_leg_res, output = Util.NULL_TABLE, maturity_table = Util.NULL_TABLE; int i_pfolio, i_prev_pfolio = 0, exp_date = 0, eom_date = 0, scenario = 1; String what, sexp_date = ""; // For each portfolio/date combination retrieve saved EOD results for (int i = 1; i <= pfolio_list.getNumRows(); i++) { i_pfolio = pfolio_list.getInt("internal_portfolio", i); if (i_pfolio != i_prev_pfolio) { saved_sim_res = Acct.getSimForDate(i_pfolio, exp_date); leg_result = SimResult.getTranLegResults(saved_sim_res, scenario); if (leg_result.getNumRows() > 0) { saved_leg_res = leg_result.copyTable(); saved_leg_res.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); for (int j = 1; j <=saved_leg_res.getNumRows(); j++) { saved_leg_res.setInt("period_end_date", j, Math.doubleToInt(saved_leg_res.getDouble("196", j))); } what = "deal_num, ins_num, deal_leg, #PFOLIO_RESULT_TYPE.PV_TOTAL_BY_LEG_RESULT(amount)"; output.select(saved_leg_res, what, "period_end_date GT " + eom_date); maturity_table.select(saved_leg_res, what, "period_end_date EQ 0"); saved_leg_res.destroy(); } else { OConsole.oprint("\n========================================\n"); OConsole.oprint("\nCould not find saved results for portfolio " + i_pfolio + " on " + sexp_date + " date. Results could not be posted."); } //Continue with script } } } }

### `getGenResults`

```java
public static Table getGenResults( Table sim_results) throws OException
```

Gets the general result table from the simulation results for the specified scenario. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results -

**Returns:** General result table on success and null on failure

**Throws**
- OException

**AvsFunction:** RESULT_GetGenResults

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } }

### `getGenResults`

```java
public static Table getGenResults( Table sim_results, int scenario) throws OException
```

Gets the general result table from the simulation results for the specified scenario. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_results - the simulation result table
- scenario - the scenario number(OPTIONAL, default value is 1, the first scenario).

**Returns:** General result table on success and null on failure

**Throws**
- OException

**AvsFunction:** RESULT_GetGenResults

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0, scenario = 1; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod, scenario); gen_results_tod = SimResult.getGenResults(sim_results_tod, scenario); tran_results_yest = SimResult.getTranResults(sim_results_yest, scenario); gen_results_yest = SimResult.getGenResults(sim_results_yest, scenario); } }

### `resultColName`

```java
public static java.lang.String resultColName(int i) throws OException
```

Retrieves the column name of the specified result. This function behaves the same as intToStr (result_type). the result type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- i -

**Throws**
- OException

**AvsFunction:** RESULT_ResultColName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_results = Util.NULL_TABLE, leg_results = Util.NULL_TABLE; tran_results.addCol("currency", COL_TYPE_ENUM.COL_INT); Index.tableColConvertIndexToCurrency(tran_results, "disc_idx", "currency"); leg_results.addCol("currency", COL_TYPE_ENUM.COL_INT); Index.tableColConvertIndexToCurrency(leg_results, "disc_idx", "currency"); leg_results.addCol("toolset", COL_TYPE_ENUM.COL_INT); leg_results.addCol("payment_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("avg_period_end_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("period_start_date", COL_TYPE_ENUM.COL_INT); Util.colConvertInsTypeToToolset(leg_results, "ins_type", "toolset"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PAYMENT_DATE_BY_LEG_RESULT.toInt()), 0, "payment_date"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PERIOD_END_DATE_BY_LEG_RESULT.toInt()), 0, "period_end_date"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PERIOD_START_DATE_BY_LEG_RESULT.toInt()), 0, "period_start_date"); } }

### `getResultEnumFromId`

```java
public static java.lang.String getResultEnumFromId(int result_id) throws OException
```

Given the integer value of a simulation result type enumeration, this function returns its name as a string. This function replaces the function getResultName . See result_type_enumerations.~This function replaces the function getResultName . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- result_id - The integer value of the simulation result type enumeration for which a name is to be returned.

**Throws**
- OException

**AvsFunction:** SCRIPT_RESULT_GetResultEnumFromId

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String result_enum_str; result_enum_str = SimResult.getResultEnumFromId(0); OConsole.oprint(result_enum_str); } }

### `getResultIdFromEnum`

```java
public static int getResultIdFromEnum(java.lang.String result_enum) throws OException
```

Given the name of a simulation result type enumeration, this function returns its integer value. See result_type_enumerations.~ MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- result_enum - The name of the simulation result type enumeration for which the integer value is to be returned.

**Throws**
- OException

**AvsFunction:** RESULT_GetResultIdFromEnum

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int result_enum; result_enum = SimResult.getResultIdFromEnum("PFOLIO_RESULT_TYPE.PV_RESULT"); OConsole.oprint("Result ID for PFOLIO_RESULT_TYPE.PV_RESULT is " + result_enum + "\n"); } }

### `isResultAllowedForTran`

```java
public static int isResultAllowedForTran(int result, Transaction tran) throws OException
```

Determines whether the specified simulation result is applicable for the given transaction. Prerequisites: Need a valid Transaction pointer Context: This function would generally be used by the processing script for a user-defined simulation result to check if the result should process a particular transaction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- result - result type ID (as defined in pfolio_result_type table)
- tran - transaction pointer

**Throws**
- OException

**AvsFunction:** RESULT_IsResultAllowedForTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, tran_table; int result_type, mat_date, num_transactions = 0; Transaction tran; result_type = argt.getInt("result_type", 1); tran_table = argt.getTable("transactions", 1); num_transactions = tran_table.getNumRows(); for (int row = 1; row <= num_transactions; row++) { tran = tran_table.getTran("tran_ptr", row); if (SimResult.isResultAllowedForTran(result_type, tran) == 0) { continue; } mat_date = tran.getMaturityDate(); } } }

### `getResultConfig`

```java
public static Table getResultConfig(int attr_grp_id) throws OException
```

Retrieves the current attributes and their values for the specified simulation result configuration. ID of simulation result attribute group whose configuration is to be retrieved MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- attr_grp_id -

**Throws**
- OException

**AvsFunction:** RESULT_GetResultConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table res_cfg; int num_rows, attr_id; res_cfg = SimResult.getResultConfig(20001); num_rows = res_cfg.getNumRows(); for (int row = 1; row <= num_rows; row++) attr_id = res_cfg.getInt("res_attr_id", row); } }

### `getAttrGroupsForResultType`

```java
public static Table getAttrGroupsForResultType(int result_type) throws OException
```

Returns a list of the Result Attribute Groups being used by the specified result. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- result_type - ID of the result

**Throws**
- OException

**AvsFunction:** RESULT_GetAttrGroupsForResultType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table attr_groups; attr_groups = SimResult.getAttrGroupsForResultType(PFOLIO_RESULT_TYPE.VALUE_AT_RISK_RESULT.toInt()); } }

### `getResultClass`

```java
@Deprecated public static int getResultClass( PFOLIO_RESULT_TYPE type) throws OException
```

Deprecated.

**Parameters**
- type -

**Throws**
- OException

**AvsFunction:** RESULT_GetResultClass

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table res_table, sim_results; int today, pfolio_id, res_class; today = OCalendar.today(); pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); res_class = SimResult.getResultClass(PFOLIO_RESULT_TYPE.PV_RESULT); if (res_class == RESULT_CLASS.RESULT_TRAN.toInt()) { res_table = SimResult.getTranResults(sim_results); } else if (res_class == RESULT_CLASS.RESULT_TRAN_CUM.toInt()) { res_table = SimResult.getTranCumResults(sim_results); } else { res_table = SimResult.getTranLegResults(sim_results); } res_table.viewTable(); sim_results.destroy(); } }

### `tableLoadSimByPfolios`

```java
@Deprecated public static int tableLoadSimByPfolios( Table table, Table pfolio_list, Table restype_list, int run_type, int date) throws OException
```

Deprecated.

**Parameters**
- table -
- pfolio_list -
- restype_list -
- run_type - An integer code indicating the simulation run type to retrieve. See simulation_run_type_enumerations for valid result type ID numbers and their description.
- date -

**Throws**
- OException - Throws OException on error

**AvsFunction:** OTK_TABLE_LoadSimByPfolios

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; int simResults; Table table, pfolio_list, restype_list; int run_type, date; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSimByPfolios(table, pfolio_list, restype_list, run_type, date); } }

### `tableLoadSrun`

```java
public static Table tableLoadSrun(int pfolio, int run_type, int date) throws OException
```

This function loads a saved set of simulation results from the database. Please be advised, if the 'cache_srun' argument is set 1 and this function is in a loop, you may run out of memory due to memory limitations. Use this function when simulation run type is user defined and have to be passed as an int. Use isTableValid () after this function call to confirm that a valid table was returned. In addition to the cache_srun parameter (described above), the caching parameter in setInt (reval_parameter, "ClearCache", 1, 1) can also be used to affect caching behavior. Setting the 'ClearCache' option to '1' will ensure that the simulation result and instrument caches are dropped once the associated simulation completes. Note: the main table returned should be destroyed. Any sub tables returned should not be individually destroyed. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. it can be user defined
- date - The julian date of the saved simulation results.

**Throws**
- OException

**AvsFunction:** OTK_TABLE_LoadSrun

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type, date); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }

### `tableLoadSrun`

```java
public static Table tableLoadSrun(int pfolio, int run_type, int date, int cache_srun) throws OException
```

This function loads a saved set of simulation results from the database. Please be advised, if the 'cache_srun' argument is set 1 and this function is in a loop, you may run out of memory due to memory limitations. Use this function when simulation run type is user defined and have to be passed as an int. Use isTableValid () after this function call to confirm that a valid table was returned. In addition to the cache_srun parameter (described above), the caching parameter in setInt (reval_parameter, "ClearCache", 1, 1) can also be used to affect caching behavior. Setting the 'ClearCache' option to '1' will ensure that the simulation result and instrument caches are dropped once the associated simulation completes. Note: the main table returned should be destroyed. Any sub tables returned should not be individually destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The id of the portfolio of the saved simulation results.
- run_type - The run type of the saved simulation results. it can be user defined
- date - The julian date of the saved simulation results.
- cache_srun - This is an optional argument that is used to tell the system whether or not to cache the saved results in memory. The default value is 1. Zero is used to de-activate caching, 1 activates caching.

**Throws**
- OException - Throws OException on error

**AvsFunction:** OTK_TABLE_LoadSrun

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type.toInt(), date, 0); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }

### `retrieveCompactableTranCumResults`

```java
public static Table retrieveCompactableTranCumResults(int compact_jd, int pfolio_id, int sim_type_id, int sim_run_jd) throws OException
```

Allocate and return a table of result rows that can be compacted out of the stored cum result tables, based on the portfolio ID, simulation type and date. Includes rows for deals that have matured before the compaction date. PREREQUISITES: This is the prerequisite to compactTranCumResults() from a table.

**Parameters**
- compact_jd - Maturity (Julian) date of deals to be compacted from Tran Cum Results
- pfolio_id - Portfolio ID
- sim_type_id - Simulation type ID
- sim_run_jd - Simulation run (Julian) date

**Returns:** A table of matured cum result rows which can be compacted. Upon failure, a null table pointer is returned.

**Throws**
- OException

**AvsFunction:** RESULT_RetrieveCompactableTranCumResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, sim_type_id; int run_date, compact_date; Table sim_results; Table compact_results; run_date = OCalendar.today(); compact_date = run_date - 1; pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_type_id = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); sim_results = SimResult.tableLoadSrun(pfolio_id, sim_type_id, run_date); try { compact_results = SimResult.retrieveCompactableTranCumResults(compact_date, pfolio_id, sim_type_id, run_date); } catch (OException exception) { OConsole.oprint("Retrieval of compactable Tran Cum Results failed."); compact_results = null; } if (Table.isTableValid(compact_results) != 0) { try { SimResult.compactTranCumResults(compact_results, pfolio_id, sim_type_id, run_date); OConsole.oprint("Tran Cum Results compacted.\n"); } catch (OException exception) { OConsole.oprint("Compaction of Tran Cum Results failed."); } compact_results.destroy(); } sim_results.destroy(); Util.exitSucceed(); } }

### `compactTranCumResults`

```java
public static int compactTranCumResults( Table compact_results, int pfolio_id, int sim_type_id, int sim_run_jd) throws OException
```

Remove matured deal rows from the Tran Cum Results table (based on the portfolio ID, simulation type and date) that exist within the provided compaction table. The success is returned as a status flag.

**Parameters**
- compact_results - Table of deal rows from Tran Cum Results which have matured
- pfolio_id - Portfolio ID
- sim_type_id - Simulation type ID
- sim_run_jd - Simulation run (Julian) date

**Returns:** OLF_RETURN_SUCCEED is returned to indicate success. Otherwise, a failure code is returned.

**Throws**
- OException - Failure to access the original simulation result set or writing the Tran Cum results back to the database will trigger an exception.

**AvsFunction:** RESULT_CompactTranCumResultsFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, sim_type_id; int run_date, compact_date; Table sim_results; Table compact_results; run_date = OCalendar.today(); compact_date = run_date - 1; pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_type_id = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); sim_results = SimResult.tableLoadSrun(pfolio_id, sim_type_id, run_date); try { compact_results = SimResult.retrieveCompactableTranCumResults(compact_date, pfolio_id, sim_type_id, run_date); } catch (OException exception) { OConsole.oprint("Retrieval of compactable Tran Cum Results failed."); compact_results = null; } if (Table.isTableValid(compact_results) != 0) { try { SimResult.compactTranCumResults(compact_results, pfolio_id, sim_type_id, run_date); OConsole.oprint("Tran Cum Results compacted.\n"); } catch (OException exception) { OConsole.oprint("Compaction of Tran Cum Results failed."); } compact_results.destroy(); } sim_results.destroy(); Util.exitSucceed(); } }

### `compactTranCumResults`

```java
public static int compactTranCumResults(int compact_jd, int pfolio_id, int sim_type_id, int sim_run_jd) throws OException
```

Removes deal rows from the Tran Cum Results table (based on the portfolio ID, simulation type and date) that matured on or before the compaction date. The success is returned as a status flag. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- compact_jd - Maturity (Julian) date of deals to be compacted from Tran Cum Results
- pfolio_id - Portfolio ID
- sim_type_id - Simulation type ID
- sim_run_jd - Simulation run (Julian) date

**Returns:** OLF_RETURN_SUCCEED is returned to indicate success. Otherwise, a failure code is returned.

**Throws**
- OException - Failure to access the original simulation result set or writing the Tran Cum results back to the database will trigger an exception.

**AvsFunction:** RESULT_CompactTranCumResultsFromDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, sim_type_id; int run_date, compact_date; run_date = OCalendar.today(); compact_date = run_date - 1; pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_type_id = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); try { SimResult.compactTranCumResults(compact_date, pfolio_id, sim_type_id, run_date); OConsole.oprint("Tran Cum Results compacted.\n"); } catch (OException exception) { OConsole.oprint("Compaction of Tran Cum Results failed."); } Util.exitSucceed(); } }

### `formatResult`

```java
public static OLF_RETURN_CODE formatResult( Table resultTable, int resultId) throws OException
```

Formats the simulation result table for the provided simulation result id. The method supports formatting of system defined as well as user defined simulation results. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- resultTable - Simulation Result table to be formatted. For example, pass in the MTM Detail result table if you wish to format MTM Detail result values.
- resultId - Simulation Result Id to be formatted

**Returns:** Throws OException on failure

**Throws**
- OException - OException

**AvsFunction:** formatResultTableForResult

**Example:** package com.customer.formatsimresulttest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class FormatSimResultTestScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio = 20006; int runType = 7; int runDate = OCalendar.getCurrentSessionDate(); int resultId = PFOLIO_RESULT_TYPE.MTM_DETAIL_RESULT.toInt(); int scenarioId = 1; Table simResults = SimResult.tableLoadSrun(pfolio, runType, runDate); Table genResults = SimResult.getGenResults(simResults, scenarioId); // get tables of all MTM Detail results Table genResultTables = SimResult.getGenResultTables(genResults, resultId); // get first of the MTM Detail results Table genResult = genResultTables.getTable(1, 1); SimResult.formatResult(genResult, resultId); genResult.viewTable(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table res_table, sim_results; int today, pfolio_id, res_class; today = OCalendar.today(); pfolio_id = Ref.getValue(PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); res_class = SimResult.getResultClass(SimResultType.create("PV_RESULT")); if (res_class == RESULT_CLASS.RESULT_TRAN.toInt()) { res_table = SimResult.getTranResults(sim_results); } else if (res_class == RESULT_CLASS.RESULT_TRAN_CUM.toInt()) { res_table = SimResult.getTranCumResults(sim_results); } else { res_table = SimResult.getTranLegResults(sim_results); } res_table.viewTable(); sim_results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table resultList; resultList = Table.tableNew("resultList"); resultList.addCol("result_type", COL_TYPE_ENUM.COL_INT); SimResult.addResultForSim(resultList, SimResultType.create("PV_RESULT")); resultList.viewTable(); resultList.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; int simResults; Table table, pfolio_list, restype_list; int run_type, date; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSimByPfolios(table, pfolio_list, restype_list, run_type, date); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type, date); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type, date, 0); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestLoadingSimResultsScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolioId = 20013; int revalType = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); int date = 37993; String scenarioName = "Base"; int result = PFOLIO_RESULT_TYPE.PV_RESULT.toInt(); boolean success = true; try { Table results = SimResult.loadSingleResult(pfolioId, revalType, date, scenarioName, result); if (results == null || !Table.isValidTable(results)) { success = false; } else if (results.getNumCols() <= 0 || results.getNumRows() <= 0) { success = false; results.destroy(); } else { System.out.println("Successfully retrieved single result for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " result: " + result); results.viewTable(); results.destroy(); } } catch(Exception e) { System.out.println("Error retrieving a single result for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " result: " + result + " Error: " + e.getMessage()); success = false; } if(success == false) throw new OException("Error calling SimResult.loadSingleResult"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestLoadingSimResultsScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolioId = 20013; int revalType = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); int date = 37993; String scenarioName = "Base"; int result = PFOLIO_RESULT_TYPE.PV_RESULT.toInt(); boolean success = true; try { Table resultIds = Table.tableNew(); resultIds.addCol("result_ids", COL_TYPE_ENUM.COL_INT); resultIds.addNumRows(5); resultIds.setInt(1, 1, PFOLIO_RESULT_TYPE.PV_RESULT.toInt()); resultIds.setInt(1, 2, PFOLIO_RESULT_TYPE.UNREALIZED_PNL_LTD_RESULT.toInt()); resultIds.setInt(1, 3, PFOLIO_RESULT_TYPE.PV_BY_LEG_RESULT.toInt()); resultIds.setInt(1, 4, PFOLIO_RESULT_TYPE.PNL_DETAIL_RESULT.toInt()); resultIds.setInt(1, 5, PFOLIO_RESULT_TYPE.INDEX_RATE_RESULT.toInt()); Table results = SimResult.loadSpecifiedResults(pfolioId, revalType, date, scenarioName, resultIds); if (results == null || !Table.isValidTable(results)) { success = false; } else if (results.getNumCols() <= 0 || results.getNumRows() <= 0) { success = false; results.destroy(); } else { System.out.println("Successfully retrieved specified results for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario); results.viewTable(); results.destroy(); } resultIds.destroy(); } catch(Exception e) { System.out.println("Error retrieving specified results for pfolio: " + pfolio + " runType: " + runType + " date: " + date + " scenario: " + scenario + " Error: " + e.getMessage()); success = false; resultIds.destroy(); } if(success == false) throw new OException("Error calling SimResult.loadSpecifiedResults"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i, i_expdate, i_pfolio; Table t_result, t_pfolio = Util.NULL_TABLE, sim_results = Util.NULL_TABLE, gen_results = Util.NULL_TABLE, fx_table = Util.NULL_TABLE, argt = Util.NULL_TABLE; String s_expdate; body: { t_result = argt.getTable("script_source_table", 1); if (t_result.getNumRows() > 0){ i_expdate = argt.getInt("expdate", 1); s_expdate = OCalendar.formatDateInt(i_expdate, DATE_FORMAT.DATE_FORMAT_MDY_SLASH, DATE_LOCALE.DATE_LOCALE_US); t_pfolio = Table.tableNew(); //DBaseTable.loadFromDbWithSQL(t_pfolio, "internal_portfolio", "ab_tran", "tran_num = " + t_result.getInt("tran_num", 1)); DBaseTable.loadFromDbWithWhatWhere(t_pfolio, "ab_tran", argt.getTable("tran_num_table", 1), "internal_portfolio", "tran_num > 0"); if (t_pfolio.getNumRows() <= 0){ OConsole.oprint("WARNING: Empty portfolio list. There's nothing to convert to local currency\n"); break body; } for (i = t_pfolio.getNumRows(); i>0; i--){ i_pfolio = t_pfolio.getInt(1, i); sim_results = SimResult.tableLoadSrun(i_pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, i_expdate, 0); if (sim_results.getNumRows() > 0) t_result.addCol("spot_fx", COL_TYPE_ENUM.COL_DOUBLE); t_result.select(fx_table, "result(spot_fx)", "id EQ $currency"); t_result.mathDivCol("amount", "spot_fx", "amount"); t_result.setColValInt("currency", Ref.getLocalCurrency()); t_result.delCol("spot_fx"); break body; } gen_results = SimResult.getGenResults(sim_results); fx_table = SimResult.findGenResultTable(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT.toInt(), 0, 0, 0); if (fx_table.getNumRows() <= 0){ OConsole.oprint("ERROR: FX rates for date " + s_expdate + " don't exist.\nCannot convert to local currency\n"); break body; } t_result.addCol("spot_fx", COL_TYPE_ENUM.COL_DOUBLE); t_result.select(fx_table, "result(spot_fx)", "id EQ $currency"); t_result.mathDivCol("amount", "spot_fx", "amount"); t_result.setColValInt("currency", Ref.getLocalCurrency()); t_result.delCol("spot_fx"); } } t_pfolio.destroy(); sim_results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table sim_results, gen_results; today = OCalendar.today(); pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); gen_results = SimResult.getGenResults(sim_results); if (SimResult.findGenResultRow(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT.toInt(),-2,-2,-2) <= 0) { OConsole.oprint("No FX Results in the reval\n"); sim_results.destroy(); Util.exitFail(); } OConsole.oprint("FX Results Found\n"); sim_results.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_results, gen_result_table, proj_cash_table, known_cash_table, results_table = Util.NULL_TABLE, proj_cash_results_table = Util.NULL_TABLE, known_cash_results_table = Util.NULL_TABLE, resultList = Util.NULL_TABLE; Reval ins_data = Util.NULL_REVAL_DATA; int num_proj_rows, num_cash_rows, new_row, ins_num_col = 0, ins_num = 0, int_bunit_col = 0, int_lentity_col = 0, int_portfolio_col = 0, ext_bunit_col = 0, ext_lentity_col = 0, ext_portfolio_col = 0; String int_bunit_str = "", int_lentity_str = "", int_portfolio_str = "", ext_bunit_str = "", ext_lentity_str = "", ext_portfolio_str = ""; // run the simulation and get project cash and known cash results and copy the results to results_table sim_results = ins_data.computeResults(resultList); gen_result_table = SimResult.getGenResults(sim_results); proj_cash_table = SimResult.getGenResultTables(gen_result_table, PFOLIO_RESULT_TYPE.CFLOW_PROJECTED_BY_DEAL_RESULT.toInt()); known_cash_table = SimResult.getGenResultTables(gen_result_table, PFOLIO_RESULT_TYPE.CFLOW_FUTURE_BY_DEAL_RESULT.toInt()); if (proj_cash_table.getNumRows() > 0) { proj_cash_results_table = proj_cash_table.getTable("results", 1); } if (known_cash_table.getNumRows() > 0) { known_cash_results_table = known_cash_table.getTable("results", 1); } num_proj_rows = proj_cash_results_table.getNumRows(); num_cash_rows = known_cash_results_table.getNumRows(); for (int row = 1; row <= num_proj_rows; row++) { new_row = results_table.addRow(); results_table.setInt(ins_num_col, new_row, ins_num); results_table.setString(int_bunit_col, new_row, int_bunit_str); results_table.setString(int_lentity_col, new_row, int_lentity_str); results_table.setString(int_portfolio_col, new_row, int_portfolio_str); results_table.setString(ext_bunit_col, new_row, ext_bunit_str); results_table.setString(ext_lentity_col, new_row, ext_lentity_str); results_table.setString(ext_portfolio_col, new_row, ext_portfolio_str); results_table.setInt("cflow_date_col", new_row, proj_cash_results_table.getInt("cflow_date", row)); results_table.setDouble("cflow_col", new_row, proj_cash_results_table.getDouble("cflow", row)); results_table.setDouble("df_col", new_row, proj_cash_results_table.getDouble("df", row)); results_table.setInt("ins_seq_num_col", new_row, proj_cash_results_table.getInt("ins_seq_num", row)); results_table.setInt("currency_col", new_row, proj_cash_results_table.getInt("currency", row)); results_table.setInt("result_type_col", new_row, 1); // "Future Projected Cash" } proj_cash_table.destroy(); known_cash_table.destroy(); sim_results.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today -1 ; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0, scenario = 1; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod, scenario); gen_results_tod = SimResult.getGenResults(sim_results_tod, scenario); tran_results_yest = SimResult.getTranResults(sim_results_yest, scenario); gen_results_yest = SimResult.getGenResults(sim_results_yest, scenario); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_today = Util.NULL_TABLE, sim_yesterday = Util.NULL_TABLE, tran_results, tran_results_yest, cum_results, deal_nums, ab_tran; int scenario = 0, portfolio, sim_run_type; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); date = OCalendar.today(); sim_today= SimResult.tableLoadSrun(portfolio, sim_run_type, date); sim_yest = SimResult.tableLoadSrun(portfolio, sim_run_type, date-1); // Check to see if there were any results for today. Alert the user is otherwise if (Table.isTableValid(sim_today) == 0) { sim_today.destroy(); sim_yesterday.destroy(); OConsole.oprint("\nNo EOD results for Portfolio: ***"); OConsole.oprint(pfolio_name); OConsole.oprint("*** for TODAY so I am skipping this Portfolio and moving on to the next one."); } tran_results = SimResult.getTranResults(sim_today); tran_results_yest = SimResult.getTranResults(sim_yesterday); cum_results = SimResult.getTranCumResults(sim_today); deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); cum_results.copyColDistinct("deal_num", deal_nums, "deal_tracking_num"); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("trade_date", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("ins_type", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status in (3,4)"); //Continue with populating table~ } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sim_today = Util.NULL_TABLE, sim_yesterday = Util.NULL_TABLE, tran_results, tran_results_yest, cum_results, deal_nums, ab_tran; int scenario = 0, portfolio, sim_run_type; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); date = OCalendar.today(); sim_today= SimResult.tableLoadSrun(portfolio, sim_run_type, date); sim_yest = SimResult.tableLoadSrun(portfolio, sim_run_type, date-1); // Check to see if there were any results for today. Alert the user is otherwise if (Table.isTableValid(sim_today) == 0) { sim_today.destroy(); sim_yesterday.destroy(); OConsole.oprint("\nNo EOD results for Portfolio: ***"); OConsole.oprint(pfolio_name); OConsole.oprint("*** for TODAY so I am skipping this Portfolio and moving on to the next one."); } tran_results = SimResult.getTranResults(sim_today); tran_results_yest = SimResult.getTranResults(sim_yesterday); cum_results = SimResult.getTranCumResults(sim_today, scenario); deal_nums = Table.tableNew(); deal_nums.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); cum_results.copyColDistinct("deal_num", deal_nums, "deal_tracking_num"); ab_tran = Table.tableNew(); ab_tran.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("trade_date", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("ins_type", COL_TYPE_ENUM.COL_INT); ab_tran.addCol("toolset", COL_TYPE_ENUM.COL_INT); DBaseTable.loadFromDbWithWhere(ab_tran, "ab_tran", deal_nums, "tran_status in (3,4)"); //Continue with populating table~ } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list = Util.NULL_TABLE, saved_sim_res, leg_result, saved_leg_res, output = Util.NULL_TABLE, maturity_table = Util.NULL_TABLE; int i_pfolio, i_prev_pfolio = 0, exp_date = 0, eom_date = 0; String what, sexp_date = ""; // For each portfolio/date combination retrieve saved EOD results for (int i = 1; i <= pfolio_list.getNumRows(); i++){ i_pfolio = pfolio_list.getInt("internal_portfolio", i); if (i_pfolio != i_prev_pfolio){ saved_sim_res = Acct.getSimForDate(i_pfolio, exp_date); leg_result = SimResult.getTranLegResults(saved_sim_res); if (leg_result.getNumRows() > 0){ saved_leg_res = leg_result.copyTable(); saved_leg_res.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); for (int j = 1; j <=saved_leg_res.getNumRows(); j++){ saved_leg_res.setInt("period_end_date", j, Math.doubleToInt(saved_leg_res.getDouble("196", j))); } what = "deal_num, ins_num, deal_leg, #PFOLIO_RESULT_TYPE.PV_TOTAL_BY_LEG_RESULT(amount)"; output.select(saved_leg_res, what, "period_end_date GT " + eom_date); maturity_table.select(saved_leg_res, what, "period_end_date EQ 0"); saved_leg_res.destroy(); } else { OConsole.oprint("\n========================================\n"); OConsole.oprint("\nCould not find saved results for portfolio " + i_pfolio + " on " + sexp_date + " date. Results could not be posted."); } //Continue with script } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.Math; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list = Util.NULL_TABLE, saved_sim_res, leg_result, saved_leg_res, output = Util.NULL_TABLE, maturity_table = Util.NULL_TABLE; int i_pfolio, i_prev_pfolio = 0, exp_date = 0, eom_date = 0, scenario = 1; String what, sexp_date = ""; // For each portfolio/date combination retrieve saved EOD results for (int i = 1; i <= pfolio_list.getNumRows(); i++) { i_pfolio = pfolio_list.getInt("internal_portfolio", i); if (i_pfolio != i_prev_pfolio) { saved_sim_res = Acct.getSimForDate(i_pfolio, exp_date); leg_result = SimResult.getTranLegResults(saved_sim_res, scenario); if (leg_result.getNumRows() > 0) { saved_leg_res = leg_result.copyTable(); saved_leg_res.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); for (int j = 1; j <=saved_leg_res.getNumRows(); j++) { saved_leg_res.setInt("period_end_date", j, Math.doubleToInt(saved_leg_res.getDouble("196", j))); } what = "deal_num, ins_num, deal_leg, #PFOLIO_RESULT_TYPE.PV_TOTAL_BY_LEG_RESULT(amount)"; output.select(saved_leg_res, what, "period_end_date GT " + eom_date); maturity_table.select(saved_leg_res, what, "period_end_date EQ 0"); saved_leg_res.destroy(); } else { OConsole.oprint("\n========================================\n"); OConsole.oprint("\nCould not find saved results for portfolio " + i_pfolio + " on " + sexp_date + " date. Results could not be posted."); } //Continue with script } } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, yest, pfolio, pfolio_row = 0; Table pfolios = Util.NULL_TABLE, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acct.getSimForDate sim_results_tod = Acct.getSimForDate(pfolio, today); sim_results_yest = Acct.getSimForDate(pfolio, yest); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tran_results = Util.NULL_TABLE, leg_results = Util.NULL_TABLE; tran_results.addCol("currency", COL_TYPE_ENUM.COL_INT); Index.tableColConvertIndexToCurrency(tran_results, "disc_idx", "currency"); leg_results.addCol("currency", COL_TYPE_ENUM.COL_INT); Index.tableColConvertIndexToCurrency(leg_results, "disc_idx", "currency"); leg_results.addCol("toolset", COL_TYPE_ENUM.COL_INT); leg_results.addCol("payment_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("avg_period_end_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("period_end_date", COL_TYPE_ENUM.COL_INT); leg_results.addCol("period_start_date", COL_TYPE_ENUM.COL_INT); Util.colConvertInsTypeToToolset(leg_results, "ins_type", "toolset"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PAYMENT_DATE_BY_LEG_RESULT.toInt()), 0, "payment_date"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PERIOD_END_DATE_BY_LEG_RESULT.toInt()), 0, "period_end_date"); leg_results.mathAddColConst(SimResult.resultColName(PFOLIO_RESULT_TYPE.PERIOD_START_DATE_BY_LEG_RESULT.toInt()), 0, "period_start_date"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String result_enum_str; result_enum_str = SimResult.getResultEnumFromId(0); OConsole.oprint(result_enum_str); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int result_enum; result_enum = SimResult.getResultIdFromEnum("PFOLIO_RESULT_TYPE.PV_RESULT"); OConsole.oprint("Result ID for PFOLIO_RESULT_TYPE.PV_RESULT is " + result_enum + "\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, tran_table; int result_type, mat_date, num_transactions = 0; Transaction tran; result_type = argt.getInt("result_type", 1); tran_table = argt.getTable("transactions", 1); num_transactions = tran_table.getNumRows(); for (int row = 1; row <= num_transactions; row++) { tran = tran_table.getTran("tran_ptr", row); if (SimResult.isResultAllowedForTran(result_type, tran) == 0) { continue; } mat_date = tran.getMaturityDate(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table res_cfg; int num_rows, attr_id; res_cfg = SimResult.getResultConfig(20001); num_rows = res_cfg.getNumRows(); for (int row = 1; row <= num_rows; row++) attr_id = res_cfg.getInt("res_attr_id", row); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table attr_groups; attr_groups = SimResult.getAttrGroupsForResultType(PFOLIO_RESULT_TYPE.VALUE_AT_RISK_RESULT.toInt()); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class helloworld implements IScript { public void execute(IContainerContext context) throws OException { Table res_table, sim_results; int today, pfolio_id, res_class; today = OCalendar.today(); pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); res_class = SimResult.getResultClass(PFOLIO_RESULT_TYPE.PV_RESULT); if (res_class == RESULT_CLASS.RESULT_TRAN.toInt()) { res_table = SimResult.getTranResults(sim_results); } else if (res_class == RESULT_CLASS.RESULT_TRAN_CUM.toInt()) { res_table = SimResult.getTranCumResults(sim_results); } else { res_table = SimResult.getTranLegResults(sim_results); } res_table.viewTable(); sim_results.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Retrieve Base EOD Sim Results for Today int portfolio, date; SIMULATION_RUN_TYPE sim_run_type; Table simResults; portfolio = 20026; //Base Portfolio sim_run_type = SIMULATION_RUN_TYPE.EOD_SIM_TYPE; date = OCalendar.today(); simResults = SimResult.tableLoadSrun(portfolio, sim_run_type.toInt(), date, 0); if (Table.isTableValid(simResults) != 1) { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Sim Results for " + Ref.getName(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, portfolio)); } else { OConsole.oprint("\nSuccessfully retrieved Sim results"); simResults.viewTable(); simResults.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, sim_type_id; int run_date, compact_date; Table sim_results; Table compact_results; run_date = OCalendar.today(); compact_date = run_date - 1; pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_type_id = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); sim_results = SimResult.tableLoadSrun(pfolio_id, sim_type_id, run_date); try { compact_results = SimResult.retrieveCompactableTranCumResults(compact_date, pfolio_id, sim_type_id, run_date); } catch (OException exception) { OConsole.oprint("Retrieval of compactable Tran Cum Results failed."); compact_results = null; } if (Table.isTableValid(compact_results) != 0) { try { SimResult.compactTranCumResults(compact_results, pfolio_id, sim_type_id, run_date); OConsole.oprint("Tran Cum Results compacted.\n"); } catch (OException exception) { OConsole.oprint("Compaction of Tran Cum Results failed."); } compact_results.destroy(); } sim_results.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, sim_type_id; int run_date, compact_date; run_date = OCalendar.today(); compact_date = run_date - 1; pfolio_id = Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "mypfolio"); sim_type_id = SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(); try { SimResult.compactTranCumResults(compact_date, pfolio_id, sim_type_id, run_date); OConsole.oprint("Tran Cum Results compacted.\n"); } catch (OException exception) { OConsole.oprint("Compaction of Tran Cum Results failed."); } Util.exitSucceed(); } }
```

```java
package com.customer.formatsimresulttest; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class FormatSimResultTestScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio = 20006; int runType = 7; int runDate = OCalendar.getCurrentSessionDate(); int resultId = PFOLIO_RESULT_TYPE.MTM_DETAIL_RESULT.toInt(); int scenarioId = 1; Table simResults = SimResult.tableLoadSrun(pfolio, runType, runDate); Table genResults = SimResult.getGenResults(simResults, scenarioId); // get tables of all MTM Detail results Table genResultTables = SimResult.getGenResultTables(genResults, resultId); // get first of the MTM Detail results Table genResult = genResultTables.getTable(1, 1); SimResult.formatResult(genResult, resultId); genResult.viewTable(); } }
```

## Provenance

Embedded pages: `SimResult.html`, `SimResult_1.html`
