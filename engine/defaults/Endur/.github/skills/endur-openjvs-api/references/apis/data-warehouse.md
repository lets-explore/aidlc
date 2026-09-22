# DataWarehouse

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DataWarehouse extends java.lang.Object`

This class contains methods for the Endur/Findur data warehouse.

## Constructors

### `DataWarehouse`

```java
public DataWarehouse()
```

No description documented.

## Methods

### `extractScenarioResults`

```java
public static int extractScenarioResults( Table scenario_table, int sim_run_id, int run_type, int pfolio, int scenario_seq_num, java.lang.String scenario_name, java.lang.String sim_def_name) throws OException
```

This function is used extract a set of scenario results to the data warehouse. The extraction_info table will be filled with the scenario id and the corresponding extraction id. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scenario_table - The table containing the scenario results to extract.
- sim_run_id - The sim_run_id of the simulation that the results were created using.
- run_type - The run_type of the simulation run that you are extracting for.
- pfolio - The portfolio id to associate with the extraction
- scenario_seq_num - The number of the scenario to associate with the extraction
- scenario_name - The name of the scenario to associate with the extraction
- sim_def_name - The name of the simulation definition to associate with the extraction.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractScenarioResults

**Example:** int x; int today; int pfolio; int retval; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; String scenario_name; Table sim_info; Table sim_results; Table scenario_table; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); DataMaint Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0) { Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for(x=1;x<=sim_info.getNumRows();x++) { pfolio = sim_info.getInt(1,x); sim_run_id = sim_info.getInt(2,x); sim_def_name = sim_info.getString(3,x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable( "scenario_results",1); scenario_name = scenario_table.getString( "scenario_name",1); try { retval = DataWarehouse.extractScenarioResults(scenario_table, sim_run_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), pfolio, 1, scenario_name, sim_def_name); } catch(OException oe) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Failed to Extract Simulation Results for Portfolio " + pfolio_name); continue; } sim_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed();

### `extractScenarioResults`

```java
public static int extractScenarioResults( Table scenario_table, int sim_run_id, int run_type, int pfolio, int scenario_seq_num, java.lang.String scenario_name, java.lang.String sim_def_name, Table result_list) throws OException
```

This function is used extract a set of scenario results to the data warehouse. The extraction_info table will be filled with the scenario id and the corresponding extraction id. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scenario_table - The table containing the scenario results to extract.
- sim_run_id - The sim_run_id of the simulation that the results were created using.
- run_type - The run_type of the simulation run that you are extracting for.
- pfolio - The portfolio id to associate with the extraction
- scenario_seq_num - The number of the scenario to associate with the extraction
- scenario_name - The name of the scenario to associate with the extraction
- sim_def_name - The name of the simulation definition to associate with the extraction.
- result_list - Optional table with one COL_TYPE_ENUM.COL_INT containing the list of results to extract. Leaving this argument out results in ALL results being extracted.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractScenarioResults

**Example:** int x; int today; int pfolio; int retval; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; String scenario_name; Table sim_info; Table sim_results; Table scenario_table; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); DataMaint Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0) { Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for(x=1;x<=sim_info.getNumRows();x++) { pfolio = sim_info.getInt(1,x); sim_run_id = sim_info.getInt(2,x); sim_def_name = sim_info.getString(3,x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable( "scenario_results",1); scenario_name = scenario_table.getString( "scenario_name",1); try { retval = DataWarehouse.extractScenarioResults(scenario_table, sim_run_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), pfolio, 1, scenario_name, sim_def_name); } catch(OException oe) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Failed to Extract Simulation Results for Portfolio " + pfolio_name); continue; } sim_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed();

### `extractScenarioResults`

```java
public static int extractScenarioResults( Table scenario_table, int sim_run_id, int run_type, int pfolio, int scenario_seq_num, java.lang.String scenario_name, java.lang.String sim_def_name, Table result_list, Table extraction_info) throws OException
```

This function is used extract a set of scenario results to the data warehouse. The extraction_info table will be filled with the scenario id and the corresponding extraction id. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. PREREQUISITES: extraction_info must point to a valid Table object MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scenario_table - The table containing the scenario results to extract.
- sim_run_id - The sim_run_id of the simulation that the results were created using.
- run_type - The run_type of the simulation run that you are extracting for.
- pfolio - The portfolio id to associate with the extraction
- scenario_seq_num - The number of the scenario to associate with the extraction
- scenario_name - The name of the scenario to associate with the extraction
- sim_def_name - The name of the simulation definition to associate with the extraction.
- result_list - Optional table with one COL_TYPE_ENUM.COL_INT containing the list of results to extract. Leaving this argument out results in ALL results being extracted.
- extraction_info - Table with two COL_TYPE_ENUM.COL_INT columns. The first column will be filled with the scenario id and the second column with the corresponding extraction id for the results being extracted.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractScenarioResults

**Example:** int x; int today; int pfolio; int retval; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; String scenario_name; Table sim_info; Table sim_results; Table scenario_table; //Table result_list; Table extraction_info; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0) { Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Initialize the extraction info table extraction_info = Table.tableNew(); //result_list = Table.tableNew(); // Optional list of results to be extracted // Loop for each portfolio for(x=1;x<=sim_info.getNumRows();x++) { pfolio = sim_info.getInt(1,x); sim_run_id = sim_info.getInt(2,x); sim_def_name = sim_info.getString(3,x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable( "scenario_results",1); scenario_name = scenario_table.getString( "scenario_name",1); try { retval = DataWarehouse.extractScenarioResults(scenario_table, sim_run_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), pfolio, 1, scenario_name, sim_def_name, null, extraction_info); } catch(OException oe) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Failed to Extract Simulation Results for Portfolio " + pfolio_name); continue; } //Extract the extraction information here, the table will be cleaned up in the next call // ***************************** // ***************************** sim_results.destroy(); } // destroy the extraction info table before the end of the program extraction_info.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed();

### `extractSimResults`

```java
public static int extractSimResults(int pfolio, int run_type, int date, java.lang.String sim_def_name) throws OException
```

This function is used to extract a saved set of simulation to the data warehouse tables. The extraction_info table will be filled with the scenario ids and the corresponding extraction ids. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The portfolio id of the saved result set.
- run_type - The run type of the saved results. (SIMULATION_RUN_TYPE.EOD_SIM_TYPE, SIMULATION_RUN_TYPE.GEN_SIM_TYPE, etc)
- date - The Julian Date that the results were saved on.
- sim_def_name - The name of the simulation used to create the results.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractSimResults

**Example:** int x; int today; int retval; int error_retval; int pfolio_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String pfolio_name; String sim_name; String info_msg; String err_msg; Table pfolio_list; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); what_str = "sim_header.pfolio, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "sim_header.run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.run_time = '" + tod_str + "'" + " and sim_header.sim_def_id = sim_def.sim_def_id"; pfolio_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(pfolio_list, what_str, from_str, where_str); error_retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); for(x=1;x<=pfolio_list.getNumRows();x++) { pfolio_id = pfolio_list.getInt( "pfolio",x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); sim_name = pfolio_list.getString( "name",x); info_msg = "INFO: => Started Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); try { retval = DataWarehouse.extractSimResults(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), today, sim_name); } catch(OException oe) { err_msg = "ERROR: => Failed To Extract Simulation Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, err_msg); error_retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); continue; } info_msg = "INFO: => Finished Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); } pfolio_list.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); if (error_retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); else Util.exitSucceed();

### `extractSimResults`

```java
public static int extractSimResults(int pfolio, int run_type, int date, java.lang.String sim_def_name, Table result_list) throws OException
```

This function is used to extract a saved set of simulation to the data warehouse tables. The extraction_info table will be filled with the scenario ids and the corresponding extraction ids. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The portfolio id of the saved result set.
- run_type - The run type of the saved results. (SIMULATION_RUN_TYPE.EOD_SIM_TYPE, SIMULATION_RUN_TYPE.GEN_SIM_TYPE, etc)
- date - The Julian Date that the results were saved on.
- sim_def_name - The name of the simulation used to create the results.
- result_list - Optional table with one COL_TYPE_ENUM.COL_INT containing the list of results to extract. Leaving this argument out results in ALL results being extracted.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractSimResults

**Example:** int x; int today; int retval; int error_retval; int pfolio_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String pfolio_name; String sim_name; String info_msg; String err_msg; Table pfolio_list; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); what_str = "sim_header.pfolio, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "sim_header.run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.run_time = '" + tod_str + "'" + " and sim_header.sim_def_id = sim_def.sim_def_id"; pfolio_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(pfolio_list, what_str, from_str, where_str); error_retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); for(x=1;x<=pfolio_list.getNumRows();x++) { pfolio_id = pfolio_list.getInt( "pfolio",x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); sim_name = pfolio_list.getString( "name",x); info_msg = "INFO: => Started Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); try { retval = DataWarehouse.extractSimResults(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), today, sim_name); } catch(OException oe) { err_msg = "ERROR: => Failed To Extract Simulation Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, err_msg); error_retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); continue; } info_msg = "INFO: => Finished Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); } pfolio_list.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); if (error_retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); else Util.exitSucceed();

### `extractSimResults`

```java
public static int extractSimResults(int pfolio, int run_type, int date, java.lang.String sim_def_name, Table result_list, Table extraction_info) throws OException
```

This function is used to extract a saved set of simulation to the data warehouse tables. The extraction_info table will be filled with the scenario ids and the corresponding extraction ids. This parameter need a valid table object. The table object provided will be cleaned up in each call so it is the responsibility of the caller to save the relevant data after each call to the function. PREREQUISITES: extraction_info must point to a valid Table object MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pfolio - The portfolio id of the saved result set.
- run_type - The run type of the saved results. (SIMULATION_RUN_TYPE.EOD_SIM_TYPE, SIMULATION_RUN_TYPE.GEN_SIM_TYPE, etc)
- date - The Julian Date that the results were saved on.
- sim_def_name - The name of the simulation used to create the results.
- result_list - Optional table with one COL_TYPE_ENUM.COL_INT containing the list of results to extract. Leaving this argument out results in ALL results being extracted.
- extraction_info - Table with two COL_TYPE_ENUM.COL_INT columns. The first column will be filled with the scenario ids and the second column with the corresponding extraction ids for the results being extracted.

**Returns:** Success - return 1 Failure - Throw an OException

**Throws**
- OException - OException on Failure

**AvsFunction:** SCRIPT_DW_ExtractSimResults

**Example:** int x; int today; int retval; int error_retval; int pfolio_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String pfolio_name; String sim_name; String info_msg; String err_msg; Table pfolio_list; Table extraction_info; //Table result_list; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); what_str = "sim_header.pfolio, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "sim_header.run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.run_time = '" + tod_str + "'" + " and sim_header.sim_def_id = sim_def.sim_def_id"; pfolio_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(pfolio_list, what_str, from_str, where_str); error_retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); // Initialize the extraction info table extraction_info = Table.tableNew(); //result_list = Table.tableNew(); // Optional list of results to be extracted for(x=1;x<=pfolio_list.getNumRows();x++) { pfolio_id = pfolio_list.getInt( "pfolio",x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); sim_name = pfolio_list.getString( "name",x); info_msg = "INFO: => Started Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); try { retval = DataWarehouse.extractSimResults(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), today, sim_name, null, extraction_info); } catch(OException oe) { err_msg = "ERROR: => Failed To Extract Simulation Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, err_msg); error_retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); continue; } //Extract the extraction information here, the table will be cleaned up in the next call // ***************************** // ***************************** info_msg = "INFO: => Finished Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); } // destroy the extraction info table before the end of the program extraction_info.destroy(); pfolio_list.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); if (error_retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); else Util.exitSucceed();

### `extractValuationData`

```java
public static int extractValuationData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractValuationData`

```java
public static int extractValuationData(int date, int use_close, int closing_dataset_id) throws OException
```

This function extracts the valuation data for a particular date. Valuation data is market data like curve values, volatilities, correlations, etc. See the Data Warehouse documentation for more information on these functions. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian date to extract the data for.
- use_close - What dataset to extract Universal = 0, Closing = 1
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractValuationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; String log_file; log_file = "DW_Valuation_Extract.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Extraction of Valuation Data To Staging Tables. <="); today = OCalendar.today(); retval = DataWarehouse.extractValuationData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Unable to Extract Valuation Data. See System Error Log For Details. <="); Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitFail(); } Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitSucceed(); } }

### `extractValuationData`

```java
public static int extractValuationData(int date, int use_close, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function extracts the valuation data for a particular date. Valuation data is market data like curve values, volatilities, correlations, etc. See the Data Warehouse documentation for more information on these functions. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- date - The Julian date to extract the data for.
- use_close - What dataset to extract Universal = 0, Closing = 1
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractValuationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; String log_file; int closing_dataset_id = 0; log_file = "DW_Valuation_Extract.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Extraction of Valuation Data To Staging Tables. <="); today = OCalendar.today(); try { retval = DataWarehouse.extractValuationData(today, 1, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Unable to Extract Valuation Data. See System Error Log For Details. <="); Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitFail(); } Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitSucceed(); } }

### `extractVolatilityData`

```java
public static int extractVolatilityData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractVolatilityData`

```java
public static int extractVolatilityData(int date, int use_close, Table index_list) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract volatility data. The data goes into the dw_volatility_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. ASSOCIATED_GUI_PROCESS: This is the same as executing the Data Warehouse->Extract Volatilities->Universal or Data Warehouse->Extract Volatilties->Close in the Market Manager. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: This method requires Security Privilege Extract To Data Warehouse (31000)

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list -

**Returns:** This method returns OLF_RETURN_SUCCEED converted to an integer or one of the other values on a failure.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** SCRIPT_DW_ExtractVolatilityData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractVolatilityData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }

### `extractVolatilityData`

```java
public static int extractVolatilityData(int date, int use_close, Table index_list, int closing_dataset_id) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract volatility data. The data goes into the dw_volatility_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. ASSOCIATED_GUI_PROCESS: This is the same as executing the Data Warehouse->Extract Volatilities->Universal or Data Warehouse->Extract Volatilties->Close in the Market Manager. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: This method requires Security Privilege Extract To Data Warehouse (31000)

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - (Optional) A table with type columns of type COL_INT. The first column containing the Volatility ID's and the second containing the Shadow Id's for that volatility to extract. If this isn't specified all are extracted.
- closing_dataset_id -

**Returns:** This method returns OLF_RETURN_SUCCEED converted to an integer or one of the other values on a failure.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** SCRIPT_DW_ExtractVolatilityData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractVolatilityData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }

### `extractVolatilityData`

```java
public static int extractVolatilityData(int date, int use_close, Table index_list, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract volatility data. The data goes into the dw_volatility_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. ASSOCIATED_GUI_PROCESS: This is the same as executing the Data Warehouse->Extract Volatilities->Universal or Data Warehouse->Extract Volatilties->Close in the Market Manager. MINIMUM_SYSTEM_VERSION: V18 SECURITY: This method requires Security Privilege Extract To Data Warehouse (31000)

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - (Optional) A table with type columns of type COL_INT. The first column containing the Volatility ID's and the second containing the Shadow Id's for that volatility to extract. If this isn't specified all are extracted.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Returns:** This method returns OLF_RETURN_SUCCEED converted to an integer or one of the other values on a failure.

**Throws**
- OException - This method throws an OException on error.

**AvsFunction:** SCRIPT_DW_ExtractVolatilityData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractVolatilityData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }

### `extractCorrelationData`

```java
public static int extractCorrelationData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractCorrelationData`

```java
public static int extractCorrelationData(int date, int use_close, Table index_list) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract correlation data. The data goes into the dw_correlation_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractCorrelationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractCorrelationData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }

