# CreditRiskBatch

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CreditRiskBatch extends java.lang.Object`

This class contains methods related to batch processing for the credit and risk modules.

## Constructors

### `CreditRiskBatch`

```java
public CreditRiskBatch()
```

No description documented.

## Methods

### `batchInit`

```java
public static Table batchInit(int manager_id, int program_type, int exp_defn_id) throws OException
```

Initializes a credit/risk batch by returning tables having the structures required by other Credit_Batch functions for computing line usages and deal exposures. Notifies the specified credit/risk engine that a batch process has begun for the indicated exposure definition. 1) Used only in credit/risk batch scripts. 2) The engine_id, program_type, and exp_defn_id parameters are typically obtained from argt at the beginning of the batch script. 3) The lines_table and deal_exp_table initialized by this function are typically used as parameters in other Credit_Risk functions that update line usages and deal exposures or that send line usage and deal exposure data to the credit/risk engine. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- manager_id - The id of the credit/risk engine to be notified.
- program_type - A credit or risk indicator where 0=Credit and 1=Risk.
- exp_defn_id - The id of the exposure definition for which the batch process is to be initialized.

**Throws**
- OException

**AvsFunction:** Credit_Batch_Init

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; String what, from, where; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info; Table argt = Util.NULL_TABLE; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt .getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // CreditRiskBatch.batchInit returns the criteria lines being monitored, the credit_lines // * summing table to be sent to the Credit Engine, and an empty trade_info table // * also to be sent to the Credit Engine. // return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in (" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // * This information will be displayed on the drill down deal table and it will also be passed to // * to the update script (if exposure definition is configured to use an update script). // * // * NOTE: The deal script will populate the extra trade data columns on the deal script returnt. // client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // * be summed into the credit_lines and the trade_info table. // CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); } }

### `batchQueryDeals`

```java
public static int batchQueryDeals( Table all_trades, Table exposure_definition, int engine_id, java.lang.String what, java.lang.String from, java.lang.String where) throws OException
```

This function is used in a Credit or Risk batch script only. It queries for deals given the what, from, where sql clauses. In addition it filters the deals based on criteria filter specified in the exposure definition, and the deal types checked filter specified in the credit or risk managers. 1) Used only in credit/risk batch scripts. 2) Typically, the what, from, and where clauses are designed to return a distinct list of tran_nums in the first column of all_trades so the table can then be used as an argument in the batchEvaluateTrans function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- all_trades - new table, to be populated with tran numbers
- exposure_definition - table representation of the exposure defintion
- engine_id - credit/risk engine that start the batch script
- what - sql what clause
- from - sql from clause
- where - sql where clause

**Throws**
- OException

**AvsFunction:** Credit_Batch_Query_Deals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; String what, from, where; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info; Table argt = Util.NULL_TABLE; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt .getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // CreditRiskBatch.batchInit returns the criteria lines being monitored, the credit_lines // * summing table to be sent to the Credit Engine, and an empty trade_info table // * also to be sent to the Credit Engine. // return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in (" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // * This information will be displayed on the drill down deal table and it will also be passed to // * to the update script (if exposure definition is configured to use an update script). // * // * NOTE: The deal script will populate the extra trade data columns on the deal script returnt. // client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // * be summed into the credit_lines and the trade_info table. // CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); } }

### `batchComplete`

```java
public static void batchComplete(int engine_id, Table exposure_definition, Table credit_lines_jvsgiveupownership, Table trade_info_jvsgiveupownership, Table client_trade_info) throws OException
```

This function completes the credit or risk batch process by sending all of the calculated batch result tables to the credit or risk engine. This function is used only in credit/risk batch scripts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- engine_id - credit/risk engine that start the batch script
- exposure_definition - table representation of the exposure definition.
- credit_lines_jvsgiveupownership - table containing credit line id's and usages
- trade_info_jvsgiveupownership - table containing deals and deal exposures
- client_trade_info - user-defined table used to hold additional information on each deal - this info is obtained from any additional data returned from the deal script (additional columns of data on the deal script returnt).

**Throws**
- OException

**AvsFunction:** SCRIPT_Credit_Batch_Complete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; String what, from, where; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info; Table argt = Util.NULL_TABLE; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt .getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // CreditRiskBatch.batchInit returns the criteria lines being monitored, the credit_lines // * summing table to be sent to the Credit Engine, and an empty trade_info table // * also to be sent to the Credit Engine. // return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in (" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // * This information will be displayed on the drill down deal table and it will also be passed to // * to the update script (if exposure definition is configured to use an update script). // * // * NOTE: The deal script will populate the extra trade data columns on the deal script returnt. // client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // * be summed into the credit_lines and the trade_info table. // CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); } }

### `batchEvaluateTrans`

```java
public static int batchEvaluateTrans( Table all_trades, Table exposure_definition, Table credit_lines, Table trade_info, Table client_trade_info) throws OException
```

This function takes a table of all_trades and does the following: 1. Performs credit or risk criteria checking to filter any deals that don't meet the criteria of the exposure definition. 2. The remaining deals are passed to the deal script, to calculate exposure for the deals. 3. Credit line usages are calculated - sum of deal exposures hitting the credit line. Used only in credit/risk batch scripts. Trade info and credit lines tables are populated with credit or risk results. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- all_trades - all trades to check credit/risk
- exposure_definition - table representation of the exposure definition.
- credit_lines - table containing credit line id's and usages
- trade_info - table containing deals and deal exposures
- client_trade_info - user-defined table used to hold additional information on each deal - this info is obtained from any additional data returned from the deal script (additional columns of data on the deal script returnt).

**Throws**
- OException

**AvsFunction:** Credit_Batch_Evaluate_Trans

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; String what, from, where; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info; Table argt = Util.NULL_TABLE; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt .getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // CreditRiskBatch.batchInit returns the criteria lines being monitored, the credit_lines // * summing table to be sent to the Credit Engine, and an empty trade_info table // * also to be sent to the Credit Engine. // return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in (" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // * This information will be displayed on the drill down deal table and it will also be passed to // * to the update script (if exposure definition is configured to use an update script). // * // * NOTE: The deal script will populate the extra trade data columns on the deal script returnt. // client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // * be summed into the credit_lines and the trade_info table. // CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); } }

### `retrieveExcessionTable`

```java
public static Table retrieveExcessionTable(int program_type, int exp_defn_id) throws OException
```

Retrieves credit/risk excession entries pertaining to the specified exposure definition. Excession entries are retrieved from the rsk_excession database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- program_type - A credit/risk indicator where0=Credit and 1=Risk.
- exp_defn_id - The id of the exposure definition for which excession entries are to be retrieved.

**Throws**
- OException

**AvsFunction:** Retrieve_Excession_Table

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table excessionTable; int type, exposureDef; type = 0; //CREDIT exposureDef = 20011; //Exposure Definition 20001 //Purpose: Retrieve usage table for exposure definition 20001 OConsole.oprint("\nSTART of CreditRiskBatch.retrieveExcessionTable"); excessionTable = Table.tableNew(); excessionTable = CreditRiskBatch.retrieveExcessionTable(type, exposureDef); if (excessionTable.getNumRows() > 1){ OConsole.oprint("\nSuccessfully retrieved Excession Table"); excessionTable.viewTable(); excessionTable.destroy(); OConsole.oprint("\nEND of Retrieve_Excession_Table\n"); Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to retrieve Excession Table"); OConsole.oprint("\nEND of CreditRiskBatch.retrieveExcessionTable\n"); Util.exitFail(); } } }

### `saveExcessionTable`

```java
public static int saveExcessionTable(int program_type, Table this_batch_table, Table last_batch_table) throws OException
```

Updates the entries in the database tables rsk_excession and rsk_excession_history with the entries provided in new_excessions_tbl and old_excessions_tbl. Typically this function is used at the end of a program sequence within a credit/risk batch script. The last batch excessions are retrieved using retrieveExcessionTable . The structure of the returned table is copied using cloneTable . The script determines if there are any excessions in the batch and saves them in the cloned table. Then this function is called to update the rsk_excession database table with the new entries. This function should be called from a credit or risk batch script. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- program_type - A credit or risk indicator where 0=Credit and 1=Risk.
- this_batch_table - A table with new excession entries.
- last_batch_table - A table with old excession entries.

**Throws**
- OException

**AvsFunction:** Save_Excession_Table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type, today, xrow, result_type, excession, exp_line_id; double usage, limit; Table result_type_table, return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info, last_batch_excessions, this_batch_excessions, argt = Util.NULL_TABLE; String what, from, where; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt.getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // Credit_Batch_Init returns the criteria lines being monitored, the credit_lines // summing table to be sent to the Credit Engine, and an empty trade_info table // also to be sent to the Credit Engine. return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in(" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt() + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL.toInt() + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // This information will be displayed on the drill down deal table and it will also be passed to // to the update script(if exposure definition is configured to use an update script). // // NOTE: The deal script will populate the extra trade data columns on the deal script returnt. client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // be summed into the credit_lines and the trade_info table. CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); // Update Credit/Risk Excession Log last_batch_excessions = CreditRiskBatch.retrieveExcessionTable(program_type, monitored_exp_defn_id); this_batch_excessions = last_batch_excessions.cloneTable(); today = OCalendar.today(); xrow = 0; // Find out if this Exposure Defintion has a Result Type of Minimum(0) or Maximum(1) result_type_table = Table.tableNew(); what = "defn_result_type"; from = "rsk_exposure_defn"; where = "exp_defn_id = " + monitored_exp_defn_id; DBaseTable.loadFromDbWithSQL(result_type_table, what, from, where); result_type = result_type_table.getInt(1, 1); for (int row = 1; row <= credit_lines.getNumRows(); row++) { usage = credit_lines.getDouble("usage", row); limit = credit_lines.getDouble("limit", row); excession = 0; if (result_type == 0) //Minimum { if (usage < limit) { excession = 1; } } if (result_type == 1) //Maximum { if (usage > limit) { excession = 1; } } if (excession != 0) { exp_line_id = credit_lines.getInt("exp_line_id", row); this_batch_excessions.addRow(); xrow++; this_batch_excessions.setInt("exp_line_id", xrow, exp_line_id); this_batch_excessions.setInt("program_type", xrow, program_type); this_batch_excessions.setDateTimeByParts("start_date", xrow, today, 0); this_batch_excessions.setDouble("usage", xrow, usage); } } CreditRiskBatch.saveExcessionTable(program_type, this_batch_excessions, last_batch_excessions); } }

### `serviceRunCreditRiskBatch`

```java
public static int serviceRunCreditRiskBatch(int engine_id, Table split_table) throws OException
```

This method allows Credit/Risk Batch script to split into multiple jobs (by Deal or Portfolio) on the Grid. Use STD_Credit_Generic_Batch.java standard script for guidance on how to properly use the method. MINIMUM_SYSTEM_VERSION: V82R1 SPECIFIC_CONTEXT: This method can only be used within the context of a Credit/Risk Batch script. The purpose of the method is to split the Batch into multiple jobs (by Deal or Portfolio) for running on the Grid.

**Parameters**
- engine_id - Engine Id of the Engine configured for a given Credit/Risk exposure definition in the Credit/Risk Manager Administration panel.
- split_table - Table created via Services.serviceCreateSplitTable(). Example of how to populate this table can be found in the STD_Credit_Generic_Batch.java standard script.

**Returns:** The method will return OLF_RETURN_SUCCEED on success. Throws exception on failure.

**Throws**
- OException

**AvsFunction:** SERVICE_RunCreditRiskBatch

**Example:** // Code snippet from the STD_Credit_Generic_Batch.java standard script void Evaluate_By_Chunks(int engine_id, Table all_trades, Table exposure_definition, Table credit_lines, Table trade_info, Table client_trade_info, Table argt) throws OException { int loop_counter; int num_rows; int count; int row; int status; int start_row; int end_row; int exp_defn_id; String my_script_name; String job_name; Table all_trades_sub; Table credit_lines_sub; Table trade_info_sub; Table client_trade_info_sub; Table split_table; Table grid_argt; Table trade_info_return; Table credit_lines_return; Table client_trade_info_return; Table split_returnt; Table ref_info; all_trades_sub = all_trades.cloneTable(); credit_lines_sub = credit_lines.copyTable(); trade_info_sub = trade_info.cloneTable(); client_trade_info_sub = Table.tableNew("Client Trade Info"); loop_counter = 1; num_rows = all_trades.getNumRows(); loop_counter = num_rows / CHUNK_SIZE; if(num_rows % CHUNK_SIZE > 0) loop_counter += 1; split_table = Services.serviceCreateSplitTable(); ref_info = Ref.getInfo(); my_script_name = ref_info.getString( "script_name", 1); ref_info.destroy(); exp_defn_id = exposure_definition.getInt( "exp_defn_id", ROW_1); for(count = 1; count <= loop_counter; count++) { start_row = (count - 1) * CHUNK_SIZE + 1; if(count == loop_counter) //last one end_row = num_rows; else end_row = count * CHUNK_SIZE; all_trades.copyRowAddRange( start_row, end_row, all_trades_sub); row = split_table.addRow(); job_name = "Credit-"+exp_defn_id+"#" + count; split_table.setString( "job_name", row, job_name); split_table.setString( "script_name", row, my_script_name); grid_argt = Table.tableNew("grid_argt"); grid_argt.addCols( "A(all_trades), A(exposure_definition), A(credit_lines), A(trade_info), A(client_trade_info)"); grid_argt.addRow(); grid_argt.setTable( "all_trades", ROW_1, all_trades_sub.copyTable()); grid_argt.setTable( "exposure_definition", ROW_1, exposure_definition.copyTable()); grid_argt.setTable( "credit_lines", ROW_1, credit_lines_sub.copyTable()); grid_argt.setTable( "trade_info", ROW_1, trade_info_sub.copyTable()); grid_argt.setTable( "client_trade_info", ROW_1, client_trade_info_sub.copyTable()); split_table.setTable( "argt", row, grid_argt); all_trades_sub.clearRows(); credit_lines_sub.setColValDouble( "usage", 0.0); trade_info_sub.clearRows(); client_trade_info_sub.clearRows(); } all_trades_sub.destroy(); credit_lines_sub.destroy(); trade_info_sub.destroy(); client_trade_info_sub.destroy(); if(split_table.getNumRows() > 0) { status = CreditRiskBatch.serviceRunCreditRiskBatch(engine_id, split_table); if(status == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { for(row = split_table.getNumRows(); row >= 1; row--) { split_returnt = split_table.getTable( "returnt", row); trade_info_return = split_returnt.getTable( "trade_info", ROW_1); trade_info_return.copyRowAddAll( trade_info); credit_lines_return = split_returnt.getTable( "credit_lines", ROW_1); credit_lines.select( credit_lines_return, "SUM, usage", "exp_line_id EQ $exp_line_id"); client_trade_info_return = split_returnt.getTable( "client_trade_info", ROW_1); if(client_trade_info.getNumRows() < 1) client_trade_info.select( client_trade_info_return, "*", "exp_defn_id GT 0"); else client_trade_info_return.getTable( "deal_script_returnt", ROW_1).copyRowAddAll( client_trade_info.getTable( "deal_script_returnt", ROW_1)); if(row == 1) { argt.addCol( "batch_start", COL_TYPE_ENUM.COL_DATE_TIME); argt.addCol( "prev_batch_start", COL_TYPE_ENUM.COL_DATE_TIME); argt.setDateTime( "batch_start", ROW_1, split_returnt.getDateTime( "batch_start", ROW_1)); argt.setDateTime( "prev_batch_start", ROW_1, split_returnt.getDateTime( "prev_batch_start", ROW_1)); } } } else { m_INCStandard.Print(error_log_file, "ERROR", "\nCreditRiskBatch.serviceRunCreditRiskBatch Failed."); throw new OException( "Error: CreditRiskBatch.serviceRunCreditRiskBatch Failed." ); } } split_table.destroy(); return; }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type; String what, from, where; Table return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info; Table argt = Util.NULL_TABLE; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt .getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // CreditRiskBatch.batchInit returns the criteria lines being monitored, the credit_lines // * summing table to be sent to the Credit Engine, and an empty trade_info table // * also to be sent to the Credit Engine. // return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in (" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // * This information will be displayed on the drill down deal table and it will also be passed to // * to the update script (if exposure definition is configured to use an update script). // * // * NOTE: The deal script will populate the extra trade data columns on the deal script returnt. // client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // * be summed into the credit_lines and the trade_info table. // CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table excessionTable; int type, exposureDef; type = 0; //CREDIT exposureDef = 20011; //Exposure Definition 20001 //Purpose: Retrieve usage table for exposure definition 20001 OConsole.oprint("\nSTART of CreditRiskBatch.retrieveExcessionTable"); excessionTable = Table.tableNew(); excessionTable = CreditRiskBatch.retrieveExcessionTable(type, exposureDef); if (excessionTable.getNumRows() > 1){ OConsole.oprint("\nSuccessfully retrieved Excession Table"); excessionTable.viewTable(); excessionTable.destroy(); OConsole.oprint("\nEND of Retrieve_Excession_Table\n"); Util.exitSucceed(); } else { OConsole.oprint("\nUnsuccessful in attempt to retrieve Excession Table"); OConsole.oprint("\nEND of CreditRiskBatch.retrieveExcessionTable\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int monitored_exp_defn_id, engine_id, program_type, today, xrow, result_type, excession, exp_line_id; double usage, limit; Table result_type_table, return_table, exposure_definition, credit_lines, trade_info, all_trades, client_trade_info, last_batch_excessions, this_batch_excessions, argt = Util.NULL_TABLE; String what, from, where; // Credit Engine sends the exposure definition being monitored and the engine_id monitored_exp_defn_id = argt.getInt(1, 1); engine_id = argt.getInt(2, 1); program_type = argt.getInt(3, 1); // Credit_Batch_Init returns the criteria lines being monitored, the credit_lines // summing table to be sent to the Credit Engine, and an empty trade_info table // also to be sent to the Credit Engine. return_table = CreditRiskBatch.batchInit(engine_id, program_type, monitored_exp_defn_id); exposure_definition = return_table.getTable(1, 1); credit_lines = return_table.getTable(2, 1); trade_info = return_table.getTable(3, 1); // Query the DB for all trades to be checked. all_trades = Table.tableNew(); what = " distinct ab_tran.tran_num"; from = " ab_tran"; where = " ab_tran.tran_status in(" + TRAN_STATUS_ENUM.TRAN_STATUS_NEW.toInt() + "," + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt() + ") " + " and ab_tran.asset_type != " + ASSET_TYPE_ENUM.ASSET_TYPE_REPO_COLLATERAL.toInt() + " and ab_tran.trade_flag = " + 1; CreditRiskBatch.batchQueryDeals(all_trades, exposure_definition, engine_id, what, from, where); // Optional client_trade_info table contains client specific fields that will be kept with each deal. // This information will be displayed on the drill down deal table and it will also be passed to // to the update script(if exposure definition is configured to use an update script). // // NOTE: The deal script will populate the extra trade data columns on the deal script returnt. client_trade_info = Table.tableNew("Client Trade Info"); if (all_trades.getNumRows() > 0) { // Check criteria on all trades and calculate exposures. Exposures will // be summed into the credit_lines and the trade_info table. CreditRiskBatch.batchEvaluateTrans(all_trades, exposure_definition, credit_lines, trade_info, client_trade_info); } CreditRiskBatch.batchComplete(engine_id, exposure_definition, credit_lines, trade_info, client_trade_info); // Update Credit/Risk Excession Log last_batch_excessions = CreditRiskBatch.retrieveExcessionTable(program_type, monitored_exp_defn_id); this_batch_excessions = last_batch_excessions.cloneTable(); today = OCalendar.today(); xrow = 0; // Find out if this Exposure Defintion has a Result Type of Minimum(0) or Maximum(1) result_type_table = Table.tableNew(); what = "defn_result_type"; from = "rsk_exposure_defn"; where = "exp_defn_id = " + monitored_exp_defn_id; DBaseTable.loadFromDbWithSQL(result_type_table, what, from, where); result_type = result_type_table.getInt(1, 1); for (int row = 1; row <= credit_lines.getNumRows(); row++) { usage = credit_lines.getDouble("usage", row); limit = credit_lines.getDouble("limit", row); excession = 0; if (result_type == 0) //Minimum { if (usage < limit) { excession = 1; } } if (result_type == 1) //Maximum { if (usage > limit) { excession = 1; } } if (excession != 0) { exp_line_id = credit_lines.getInt("exp_line_id", row); this_batch_excessions.addRow(); xrow++; this_batch_excessions.setInt("exp_line_id", xrow, exp_line_id); this_batch_excessions.setInt("program_type", xrow, program_type); this_batch_excessions.setDateTimeByParts("start_date", xrow, today, 0); this_batch_excessions.setDouble("usage", xrow, usage); } } CreditRiskBatch.saveExcessionTable(program_type, this_batch_excessions, last_batch_excessions); } }
```

