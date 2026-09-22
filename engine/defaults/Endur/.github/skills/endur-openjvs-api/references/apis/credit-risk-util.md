# CreditRiskUtil

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CreditRiskUtil extends java.lang.Object`

This class contains utility methods for the credit and risk engines.

## Constructors

### `CreditRiskUtil`

```java
public CreditRiskUtil()
```

No description documented.

## Methods

### `saveCreditRiskEodTable`

```java
public static int saveCreditRiskEodTable( Table eod_table, int exp_defn_id, int program_type) throws OException
```

Saves the data in eod_table as an AFS file named"<program_type name>/eod_results.<exp_def_id>". For example, if program_type=0 and exp_defn_id=20011, the data in eod_table will be saved in an AFS file named "CREDIT/eod_results.20011". This function takes a user-defined table of credit or risk data for a given exposure definition id and stores the data table in the abacus_file_system table. This is typically used to store any batch related information that may be needed for future batch runs or for reporting purposes. See retrieveCreditRiskEodTable for details on how to retrieve end of day credit/risk results that have been saved with this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_table - The table containing data to be saved in an AFS file. Typically the table will contain credit/risk end-of-day results.
- exp_defn_id - The id of the exposure definition to be used in naming the AFS file to be saved.
- program_type - A credit/risk indicator where 0=CREDIT and 1=RISK to be used in naming the AFS file to be saved.

**Throws**
- OException

**AvsFunction:** Save_Credit_Risk_Eod_Table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info, all_results_table, argt = Util.NULL_TABLE; String what, from, where; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt.getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // Credit_Batch_Init returns the criteria lines being monitored, the credit_lines // summing table to be sent to the Credit Engine, and an empty trade_info table // also to be sent to the Credit Engine. return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in(" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt() + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL.toInt() + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // This information will be displayed on the drill down deal table and it will also be passed to // to the update script(if exposure definition is configured to use an update script). // // NOTE: The deal script will populate the extra trade data columns on the deal script returnt. client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0){ // Check criteria on all trades and calculate exposures. Exposures will // be summed into the credit_lines and the trade_info table. CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); // Save out the Credit/Risk Eod Batch File all_results_table = Table.tableNew(); all_results_table.addCol("exp_defn_id", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("engine_id", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("credit_lines", COL_TYPE_ENUM.COL_TABLE); all_results_table.addCol("trade_info", COL_TYPE_ENUM.COL_TABLE); all_results_table.addCol("report_date", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("client_trade_info", COL_TYPE_ENUM.COL_TABLE); all_results_table.addRow(); all_results_table.setInt("exp_defn_id", 1, monitored_exp_defn_id); all_results_table.setInt("engine_id", 1, engine_id); all_results_table.setTable("credit_lines", 1, credit_lines); all_results_table.setTable("trade_info", 1, trade_info); all_results_table.setInt("report_date", 1, OCalendar.today()); all_results_table.setTable("client_trade_info", 1, client_trade_info); CreditRiskUtil.saveCreditRiskEodTable(all_results_table, monitored_exp_defn_id, program_type); } }

### `retrieveCreditRiskEodTable`

```java
public static Table retrieveCreditRiskEodTable(int exp_defn_id, int program_type) throws OException
```

Retrieves table data that was saved as an AFS file named "<program_type name>/eod_results.<exp_defn_id>". For example, if program_type=1 and exp_defn_id=20006, the function will retrieve table data from the AFS file named "RISK/eod_results.20006". This function returns a user-defined table of credit or risk data for a given exposure definition id that was saved using the saveCreditRiskEodTable () function. This table is stored in the abacus_file_system and is typically used to store any batch related information that may be needed for future batch runs or for reporting purposes. See saveCreditRiskEodTable for details on how to save end of day credit/risk results that may be retrieved with this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exp_defn_id - The id of the exposure definition to be used in specifying the AFS filename from which to retrieve table data.
- program_type - A credit/risk indicator where 0=CREDIT and 1=RISK to be used in specifying the AFS filename from which to retrieve table data.

**Throws**
- OException

**AvsFunction:** Retrieve_Credit_Risk_Eod_Table

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table eodTable; int type, exposureDef; type = 0; //CREDIT exposureDef = 20001; //eod_result.20001 //Purpose: Retrieve eod result table for exposure definition 20001 OConsole.oprint("\nSTART of CreditRiskUtil.retrieveCreditRiskEodTable"); eodTable = CreditRiskUtil.retrieveCreditRiskEodTable(exposureDef, type); if (eodTable.getNumRows() > 0){ OConsole.oprint("\nSuccessfully retrieved EOD Table"); eodTable.viewTable(); eodTable.destroy(); OConsole.oprint("\nEND of CreditRiskUtil.retrieveCreditRiskEodTable\n"); Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Table"); OConsole.oprint("\nEND of CreditRiskUtil.retrieveCreditRiskEodTable\n"); Util.exitFail(); } } }

### `getExceptionByID`

```java
public static Table getExceptionByID(int exception_id) throws OException
```

Retrieves the row in the RSK_EXCEPTION table with the specified exception id. Can be used in Trading or Credit/Risk Op Service post-process scripts where the argt has an exception id. Context: This is an internal function and should not be called by end users. GUI: Accounting Manual Entry MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exception_id - the exception id that uniquely identifies the exception.

**Throws**
- OException

**AvsFunction:** CREDIT_GetExceptionByID

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, resultsTbl, exceptionRow; int num_rows, exception_id; //Trading op service post process resultsTbl = argt .getTable("Credit Results", 1); num_rows = resultsTbl.getNumRows(); for (int row = 1; row <= num_rows; row++){ exception_id = resultsTbl.getInt("exception_id", row); if (exception_id == 0){ continue; } exceptionRow = CreditRiskUtil.getExceptionByID(exception_id); exceptionRow.viewTable(); exceptionRow.destroy(); } } }

### `updateExceptionUserInfo`

```java
public static int updateExceptionUserInfo(int exception_id, java.lang.String user_info1, java.lang.String user_info2, java.lang.String user_info3) throws OException
```

Updates the user info fields for the specified exception id. Can be used in a Trading or Credit/Risk Check operation service script to modify the user_info fields of an exception. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- exception_id - the exception id that identifies which exception should be updated.
- user_info1 - the new value of the user_info1 field.
- user_info2 - the new value of the user_info2 field.
- user_info3 - the new value of the user_info3 field.

**Throws**
- OException

**AvsFunction:** CREDIT_UpdateExceptionUserInfo

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table resultsTbl, argt = Util.NULL_TABLE;; int num_rows, exception_id; //Credit Check operation service resultsTbl = argt .getTable("results", 1); num_rows = resultsTbl.getNumRows(); for (int row = 1; row <= num_rows; row++){ exception_id = resultsTbl.getInt("exception_id", row); if (exception_id == 0){ continue; } CreditRiskUtil.updateExceptionUserInfo(exception_id, "abc", "def", "ghi"); } } }

### `retrieveCheckingCriteria`

```java
public static Table retrieveCheckingCriteria(java.lang.String crit_name, int defn_id) throws OException
```

This function retrieves all checking criteria associated with a given criteria type and an exposure definition. Used in rtpe scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- crit_name - criteria type name (valid names contained in rsk_value_types table)
- defn_id - exposure definition id

**Throws**
- OException

**AvsFunction:** Retrieve_Checking_Criteria

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table criteria_table; String criteria; int exp_defn_id; // Retrieve all Toolset criteria specified in exp def 20001 criteria = "Toolset"; exp_defn_id = 20001; criteria_table = CreditRiskUtil.retrieveCheckingCriteria(criteria, exp_defn_id); criteria_table.viewTable(); criteria_table.destroy(); } }

### `retrieveNumIns`

```java
public static int retrieveNumIns( Table argt) throws OException
```

This function returns the number of transactions passed to a credit, risk, or RTPE (old style) deal script, or a trading type operation service pre-process script. A set of transactions are embedded in the argt passed to the deal script, and this function along with retrieveIns () could be used to retrieve the deals. This function has been replaced with retrieveNumTrans (). 1) Used only in credit/risk/rtpe/operation service (preprocess) deal scripts. 2) The value returned by this function is typically used as a looping parameter to control the number of times the retrieveIns function is called. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - The argt table passed to the deal script with embedded instrument pointers.

**Throws**
- OException

**AvsFunction:** Credit_Retrieve_Num_Ins

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Purpose: This is pre-process script. Create a Standart OPS Service Script // to Prevent Amendements/Cancellations after the EOD has been run. Transaction tran; Table preProcess, argt = Util.NULL_TABLE; int iPfolio, iNumOfIns; String what, from, where, sDate; OConsole.oprint("\nSTART of CreditRiskUtil.retrieveNumIns\n"); sDate = OCalendar.formatJdForDbAccess(OCalendar.today()); iNumOfIns = CreditRiskUtil.retrieveNumIns(argt); for (int i = 1; i <= iNumOfIns; i++){ tran = OpService.retrieveOriginalTran(i); iPfolio = tran.getFieldInt(TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, ""); preProcess = Table.tableNew(); what = "sim_run_id"; from = "sim_header"; where = "pfolio = " + iPfolio + " AND run_type = " + SIMULATION_RUN_TYPE.SIMULATION_RUN_TYPE.EOD_SIM_TYPE + "AND run_time = '" + sDate + "'"; DBaseTable.loadFromDbWithSQL(preProcess, what, from, where); if (preProcess.getNumRows() > 0){ OpService.serviceFail("You can't process any transactions after EOD has been run." , 1); preProcess.destroy(); } } OConsole.oprint("\nEND of CreditRiskUtil.retrieveNumIns\n"); Util.exitSucceed(); } }

### `retrieveIns`

```java
public static Instrument retrieveIns( Table argt, int narg) throws OException
```

This function returns an instrument pointer given an array index and the argument table passed to a credit, risk, or RTPE (old style) deal script, or a trading type operation service pre-process script. A set of transactions are embedded in the argt passed to the deal script, and this function along with retrieveNumIns () could be used to retrieve the deals. This function has been replaced with retrieveTran (). This function only works in a credit, risk, rtpe (old style) deal script, as well as a trading type pre-process operation service script. The pointer retrieved by this function should not be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - The argt table passed to the deal script with embedded instrument pointers.
- narg - The number indicating which instrument pointer to retrieve.

**Throws**
- OException

**AvsFunction:** Credit_Retrieve_Ins

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_deals; Instrument ins; Table argt = Util.NULL_TABLE; num_deals = CreditRiskUtil.retrieveNumIns(argt); for (int i = 1; i <= num_deals; i++){ ins = CreditRiskUtil.retrieveIns(argt, i); } } }

### `setupArgtForCreditCheck`

```java
public static int setupArgtForCreditCheck( Table argt, int tran_num, int query_id) throws OException
```

Takes an empty argt table and populates it with data pertaining to either the given tran_num or the transactions resulting from the given query_id. The table will be structured as it would be for a credit/risk deal script. This function is useful during deal script development. It allows the script writer to test a deal script without going through an actual Credit/Risk checking process. Used for testing credit/risk deal scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- argt - An empty table that will be returned with the structure and data required by a credit/risk deal script.
- tran_num - The tran_num of the transaction for which argt will be populated. If tran_num=0, the query_id parameter will be used to populate argt instead.
- query_id - The query id generated by running a saved query. Argt will be populated with data pertaining to the transactions returned by the query. If query_id=0, the tran_num parameter will be used to populate argt instead.

**Throws**
- OException

**AvsFunction:** Credit_Setup_Argt_For_Credit_Check

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; Table returnt = Util.NULL_TABLE; // Run a credit check on deal 23003 - call the credit deal script 'CREDIT MTM calc' CreditRiskUtil.setupArgtForCreditCheck(argt , 23003, 0); Util.runScript("CREDIT MTM calc", argt, Util.NULL_TABLE); returnt.viewTable(); } }

### `exportLimits`

```java
public static int exportLimits(java.lang.String filename, Table ie_tbl) throws OException
```

Exports to a text file, exposure limits for the exposure definitions listed in the given table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The full path and filename of the file to export limits to.
- ie_tbl - A table of exposure definition names for which limits are to be exported. The table should have one column of type COL_TYPE_ENUM.COL_STRING that has to be named "name".

**Throws**
- OException

**AvsFunction:** Credit_ExportLimits

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRetVal; Table expdef; expdef = Table.tableNew(); try { DBaseTable.execISql(expdef, "select defn_name name from rsk_exposure_defn where defn_type = 0"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); expdef.destroy(); Util.exitFail(); } intRetVal = CreditRiskUtil.exportLimits("c:\\temp\\TestLimits.txt", expdef); if (intRetVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ expdef.destroy(); Util.exitSucceed(); } else { expdef.destroy(); Util.exitFail(); } } }

### `importLimits`

```java
public static int importLimits(java.lang.String filename, Table ie_tbl) throws OException
```

Imports exposure limits from a text file for the exposure definitions listed in the given table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The full path and filename of the file to import limits from.
- ie_tbl - A pointer to a table of exposure definition names for which limits are to be imported. The table should have one column, exp_def(COL_TYPE_ENUM.COL_STRING). If NULL then all limits provided in the import file will be imported.

**Throws**
- OException

**AvsFunction:** Credit_ImportLimits

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRetVal; Table expdef; expdef = Table.tableNew(); expdef.addCols("S(name)"); expdef.addRow(); //expdef.setString(1, 1, "CREDIT MTM by LE"); intRetVal = CreditRiskUtil.importLimits("c:\\temp\\TestLimits.txt", expdef); if (intRetVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ expdef.viewTable(); expdef.destroy(); Util.exitSucceed(); } else { Util.exitFail(); } } }

### `retrieveExposureLinesCriteria`

```java
public static Table retrieveExposureLinesCriteria(int program_type, int exp_defn_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- program_type -
- exp_defn_id -

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveExposureLinesCriteria

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type; int exp_defn_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id); tbl.viewTable(); } }