### `extractCorrelationData`

```java
public static int extractCorrelationData(int date, int use_close, Table index_list, int closing_dataset_id) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract correlation data. The data goes into the dw_correlation_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the Correlation ID's to extract. If this is not specified all are extracted.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractCorrelationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractCorrelationData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }

### `extractCorrelationData`

```java
public static int extractCorrelationData(int date, int use_close, Table index_list, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function is used as part of the Data Warehouse extraction process to extract correlation data. The data goes into the dw_correlation_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the Correlation ID's to extract. If this is not specified all are extracted.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractCorrelationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.ExtractCorrelationData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }

### `extractRateIndexOutputData`

```java
public static int extractRateIndexOutputData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractRateIndexOutputData`

```java
public static int extractRateIndexOutputData(int date, int use_close, Table index_list) throws OException
```

This function extracts the output data for a set of rate indexes to the data warehouse. The data goes into the dw_rate_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractRateIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractRateIndexOutputData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractRateIndexOutputData`

```java
public static int extractRateIndexOutputData(int date, int use_close, Table index_list, int closing_dataset_id) throws OException
```

This function extracts the output data for a set of rate indexes to the data warehouse. The data goes into the dw_rate_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractRateIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractRateIndexOutputData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractRateIndexOutputData`

```java
public static int extractRateIndexOutputData(int date, int use_close, Table index_list, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function extracts the output data for a set of rate indexes to the data warehouse. The data goes into the dw_rate_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractRateIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractRateIndexOutputData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractPriceIndexOutputData`

```java
public static int extractPriceIndexOutputData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractPriceIndexOutputData`

```java
public static int extractPriceIndexOutputData(int date, int use_close, Table index_list) throws OException
```

This function extracts the output data for a set of price indexes to the data warehouse. The data goes into the dw_price_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractPriceIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractPriceIndexOutputData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractPriceIndexOutputData`

```java
public static int extractPriceIndexOutputData(int date, int use_close, Table index_list, int closing_dataset_id) throws OException
```

This function extracts the output data for a set of price indexes to the data warehouse. The data goes into the dw_price_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractPriceIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractPriceIndexOutputData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractPriceIndexOutputData`

```java
public static int extractPriceIndexOutputData(int date, int use_close, Table index_list, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function extracts the output data for a set of price indexes to the data warehouse. The data goes into the dw_price_index_output_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractPriceIndexOutputData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractPriceIndexOutputData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractIndexRatesPricesData`

```java
public static int extractIndexRatesPricesData(int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `extractIndexRatesPricesData`

```java
public static int extractIndexRatesPricesData(int date, int use_close, Table index_list) throws OException
```

This function extracts the prices/rates for a set of indexes to the data warehouse. The data goes into the dw_index_price_rate_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. When extractIndexRatesPricesData (today, 0) is used, a record is inserted in the dw_extraction_log table. The run_type in this table is set to 2000. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractIndexRatesPricesData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractIndexRatesPricesData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractIndexRatesPricesData`

```java
public static int extractIndexRatesPricesData(int date, int use_close, Table index_list, int closing_dataset_id) throws OException
```

This function extracts the prices/rates for a set of indexes to the data warehouse. The data goes into the dw_index_price_rate_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. When extractIndexRatesPricesData (today, 0) is used, a record is inserted in the dw_extraction_log table. The run_type in this table is set to 2000. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractIndexRatesPricesData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractIndexRatesPricesData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `extractIndexRatesPricesData`

```java
public static int extractIndexRatesPricesData(int date, int use_close, Table index_list, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function extracts the prices/rates for a set of indexes to the data warehouse. The data goes into the dw_index_price_rate_values table. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. When extractIndexRatesPricesData (today, 0) is used, a record is inserted in the dw_extraction_log table. The run_type in this table is set to 2000. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- date - The Julian Date to extract the data for.
- use_close - Use Closing or Universal Data. 0 - Universal, 1 - Closing
- index_list - Optional single column of type COL_TYPE_ENUM.COL_INT containing the index ID's to extract. If this isn't specified all are extracted.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ExtractIndexRatesPricesData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractIndexRatesPricesData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }

### `convertScenarioResults`

```java
public static Table convertScenarioResults( Table scenario_results, int table_type) throws OException
```

This function takes the scenario results and converts them from the current result format to the appropriate format for the data warehouse table that is to hold the results. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scenario_results - The results for a particular scenario.
- table_type - The enumeration for the result set. See the DW_RESULT_TABLES enumerations

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ConvertScenarioResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int pfolio; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; Table sim_info; Table sim_results; Table scenario_table; Table extracted_results; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0){ Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for (int x = 1; x <= sim_info.getNumRows(); x++){ pfolio = sim_info.getInt(1, x); sim_run_id = sim_info.getInt(2, x); sim_def_name = sim_info.getString(3, x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable("scenario_results", 1); extracted_results = DataWarehouse.convertScenarioResults(scenario_table, DW_RESULT_TABLES.DW_TRANSACTION_TABLE.toInt()); extracted_results.printTable(); sim_results.destroy(); extracted_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed(); } }

### `convertScenarioResults`

```java
public static Table convertScenarioResults( Table scenario_results, int table_type, Table result_list) throws OException
```

This function takes the scenario results and converts them from the current result format to the appropriate format for the data warehouse table that is to hold the results. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- scenario_results - The results for a particular scenario.
- table_type - The enumeration for the result set. See the DW_RESULT_TABLES enumerations
- result_list - Option table containing a COL_TYPE_ENUM.COL_INT of results to extract. Excluding this argument extracts all results for a given table type.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ConvertScenarioResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int pfolio; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; Table sim_info; Table sim_results; Table scenario_table; Table extracted_results; Table result_list = Util.NULL_TABLE; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0){ Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for (int x = 1; x <= sim_info.getNumRows(); x++){ pfolio = sim_info.getInt(1, x); sim_run_id = sim_info.getInt(2, x); sim_def_name = sim_info.getString(3, x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable("scenario_results", 1); extracted_results = DataWarehouse.convertScenarioResults(scenario_table, DW_RESULT_TABLES.DW_TRANSACTION_TABLE.toInt(), result_list); extracted_results.printTable(); sim_results.destroy(); extracted_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed(); } }

### `convertValuationData`

```java
public static Table convertValuationData(int table_type, Table criteria_list, int date, int use_close) throws OException
```

No description documented.

**Throws**
- OException

### `convertValuationData`

```java
public static Table convertValuationData(int table_type, Table criteria_list, int date, int use_close, int closing_dataset_id) throws OException
```

This function is used to convert valuation data (i.e. index data sets, volatilities, etc) to a specified format necessary to save them in the Data Warehouse staging tables. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. table_type values: DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE DW_RESULT_TABLES.DW_RATE_INDEX_OUTPUT_TABLE DW_RESULT_TABLES.DW_PRICE_INDEX_OUTPUT_TABLE DW_RESULT_TABLES.DW_VOLATILITY_TABLE DW_RESULT_TABLES.DW_CORRELATION_TABLE MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_type - The type of data to extract. See list of values in Comments.
- criteria_list - (Optional) This table contains a list of indices to process. If none is provided the process will run for all indices.
- date - The julian date for the closing data set to use, only value if use_close is set to 1
- use_close - A flag to indicate wether or not to use closing data. 0 = Universal,1 = Closing.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ConvertValuationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list, dw_results; index_list = Table.tableNew(); index_list.addCol("index_id", COL_TYPE_ENUM.COL_INT); index_list.addNumRows(2); index_list.setInt(1, 1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); index_list.setInt(1, 2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.DEM")); dw_results = DataWarehouse.convertValuationData( DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE.toInt(), index_list, OCalendar.today(), 1); dw_results.viewTable(); dw_results.destroy(); index_list.destroy(); } }

### `convertValuationData`

```java
public static Table convertValuationData(int table_type, Table criteria_list, int date, int use_close, int closing_dataset_id, int ignore_load_close_errors) throws OException
```

This function is used to convert valuation data (i.e. index data sets, volatilities, etc) to a specified format necessary to save them in the Data Warehouse staging tables. This function is designed to complement, not replace, the existing market data import and export functions. Instead of exporting data to a flat file, the data can be exported directly to a relational table. table_type values: DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE DW_RESULT_TABLES.DW_RATE_INDEX_OUTPUT_TABLE DW_RESULT_TABLES.DW_PRICE_INDEX_OUTPUT_TABLE DW_RESULT_TABLES.DW_VOLATILITY_TABLE DW_RESULT_TABLES.DW_CORRELATION_TABLE MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- table_type - The type of data to extract. See list of values in Comments.
- criteria_list - (Optional) This table contains a list of indices to process. If none is provided the process will run for all indices.
- date - The julian date for the closing data set to use, only value if use_close is set to 1
- use_close - A flag to indicate wether or not to use closing data. 0 = Universal,1 = Closing.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING
- ignore_load_close_errors - A flag to indicate whether to ignore errors related to loading closing market data. The default value is 1. If passed 0, then the function will fail on first occurence of load close failure and throw an OException with appropriate error message.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_ConvertValuationData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list, dw_results; int closing_dataset_id = 0; index_list = Table.tableNew(); index_list.addCol("index_id", COL_TYPE_ENUM.COL_INT); index_list.addNumRows(2); index_list.setInt(1, 1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); index_list.setInt(1, 2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.DEM")); try { dw_results = DataWarehouse.convertValuationData( DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE.toInt(), index_list, OCalendar.today(), 1, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } dw_results.viewTable(); dw_results.destroy(); index_list.destroy(); } }

### `purgeExtractedResults`

```java
public static int purgeExtractedResults(int extraction_id) throws OException
```

This function deletes a set of data warehouse results from the database permanently. This function shouldn't be used to handle the period purge of data warehouse results. That should be handled by using the systems archiving utilities. This function should be used to clean up test data and extractions done in error. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- extraction_id - The extraction_id of the data warehouse set to purge.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_PurgeExtractedResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, purge_date, extraction_id, retval; String purge_date_str, what, from, where; Table extraction_list; today = OCalendar.today(); purge_date = OCalendar.getSOM(OCalendar.getSOM(today) - 1); purge_date_str = OCalendar.formatJdForDbAccess(purge_date); what = "extraction_id"; from = "dw_extraction_log"; where = "db_status = " + IDX_DB_STATUS_ENUM.IDX_DB_STATUS_VALIDATED + " and system_date <= '" + purge_date_str + "'"; extraction_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(extraction_list, what, from, where); for (int x = 1; x <= extraction_list.getNumRows(); x++){ extraction_id = extraction_list.getInt(1, x); retval = DataWarehouse.purgeExtractedResults(extraction_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("Failed to Purge Results for extraction_id = " + extraction_id + "\n"); } extraction_list.destroy(); Util.exitSucceed(); } }

### `createExtractionLogTable`

```java
public static Table createExtractionLogTable(int sim_run_id, int run_type, int pfolio, int scenario_seq_num, java.lang.String scenario_name, java.lang.String sim_def_name) throws OException
```

This function creates the extract log table for processing. This is the first step required to use the data warehouse functionality. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sim_run_id - The unique_id for the simulation run that you are extracting data for.
- run_type - The run_type of the simulation run that you are extracting for.
- pfolio - The portfolio id to associate with the extraction
- scenario_seq_num - The number of the scenario to associate with the extraction
- scenario_name - The name of the scenario to associate with the extraction
- sim_def_name - The name of the simulation definition to associate with the extraction.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_CreateExtractionLogTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } //Assign a single extraction log id for each sim_run_id. This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); OConsole.oprint("\nExtraction ID: " + extraction_id + "\n"); } }

### `setExtractionRecordStatus`

```java
public static int setExtractionRecordStatus(int extraction_id, int status) throws OException
```

This functions is used to set the status of a particular extraction. This is used to indicate completion, error, etc. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- extraction_id - The extract_id returned for a call to createExtractionLogEntry
- status - The new status for the extraction_record. See documentation on global variables for the DW_ statuses available.

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_SetExtractionRecordStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id, retVal; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } //Assign a single extraction log id for each sim_run_id. This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); retVal = DataWarehouse.setExtractionRecordStatus(extraction_id, DW_EXTRACTION_STATUS.DW_EXTRACTION_FINISHED.toInt()); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Could not set dw_extraction_log entry for extraction_id " + extraction_id + " to finished."); } else { OConsole.oprint("Successfully Set Extractioin ID: " + extraction_id + "\n"); } } }

### `insertResults`

```java
public static int insertResults( Table tran_results, int extraction_id) throws OException
```

This functions inserts the Data Warehouse results into the table specified in the name of the result_table argument. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- tran_results - The table of results to import. The name of the table should be the name of the database table to insert the results into.
- extraction_id - The extraction_id from the initial call to createExtractionLogEntry .

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_InsertResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int extraction_id = 0; Table base_mtm = Util.NULL_TABLE; int retval; String log_file = ""; Table extraction_log = Util.NULL_TABLE; // Insert the Data into the USER_base_mtm_results table retval = DataWarehouse.insertResults(base_mtm, extraction_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Could not Write Data to USER_base_mtm_results <="); extraction_log.destroy(); base_mtm.clearRows(); DataWarehouse.setExtractionRecordStatus(extraction_id, DW_EXTRACTION_STATUS.DW_EXTRACTION_FAILED.toInt()); } } }

### `createExtractionLogEntry`

```java
public static int createExtractionLogEntry( Table extraction_log) throws OException
```

This function creates an entry in the dw_extraction_log table for the new extraction. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- extraction_log - A table created by a call to createExtractionLogTable ()

**Throws**
- OException

**AvsFunction:** SCRIPT_DW_CreateExtractionLogEntry

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } // Assign a single extraction log id for each sim_run_id. // This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); OConsole.oprint("\nExtraction ID: " + extraction_id + "\n"); } }

### `updateETLStatus`

```java
public static int updateETLStatus(int extraction_id, int etl_status) throws OException
```

This functions updates the archival status (extraction, translation, and loading) of staged data to another database environment. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- extraction_id - The extraction_id to update.
- etl_status - The new etl_status for the extraction_id. See the DW_ETL_ enumerations for all of the possible combinations.

**Throws**
- OException

**AvsFunction:** DW_UpdateETLStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, extraction_id, retval; String tod_str, what, from, where; Table del; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); del = Table.tableNew(); what = "extraction_id"; from = "dw_extraction_log"; where = "db_status = " + IDX_DB_STATUS_ENUM.IDX_DB_STATUS_VALIDATED + " and system_date = '" + tod_str + "'"; DBaseTable.loadFromDbWithSQL(del, what, from, where); for (int x = 1; x <= del.getNumRows(); x++){ extraction_id = del.getInt(1, x); retval = DataWarehouse.updateETLStatus(extraction_id, DW_EL_ETL_STATUS.DW_ETL_EXPORT_FINISHED.toInt()); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to Update the ETL Status due to a Database Error\n"); } } del.destroy(); Util.exitSucceed(); } }

## Source examples

```java
int x; int today; int pfolio; int retval; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; String scenario_name; Table sim_info; Table sim_results; Table scenario_table; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); DataMaint Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0) { Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for(x=1;x<=sim_info.getNumRows();x++) { pfolio = sim_info.getInt(1,x); sim_run_id = sim_info.getInt(2,x); sim_def_name = sim_info.getString(3,x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable( "scenario_results",1); scenario_name = scenario_table.getString( "scenario_name",1); try { retval = DataWarehouse.extractScenarioResults(scenario_table, sim_run_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), pfolio, 1, scenario_name, sim_def_name); } catch(OException oe) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Failed to Extract Simulation Results for Portfolio " + pfolio_name); continue; } sim_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed();
```

```java
int x; int today; int pfolio; int retval; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; String scenario_name; Table sim_info; Table sim_results; Table scenario_table; //Table result_list; Table extraction_info; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0) { Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Initialize the extraction info table extraction_info = Table.tableNew(); //result_list = Table.tableNew(); // Optional list of results to be extracted // Loop for each portfolio for(x=1;x<=sim_info.getNumRows();x++) { pfolio = sim_info.getInt(1,x); sim_run_id = sim_info.getInt(2,x); sim_def_name = sim_info.getString(3,x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable( "scenario_results",1); scenario_name = scenario_table.getString( "scenario_name",1); try { retval = DataWarehouse.extractScenarioResults(scenario_table, sim_run_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), pfolio, 1, scenario_name, sim_def_name, null, extraction_info); } catch(OException oe) { pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Failed to Extract Simulation Results for Portfolio " + pfolio_name); continue; } //Extract the extraction information here, the table will be cleaned up in the next call // ***************************** // ***************************** sim_results.destroy(); } // destroy the extraction info table before the end of the program extraction_info.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed();
```

```java
int x; int today; int retval; int error_retval; int pfolio_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String pfolio_name; String sim_name; String info_msg; String err_msg; Table pfolio_list; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); what_str = "sim_header.pfolio, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "sim_header.run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.run_time = '" + tod_str + "'" + " and sim_header.sim_def_id = sim_def.sim_def_id"; pfolio_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(pfolio_list, what_str, from_str, where_str); error_retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); for(x=1;x<=pfolio_list.getNumRows();x++) { pfolio_id = pfolio_list.getInt( "pfolio",x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); sim_name = pfolio_list.getString( "name",x); info_msg = "INFO: => Started Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); try { retval = DataWarehouse.extractSimResults(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), today, sim_name); } catch(OException oe) { err_msg = "ERROR: => Failed To Extract Simulation Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, err_msg); error_retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); continue; } info_msg = "INFO: => Finished Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); } pfolio_list.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); if (error_retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); else Util.exitSucceed();
```

```java
int x; int today; int retval; int error_retval; int pfolio_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String pfolio_name; String sim_name; String info_msg; String err_msg; Table pfolio_list; Table extraction_info; //Table result_list; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); what_str = "sim_header.pfolio, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "sim_header.run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt() + " and sim_header.run_time = '" + tod_str + "'" + " and sim_header.sim_def_id = sim_def.sim_def_id"; pfolio_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(pfolio_list, what_str, from_str, where_str); error_retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); // Initialize the extraction info table extraction_info = Table.tableNew(); //result_list = Table.tableNew(); // Optional list of results to be extracted for(x=1;x<=pfolio_list.getNumRows();x++) { pfolio_id = pfolio_list.getInt( "pfolio",x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); sim_name = pfolio_list.getString( "name",x); info_msg = "INFO: => Started Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); try { retval = DataWarehouse.extractSimResults(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE.toInt(), today, sim_name, null, extraction_info); } catch(OException oe) { err_msg = "ERROR: => Failed To Extract Simulation Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, err_msg); error_retval = OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt(); continue; } //Extract the extraction information here, the table will be cleaned up in the next call // ***************************** // ***************************** info_msg = "INFO: => Finished Extracting Results for Portfolio <" + pfolio_name + "> <="; Util.errorWriteString(log_file, info_msg); } // destroy the extraction info table before the end of the program extraction_info.destroy(); pfolio_list.destroy(); Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); if (error_retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) Util.exitFail(); else Util.exitSucceed();
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; String log_file; log_file = "DW_Valuation_Extract.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Extraction of Valuation Data To Staging Tables. <="); today = OCalendar.today(); retval = DataWarehouse.extractValuationData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Unable to Extract Valuation Data. See System Error Log For Details. <="); Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitFail(); } Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; String log_file; int closing_dataset_id = 0; log_file = "DW_Valuation_Extract.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Extraction of Valuation Data To Staging Tables. <="); today = OCalendar.today(); try { retval = DataWarehouse.extractValuationData(today, 1, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Unable to Extract Valuation Data. See System Error Log For Details. <="); Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitFail(); } Util.errorWriteString(log_file, "INFO: => Finished Extracting Valuation Data To Staging Tables. <="); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractVolatilityData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractVolatilityData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractVolatilityData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing volatility data.\n"); } else { OConsole.oprint("Closing volatility data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractCorrelationData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractCorrelationData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.ExtractCorrelationData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing correlation data.\n"); } else { OConsole.oprint("Closing correlation data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractRateIndexOutputData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractRateIndexOutputData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractRateIndexOutputData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractPriceIndexOutputData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractPriceIndexOutputData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractPriceIndexOutputData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; today = OCalendar.today(); retval = DataWarehouse.extractIndexRatesPricesData(today, 1); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; today = OCalendar.today(); retval = DataWarehouse.extractIndexRatesPricesData(today, 1, index_list); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table index_list = Util.NULL_TABLE; int closing_dataset_id = 0; today = OCalendar.today(); try { retval = DataWarehouse.extractIndexRatesPricesData(today, 1, index_list, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to extract closing index data.\n"); } else { OConsole.oprint("Closing index data extract complete.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int pfolio; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; Table sim_info; Table sim_results; Table scenario_table; Table extracted_results; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0){ Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for (int x = 1; x <= sim_info.getNumRows(); x++){ pfolio = sim_info.getInt(1, x); sim_run_id = sim_info.getInt(2, x); sim_def_name = sim_info.getString(3, x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable("scenario_results", 1); extracted_results = DataWarehouse.convertScenarioResults(scenario_table, DW_RESULT_TABLES.DW_TRANSACTION_TABLE.toInt()); extracted_results.printTable(); sim_results.destroy(); extracted_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today; int pfolio; int sim_run_id; String tod_str; String log_file; String what_str; String from_str; String where_str; String sim_def_name; String pfolio_name; Table sim_info; Table sim_results; Table scenario_table; Table extracted_results; Table result_list = Util.NULL_TABLE; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); log_file = "DW_Extract_All_Results.log"; Util.errorInitLog(log_file); Util.errorWriteString(log_file, "INFO: => Starting Sim Results Extraction <="); sim_info = Table.tableNew(); what_str = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from_str = "sim_header, sim_def"; where_str = "run_time = '" + tod_str + "' and run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and sim_header.sim_def_id = sim_def.sim_def_id"; DBaseTable.loadFromDbWithSQL(sim_info, what_str, from_str, where_str); if (sim_info.getNumRows() <= 0){ Util.errorWriteString(log_file, "INFO: => No EOD Revals Have Been Run Today. <="); Util.exitFail(); } // Loop for each portfolio for (int x = 1; x <= sim_info.getNumRows(); x++){ pfolio = sim_info.getInt(1, x); sim_run_id = sim_info.getInt(2, x); sim_def_name = sim_info.getString(3, x); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); Util.errorWriteString(log_file, "WARNING: Unable to Load Simulation Results for Portfolio " + pfolio_name); continue; } // Extract the first scenario's results scenario_table = sim_results.getTable("scenario_results", 1); extracted_results = DataWarehouse.convertScenarioResults(scenario_table, DW_RESULT_TABLES.DW_TRANSACTION_TABLE.toInt(), result_list); extracted_results.printTable(); sim_results.destroy(); extracted_results.destroy(); } Util.errorWriteString(log_file, "INFO: => Finished Sim Results Extraction <="); sim_info.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list, dw_results; index_list = Table.tableNew(); index_list.addCol("index_id", COL_TYPE_ENUM.COL_INT); index_list.addNumRows(2); index_list.setInt(1, 1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); index_list.setInt(1, 2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.DEM")); dw_results = DataWarehouse.convertValuationData( DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE.toInt(), index_list, OCalendar.today(), 1); dw_results.viewTable(); dw_results.destroy(); index_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list, dw_results; int closing_dataset_id = 0; index_list = Table.tableNew(); index_list.addCol("index_id", COL_TYPE_ENUM.COL_INT); index_list.addNumRows(2); index_list.setInt(1, 1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); index_list.setInt(1, 2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.DEM")); try { dw_results = DataWarehouse.convertValuationData( DW_RESULT_TABLES.DW_INDEX_PRICE_RATE_TABLE.toInt(), index_list, OCalendar.today(), 1, closing_dataset_id, 0); } (OException e) { OConsole.oprint("Exception : Unable to extract closing data.\n" + e.getMessage()); } dw_results.viewTable(); dw_results.destroy(); index_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, purge_date, extraction_id, retval; String purge_date_str, what, from, where; Table extraction_list; today = OCalendar.today(); purge_date = OCalendar.getSOM(OCalendar.getSOM(today) - 1); purge_date_str = OCalendar.formatJdForDbAccess(purge_date); what = "extraction_id"; from = "dw_extraction_log"; where = "db_status = " + IDX_DB_STATUS_ENUM.IDX_DB_STATUS_VALIDATED + " and system_date <= '" + purge_date_str + "'"; extraction_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(extraction_list, what, from, where); for (int x = 1; x <= extraction_list.getNumRows(); x++){ extraction_id = extraction_list.getInt(1, x); retval = DataWarehouse.purgeExtractedResults(extraction_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) OConsole.oprint("Failed to Purge Results for extraction_id = " + extraction_id + "\n"); } extraction_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } //Assign a single extraction log id for each sim_run_id. This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); OConsole.oprint("\nExtraction ID: " + extraction_id + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id, retVal; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } //Assign a single extraction log id for each sim_run_id. This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); retVal = DataWarehouse.setExtractionRecordStatus(extraction_id, DW_EXTRACTION_STATUS.DW_EXTRACTION_FINISHED.toInt()); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Could not set dw_extraction_log entry for extraction_id " + extraction_id + " to finished."); } else { OConsole.oprint("Successfully Set Extractioin ID: " + extraction_id + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int extraction_id = 0; Table base_mtm = Util.NULL_TABLE; int retval; String log_file = ""; Table extraction_log = Util.NULL_TABLE; // Insert the Data into the USER_base_mtm_results table retval = DataWarehouse.insertResults(base_mtm, extraction_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.errorWriteString(log_file, "ERROR: => Could not Write Data to USER_base_mtm_results <="); extraction_log.destroy(); base_mtm.clearRows(); DataWarehouse.setExtractionRecordStatus(extraction_id, DW_EXTRACTION_STATUS.DW_EXTRACTION_FAILED.toInt()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio, sim_run_id, sim_def_id, extraction_id; String what, from, where, sim_def_name, pfolio_name, scenario_name; Table sim_info, sim_results, extraction_log; sim_def_id = 20063; //SIMULATION DEFINITION ID today = OCalendar.today(); scenario_name = "ScenarioName"; // Select all of the sim_run_id's from the current date where the run_type is EOD and the sim_run_id // has not already been processed in the dw_extraction_log table. The select statement in the where // clause is used to determine which sim_run_id's have already been processed for the current business date sim_info = Table.tableNew(); what = "sim_header.pfolio, sim_header.sim_run_id, sim_def.name"; from = "sim_header, sim_def"; where = "sim_header.sim_def_id = sim_def.sim_def_id and sim_def.sim_def_id=" + sim_def_id; DBaseTable.loadFromDbWithSQL(sim_info, what, from, where); if ((Table.isTableValid(sim_info) == 0) || (sim_info.getNumRows() <= 0)){ OConsole.oprint("\nINFO: No new EOD revals have been run today"); Util.exitFail(); } sim_results = Util.NULL_TABLE; pfolio = sim_info.getInt(1, 1); sim_run_id = sim_info.getInt(2, 1); sim_def_name = sim_info.getString(3, 1); sim_results = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today, 0); if (Table.isTableValid(sim_results) == 0){ pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\nWARNING => Unable to load simulation results for portfolio " + pfolio_name); } // Assign a single extraction log id for each sim_run_id. // This id is then passed to each of the following scripts that are called. extraction_log = DataWarehouse.createExtractionLogTable(sim_run_id, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), pfolio, -1, scenario_name, sim_def_name); extraction_log.viewTable(); extraction_id = DataWarehouse.createExtractionLogEntry(extraction_log); OConsole.oprint("\nExtraction ID: " + extraction_id + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, extraction_id, retval; String tod_str, what, from, where; Table del; today = OCalendar.today(); tod_str = OCalendar.formatJdForDbAccess(today); del = Table.tableNew(); what = "extraction_id"; from = "dw_extraction_log"; where = "db_status = " + IDX_DB_STATUS_ENUM.IDX_DB_STATUS_VALIDATED + " and system_date = '" + tod_str + "'"; DBaseTable.loadFromDbWithSQL(del, what, from, where); for (int x = 1; x <= del.getNumRows(); x++){ extraction_id = del.getInt(1, x); retval = DataWarehouse.updateETLStatus(extraction_id, DW_EL_ETL_STATUS.DW_ETL_EXPORT_FINISHED.toInt()); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Error: Unable to Update the ETL Status due to a Database Error\n"); } } del.destroy(); Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `DataWarehouse.html`, `DataWarehouse_1.html`