```java
// Code snippet from the STD_Credit_Generic_Batch.java standard script void Evaluate_By_Chunks(int engine_id, Table all_trades, Table exposure_definition, Table credit_lines, Table trade_info, Table client_trade_info, Table argt) throws OException { int loop_counter; int num_rows; int count; int row; int status; int start_row; int end_row; int exp_defn_id; String my_script_name; String job_name; Table all_trades_sub; Table credit_lines_sub; Table trade_info_sub; Table client_trade_info_sub; Table split_table; Table grid_argt; Table trade_info_return; Table credit_lines_return; Table client_trade_info_return; Table split_returnt; Table ref_info; all_trades_sub = all_trades.cloneTable(); credit_lines_sub = credit_lines.copyTable(); trade_info_sub = trade_info.cloneTable(); client_trade_info_sub = Table.tableNew("Client Trade Info"); loop_counter = 1; num_rows = all_trades.getNumRows(); loop_counter = num_rows / CHUNK_SIZE; if(num_rows % CHUNK_SIZE > 0) loop_counter += 1; split_table = Services.serviceCreateSplitTable(); ref_info = Ref.getInfo(); my_script_name = ref_info.getString( "script_name", 1); ref_info.destroy(); exp_defn_id = exposure_definition.getInt( "exp_defn_id", ROW_1); for(count = 1; count <= loop_counter; count++) { start_row = (count - 1) * CHUNK_SIZE + 1; if(count == loop_counter) //last one end_row = num_rows; else end_row = count * CHUNK_SIZE; all_trades.copyRowAddRange( start_row, end_row, all_trades_sub); row = split_table.addRow(); job_name = "Credit-"+exp_defn_id+"#" + count; split_table.setString( "job_name", row, job_name); split_table.setString( "script_name", row, my_script_name); grid_argt = Table.tableNew("grid_argt"); grid_argt.addCols( "A(all_trades), A(exposure_definition), A(credit_lines), A(trade_info), A(client_trade_info)"); grid_argt.addRow(); grid_argt.setTable( "all_trades", ROW_1, all_trades_sub.copyTable()); grid_argt.setTable( "exposure_definition", ROW_1, exposure_definition.copyTable()); grid_argt.setTable( "credit_lines", ROW_1, credit_lines_sub.copyTable()); grid_argt.setTable( "trade_info", ROW_1, trade_info_sub.copyTable()); grid_argt.setTable( "client_trade_info", ROW_1, client_trade_info_sub.copyTable()); split_table.setTable( "argt", row, grid_argt); all_trades_sub.clearRows(); credit_lines_sub.setColValDouble( "usage", 0.0); trade_info_sub.clearRows(); client_trade_info_sub.clearRows(); } all_trades_sub.destroy(); credit_lines_sub.destroy(); trade_info_sub.destroy(); client_trade_info_sub.destroy(); if(split_table.getNumRows() > 0) { status = CreditRiskBatch.serviceRunCreditRiskBatch(engine_id, split_table); if(status == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { for(row = split_table.getNumRows(); row >= 1; row--) { split_returnt = split_table.getTable( "returnt", row); trade_info_return = split_returnt.getTable( "trade_info", ROW_1); trade_info_return.copyRowAddAll( trade_info); credit_lines_return = split_returnt.getTable( "credit_lines", ROW_1); credit_lines.select( credit_lines_return, "SUM, usage", "exp_line_id EQ $exp_line_id"); client_trade_info_return = split_returnt.getTable( "client_trade_info", ROW_1); if(client_trade_info.getNumRows() < 1) client_trade_info.select( client_trade_info_return, "*", "exp_defn_id GT 0"); else client_trade_info_return.getTable( "deal_script_returnt", ROW_1).copyRowAddAll( client_trade_info.getTable( "deal_script_returnt", ROW_1)); if(row == 1) { argt.addCol( "batch_start", COL_TYPE_ENUM.COL_DATE_TIME); argt.addCol( "prev_batch_start", COL_TYPE_ENUM.COL_DATE_TIME); argt.setDateTime( "batch_start", ROW_1, split_returnt.getDateTime( "batch_start", ROW_1)); argt.setDateTime( "prev_batch_start", ROW_1, split_returnt.getDateTime( "prev_batch_start", ROW_1)); } } } else { m_INCStandard.Print(error_log_file, "ERROR", "\nCreditRiskBatch.serviceRunCreditRiskBatch Failed."); throw new OException( "Error: CreditRiskBatch.serviceRunCreditRiskBatch Failed." ); } } split_table.destroy(); return; }
```

## Provenance

Embedded pages: `CreditRiskBatch.html`, `CreditRiskBatch_1.html`