### `retrieveExposureLinesCriteria`

```java
public static Table retrieveExposureLinesCriteria(int program_type, int exp_defn_id, int facility_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- program_type -
- exp_defn_id -
- facility_id -

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveExposureLinesCriteria

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type; int exp_defn_id; int facility_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id facility_id = 20903; // Facility Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id, facility_id); tbl.viewTable(); } }

### `retrieveExposureLinesCriteria`

```java
public static Table retrieveExposureLinesCriteria(int program_type, int exp_defn_id, int facility_id, int exp_line_id) throws OException
```

The criteria data will be obtained from memory (if loaded) or from the DB. If loaded from the DB, criteria will stay in memory for quick access. For each Exposure Line Id there are will be as many rows as there are criteria values (i.e. there will be a separate row for each line_id/criteria_type/criteria_value combination in a table returned to the caller). See 'return' section for more return table details. Can be called for the whole Exposure Definition, or Facility only, or Exposure Line only. This function is available in versions 70R2+ MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- program_type - int , 0= Credit, 1 = Risk
- exp_defn_id - int , Exposure Definition Id
- facility_id - int , Facility Id (Optional)
- exp_line_id - int , Exposure Line Id (Optional)

**Throws**
- OException

**AvsFunction:** CREDIT_RetrieveExposureLinesCriteria

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type, exp_defn_id, facility_id, exp_line_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id facility_id = 20903; // Facility Id exp_line_id = 20560; // Exposure Line Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id, facility_id, exp_line_id); tbl.viewTable(); } }

### `getMaturityBuckets`

```java
public static Table getMaturityBuckets() throws OException
```

Retrieves the rsk_maturity_buckets table from the cache engine and returns a copy of it. Any script needing a copy of this table should call this function instead of going to the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** CREDIT_GetMaturityBuckets

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMaturity; OConsole.oprint("\nSTART of CreditRiskUtil.getMaturityBuckets"); tblMaturity = CreditRiskUtil.getMaturityBuckets(); if (Table.isTableValid(tblMaturity) == 1){ tblMaturity.addCols("I(Julian) S(start_date) S(end_date)"); OCalendar.parseSymbolicDates(tblMaturity, "start_datestr", "start_date", "Julian", 0); OCalendar.parseSymbolicDates(tblMaturity, "end_datestr", "end_date", "Julian", 0); tblMaturity.viewTable(); tblMaturity.destroy(); OConsole.oprint("\nEND of CreditRiskUtil.getMaturityBuckets\n"); Util.exitSucceed(); } else { OConsole.oprint("\nEND of CreditRiskUtil.getMaturityBuckets\n"); Util.exitFail(); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info, all_results_table, argt = Util.NULL_TABLE; String what, from, where; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt.getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // Credit_Batch_Init returns the criteria lines being monitored, the credit_lines // summing table to be sent to the Credit Engine, and an empty trade_info table // also to be sent to the Credit Engine. return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in(" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt() + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL.toInt() + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // This information will be displayed on the drill down deal table and it will also be passed to // to the update script(if exposure definition is configured to use an update script). // // NOTE: The deal script will populate the extra trade data columns on the deal script returnt. client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0){ // Check criteria on all trades and calculate exposures. Exposures will // be summed into the credit_lines and the trade_info table. CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); // Save out the Credit/Risk Eod Batch File all_results_table = Table.tableNew(); all_results_table.addCol("exp_defn_id", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("engine_id", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("credit_lines", COL_TYPE_ENUM.COL_TABLE); all_results_table.addCol("trade_info", COL_TYPE_ENUM.COL_TABLE); all_results_table.addCol("report_date", COL_TYPE_ENUM.COL_INT); all_results_table.addCol("client_trade_info", COL_TYPE_ENUM.COL_TABLE); all_results_table.addRow(); all_results_table.setInt("exp_defn_id", 1, monitored_exp_defn_id); all_results_table.setInt("engine_id", 1, engine_id); all_results_table.setTable("credit_lines", 1, credit_lines); all_results_table.setTable("trade_info", 1, trade_info); all_results_table.setInt("report_date", 1, OCalendar.today()); all_results_table.setTable("client_trade_info", 1, client_trade_info); CreditRiskUtil.saveCreditRiskEodTable(all_results_table, monitored_exp_defn_id, program_type); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table eodTable; int type, exposureDef; type = 0; //CREDIT exposureDef = 20001; //eod_result.20001 //Purpose: Retrieve eod result table for exposure definition 20001 OConsole.oprint("\nSTART of CreditRiskUtil.retrieveCreditRiskEodTable"); eodTable = CreditRiskUtil.retrieveCreditRiskEodTable(exposureDef, type); if (eodTable.getNumRows() > 0){ OConsole.oprint("\nSuccessfully retrieved EOD Table"); eodTable.viewTable(); eodTable.destroy(); OConsole.oprint("\nEND of CreditRiskUtil.retrieveCreditRiskEodTable\n"); Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to retrieve EOD Table"); OConsole.oprint("\nEND of CreditRiskUtil.retrieveCreditRiskEodTable\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, resultsTbl, exceptionRow; int num_rows, exception_id; //Trading op service post process resultsTbl = argt .getTable("Credit Results", 1); num_rows = resultsTbl.getNumRows(); for (int row = 1; row <= num_rows; row++){ exception_id = resultsTbl.getInt("exception_id", row); if (exception_id == 0){ continue; } exceptionRow = CreditRiskUtil.getExceptionByID(exception_id); exceptionRow.viewTable(); exceptionRow.destroy(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table resultsTbl, argt = Util.NULL_TABLE;; int num_rows, exception_id; //Credit Check operation service resultsTbl = argt .getTable("results", 1); num_rows = resultsTbl.getNumRows(); for (int row = 1; row <= num_rows; row++){ exception_id = resultsTbl.getInt("exception_id", row); if (exception_id == 0){ continue; } CreditRiskUtil.updateExceptionUserInfo(exception_id, "abc", "def", "ghi"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table criteria_table; String criteria; int exp_defn_id; // Retrieve all Toolset criteria specified in exp def 20001 criteria = "Toolset"; exp_defn_id = 20001; criteria_table = CreditRiskUtil.retrieveCheckingCriteria(criteria, exp_defn_id); criteria_table.viewTable(); criteria_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Purpose: This is pre-process script. Create a Standart OPS Service Script // to Prevent Amendements/Cancellations after the EOD has been run. Transaction tran; Table preProcess, argt = Util.NULL_TABLE; int iPfolio, iNumOfIns; String what, from, where, sDate; OConsole.oprint("\nSTART of CreditRiskUtil.retrieveNumIns\n"); sDate = OCalendar.formatJdForDbAccess(OCalendar.today()); iNumOfIns = CreditRiskUtil.retrieveNumIns(argt); for (int i = 1; i <= iNumOfIns; i++){ tran = OpService.retrieveOriginalTran(i); iPfolio = tran.getFieldInt(TRANF_FIELD.TRANF_INTERNAL_PORTFOLIO.toInt(), 0, ""); preProcess = Table.tableNew(); what = "sim_run_id"; from = "sim_header"; where = "pfolio = " + iPfolio + " AND run_type = " + SIMULATION_RUN_TYPE.SIMULATION_RUN_TYPE.EOD_SIM_TYPE + "AND run_time = '" + sDate + "'"; DBaseTable.loadFromDbWithSQL(preProcess, what, from, where); if (preProcess.getNumRows() > 0){ OpService.serviceFail("You can't process any transactions after EOD has been run." , 1); preProcess.destroy(); } } OConsole.oprint("\nEND of CreditRiskUtil.retrieveNumIns\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_deals; Instrument ins; Table argt = Util.NULL_TABLE; num_deals = CreditRiskUtil.retrieveNumIns(argt); for (int i = 1; i <= num_deals; i++){ ins = CreditRiskUtil.retrieveIns(argt, i); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE; Table returnt = Util.NULL_TABLE; // Run a credit check on deal 23003 - call the credit deal script 'CREDIT MTM calc' CreditRiskUtil.setupArgtForCreditCheck(argt , 23003, 0); Util.runScript("CREDIT MTM calc", argt, Util.NULL_TABLE); returnt.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRetVal; Table expdef; expdef = Table.tableNew(); try { DBaseTable.execISql(expdef, "select defn_name name from rsk_exposure_defn where defn_type = 0"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); expdef.destroy(); Util.exitFail(); } intRetVal = CreditRiskUtil.exportLimits("c:\\temp\\TestLimits.txt", expdef); if (intRetVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ expdef.destroy(); Util.exitSucceed(); } else { expdef.destroy(); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int intRetVal; Table expdef; expdef = Table.tableNew(); expdef.addCols("S(name)"); expdef.addRow(); //expdef.setString(1, 1, "CREDIT MTM by LE"); intRetVal = CreditRiskUtil.importLimits("c:\\temp\\TestLimits.txt", expdef); if (intRetVal == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ expdef.viewTable(); expdef.destroy(); Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type; int exp_defn_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id); tbl.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type; int exp_defn_id; int facility_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id facility_id = 20903; // Facility Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id, facility_id); tbl.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int program_type, exp_defn_id, facility_id, exp_line_id; Table tbl; program_type = 0; // Credit exp_defn_id = 20721; // Exposure Definition Id facility_id = 20903; // Facility Id exp_line_id = 20560; // Exposure Line Id tbl = CreditRiskUtil.retrieveExposureLinesCriteria(program_type, exp_defn_id, facility_id, exp_line_id); tbl.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMaturity; OConsole.oprint("\nSTART of CreditRiskUtil.getMaturityBuckets"); tblMaturity = CreditRiskUtil.getMaturityBuckets(); if (Table.isTableValid(tblMaturity) == 1){ tblMaturity.addCols("I(Julian) S(start_date) S(end_date)"); OCalendar.parseSymbolicDates(tblMaturity, "start_datestr", "start_date", "Julian", 0); OCalendar.parseSymbolicDates(tblMaturity, "end_datestr", "end_date", "Julian", 0); tblMaturity.viewTable(); tblMaturity.destroy(); OConsole.oprint("\nEND of CreditRiskUtil.getMaturityBuckets\n"); Util.exitSucceed(); } else { OConsole.oprint("\nEND of CreditRiskUtil.getMaturityBuckets\n"); Util.exitFail(); } } }
```

## Provenance

Embedded pages: `CreditRiskUtil.html`, `CreditRiskUtil_1.html`
