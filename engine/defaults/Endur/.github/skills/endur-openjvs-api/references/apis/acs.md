# Acs

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Acs extends java.lang.Object`

This class provides functionality for dealing with OpenLink accounting module

## Constructors

### `Acs`

```java
public Acs()
```

No description documented.

## Methods

### `getSimForDate`

```java
public static com.olf.openjvs.Table getSimForDate(int pfolio, int sim_date, int sim_type, int sim_scenario) throws com.olf.openjvs.OException
```

Gets the EOD simulation results that have been saved for the given portfolio and date. In normal scripts, only Table_LoadSRun works, so don't use getSimForDate in Normal scripts. In Accounting Scripts (the special kind that create the Accounting Results), you can use both functions. However, you should use getSimForDate in Accounting Scripts because getSimForDate checks a cache in memory for the Sim Results first (only in Accounting Scripts) first and gets the Sim Results from the Cache if they are present, while Table_LoadSRun always loads the sim results from the Database (which is slower). Note that if getSimForDate can not find the sim results in the cache, it loads them from the Database. Table_LoadSRun can be used to load Intra Day type sims, but getSimForDate can only load EOD type sims. MINIMUM_SYSTEM_VERSION: V10R1 SPECIFIC_CONTEXT: Must run in accounting script.

**Parameters**
- pfolio - The id of the portfolio for which simulation results will be retrieved.
- sim_date - The Julian date of the desired simulation results.
- sim_type - The type of the desired simulation results. Valid values are: SIMULATION_RUN_TYPE.GEN_SIM_TYPE, // general SIMULATION_RUN_TYPE.EOD_SIM_TYPE, // end of day SIMULATION_RUN_TYPE.BOD_SIM_TYPE, // beginning of day SIMULATION_RUN_TYPE.ARE_SIM_TYPE, // after reset/exercise SIMULATION_RUN_TYPE.NT_SIM_TYPE, // new transaction SIMULATION_RUN_TYPE.AMD_SIM_TYPE, // amendments SIMULATION_RUN_TYPE.BNCHMRK_SIM_TYPE, // benchmark deals SIMULATION_RUN_TYPE.INTRA_DAY_SIM_TYPE, // intraday SIMULATION_RUN_TYPE.P_EOD_SIM_TYPE, // preliminary eod results SIMULATION_RUN_TYPE.ACCOUNTING_MANAGER_SIM_TYPE, // For Accounting Manager Accounting Rules SIMULATION_RUN_TYPE.CORRECTIVE_ACCOUNTING_SIM_TYPE, // For Accounting Manager Corrective Accounting
- sim_scenario - The scenario of the desired simulation results.

**Returns:** Table on success. Null pointer on failure.

**Throws**
- com.olf.openjvs.OException - OException - if no SIM Results are found.

**AvsFunction:** AcsScriptGetSimForDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int today, yest, pfolio, pfolio_row = 0; Table pfolios, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Define pfolios on the pfolio column pfolios = Table.tableNew(); pfolios.addCol("pfolio", COL_TYPE_ENUM.COL_INT); // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acs.getSimForDate sim_results_tod = Acs.getSimForDate(pfolio, today, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), 0); sim_results_yest = Acs.getSimForDate(pfolio, yest, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), 0); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } catch (OException e) { OConsole.oprint("Acs.getSimForDate Failed:\n" + e.getMessage() + "\n"); } } }

### `getSystemBaseCurrencyId`

```java
public static int getSystemBaseCurrencyId() throws com.olf.openjvs.OException
```

This function will retrieve the environment variable "AB_FX_CURRENCY" which is the default base currency and convert it to the currency id. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Always return the currency id.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetSystemBaseCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currency_id = Acs.getSystemBaseCurrencyId(); String currency = Ref.getName(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, currency_id); OConsole.oprint("System currency id: " + currency_id + ", Name: " + currency + "\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getSystemBaseCurrencyId Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `getSystemBaseCurrencyName`

```java
public static java.lang.String getSystemBaseCurrencyName() throws com.olf.openjvs.OException
```

This function will retrieve the environment variable "AB_FX_CURRENCY" which is the default base currency. If the currency is invalid, the default of "USD" will be returned. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** always returns freeable string.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetSystemBaseCurrencyN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { String currency = Acs.getSystemBaseCurrencyName(); OConsole.oprint("System currency: " + currency + "\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getSystemBaseCurrencyName Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `getFxRateSetIdByName`

```java
public static int getFxRateSetIdByName(java.lang.String fxrate_set_name) throws com.olf.openjvs.OException
```

This function returns the internal identifier of the named FX Rate Set. This function would be used as part of any FX Rate Set related OpenJVS scripting. There are three default FX Rate Sets initially defined and these are 'CLOSING', 'UNIVERSAL' and 'ACCOUNTING' although normally only the 'CLOSING' FX Rate Set is active. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- fxrate_set_name - string , A string containing the name of the FX Rate Set that you are trying to recover the internal identifier.

**Returns:** Returns FX Rate Set ID on success. Returns 0 if Rate Set Name = "None". Returns -1 if Rate Set Name = "Abort". Returns -2 if specified FX Rate Set does not exist.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetFxRateSetIdByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fxrate_set_id = Acs.getFxRateSetIdByName ("CLOSING"); OConsole.oprint ("INFO: The 'CLOSING' FX Rate Set Id is [" + fxrate_set_id + "]\n"); } }

### `getFxRateSetNameById`

```java
public static java.lang.String getFxRateSetNameById(int fxrate_set_id) throws com.olf.openjvs.OException
```

This function returns the name of the FX Rate Set specified by it's internal id. This function would be used as part of any FX Rate Set related OpenJVS scripting. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- fxrate_set_id - FX Rate Set internal id

**Returns:** Returns an empty string on failure. Returns string containing name on success.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetFxRateSetNameById

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fxrate_set_id = Acs.getFxRateSetIdByName ("CLOSING"); String fxrate_set_name = Acs.getFxRateSetNameById (fxrate_set_id); OConsole.oprint ("Test: The 'CLOSING' FX Rate Set Name in the DB is [" + fxrate_set_name + "]\n"); } }

### `newFxRatePairTable`

```java
public static com.olf.openjvs.Table newFxRatePairTable() throws com.olf.openjvs.OException
```

This function creates a table ready for population of FX Rates. It is the responsibility of the OpenJVS script to destroy. Table contains following columns: quote_date - This can be either a string or an integer [Julian Date] fxrate_set_name - This string column contains the name of the FX Rate Set. base_ccy - This string column contains the base currency [ISO] code. quote_ccy - This string column contains the quoted currency [ISO] code. fx_rate - This double column holds the value containing the actual FX Rate. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** always returns a table,

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptNewFxRatePairTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Populate the CORPORATE FX Rate for 06-Feb-2008 Table tbl; tbl = Acs.newFxRatePairTable (); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (GBP), (USD), 1.98311"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (JPY), 106.485"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (EUR), 0.68375"); Acs.importFxRatePairTable (tbl); tbl.viewTable(); tbl.destroy(); } }

### `importFxRatePairTable`

```java
public static int importFxRatePairTable(com.olf.openjvs.Table dat_tbl) throws com.olf.openjvs.OException
```

This function will import the contents of the data table provided and attempt to populate the FX Rate Set currency pair information. The Mandatory table columns are: quote_date - This can be either a string or an integer [Julian Date] fxrate_set_name - This string column contains the name of the FX Rate Set. base_ccy - This string column contains the base currency [ISO] code. quote_ccy - This string column contains the quoted currency [ISO] code. fx_rate - This double column holds the value containing the actual FX Rate. On a successfull return an additional column will be added to the table and this contains the 'Load Status' for each individual line of data. Note: Multiple FX Rate Sets can be uploaded from the same table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8791 is required.

**Parameters**
- dat_tbl - The table containing the FX Rate pair definitions.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException - when Security Privilege 8791 is not enabled, or missing required columns in table, or all data rows contain conversion errors.

**AvsFunction:** AcsScriptImportFxRatePairTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Populate the CORPORATE FX Rate for 06-Feb-2008 Table tbl; tbl = Acs.newFxRatePairTable (); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (GBP), (USD), 1.98311"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (JPY), 106.485"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (EUR), 0.68375"); Acs.importFxRatePairTable (tbl); tbl.viewTable(); tbl.destroy(); } catch (OException e) { OConsole.oprint("Acs.importFxRatePairTable Failed:\n" + e.getMessage() + "\n"); } } }

### `exportFxRatePairTable`

```java
public static com.olf.openjvs.Table exportFxRatePairTable(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

This function will create a table containing the contents of the FX Rate currency pairs. The table columns are: quote_date - integer containing Julian Date. fxrate_set_name - This string column contains the name of the FX Rate Set. base_ccy - This string column contains the base currency [ISO] code. quote_ccy - This string column contains the quoted currency [ISO] code. fx_rate - This double column holds the value containing the actual FX Rate. Note: A quote_date value of zero will mean all quote_date values will be exported. Note: An fxrate_set_id of zero means all FX Rate Sets will be exported. It is the responsibility of the OpenJVS Script to destroy the table. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- quote_date - The Julian Date for FX Rates to be exported or zero for all.
- fxrate_set_id - The FX Rate Set Id to be exported or zero for all.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, database error.

**AvsFunction:** AcsScriptExportFxRatePairTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Export the CORPORATE FX Rate for the Processing Date. Table tbl; int quote_date, fxrate_set_id; quote_date = Util.processingDate(); fxrate_set_id = Acs.getFxRateSetIdByName("CORPORATE"); tbl = Acs.exportFxRatePairTable(quote_date, fxrate_set_id); tbl.viewTable(); tbl.destroy(); } }

### `exportHistoricFxRateTable`

```java
public static com.olf.openjvs.Table exportHistoricFxRateTable(int quote_date, int fxrate_set_id, int bmo) throws com.olf.openjvs.OException
```

This function will load any pre-existing historic FX rates from previous releases into a table. Note: ONLY the CLOSING, UNIVERSAL and ACCOUNTING rates can be loaded this way. The table columns are: quote_date - integer containing Julian Date. fxrate_set_name - This string column contains the name of the FX Rate Set. base_ccy - This string column contains the base currency [ISO] code. quote_ccy - This string column contains the quoted currency [ISO] code. fx_rate - This double column holds the value containing the actual FX Rate. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- quote_date - Julian Date or zero for all records.
- fxrate_set_id - FX Rate Set Id or zero for all.
- bmo - specifiy which fx rate to return: Bid, Mid, or Offer. Valid values are: BMO_ENUMERATION.BMO_BID, BMO_ENUMERATION.BMO_MID, BMO_ENUMERATION.BMO_OFFER

**Returns:** Table on success. Null pointer on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptExportHistoricFxRateTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Load All Historic Prices for CLOSING FX Rate Set Table tbl; int quote_date = 0, fxrate_set_id = 1, bmo = 0, ret_val; tbl = Acs.exportHistoricFxRateTable(quote_date, fxrate_set_id, bmo); if (tbl.getNumRows() > 0){ ret_val = Acs.importFxRatePairTable(tbl); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Errors occurred on loading [CLOSING] FX Rate Set\n"); } tbl.viewTable(); } else { OConsole.oprint("WARN: No historic [CLOSING] FX rates found.\n"); } tbl.destroy(); Util.exitSucceed(); } }

### `lockFxRates`

```java
public static int lockFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

This function locks the FX Rates for a specific day and FX Rate Set. The FX Rates will remain locked until they are specifically Unlocked. If fxrate_set_id is 0, this will lock all the FX Rates for the specified quote_date. If the quote_date is 0, all currently held entries will be locked for a specific fxrate_set_id. If both are 0, it will attempt to lock all FX Rate entries currently held. ASSOCIATED_GUI_PROCESS: FX Rate Editor window, click on Lock icon. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privileges 8791 and 8792 are required.

**Parameters**
- quote_date - Julian Date for the quoted FX Rates to be locked.
- fxrate_set_id - The FX Rate Set Identifier of the FX Rates to be locked.

**Throws**
- com.olf.openjvs.OException - OException - thrown if Rate Set id is invalid, or if Security Privileges 8791 and 8792 are not enabled,

**AvsFunction:** AcsScriptLockFxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Lock the current CLOSING FX Rate Set int quote_date = Util.processingDate(); int fxrate_set_id = 1; int ret_val; String quote_str = OCalendar.formatJd (quote_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH); ret_val = Acs.lockFxRates (quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Unable to lock the CLOSING FX Rate Set for [" + quote_date + "]\n"); Util.exitFail(); } OConsole.oprint("INFO: Locked the CLOSING FX Rate Set for [" + quote_date + "]\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockFxRates Failed:\n" + e.getMessage() + "\n"); } } }

### `unlockFxRates`

```java
public static int unlockFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

This function unlocks the FX Rates for a specific day and FX Rate Set. The FX Rates will remainun locked until they are locked. If fxrate_set_id is 0, this will unlock all the FX Rates for the specified quote_date. If the quote_date is 0, all currently held entries will be unlocked for a specific fxrate_set_id. If both are 0, it will attempt to unlock all FX Rate entries currently held. See lockFxRates for more information. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privileges 8791 is required.

**Parameters**
- quote_date - Julian Date for FX Rates you wish to unlock.
- fxrate_set_id - The FX Rate Set Identifier to be unlocked.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException - thrown if Rate Set id is invalid, or if Security Privilege 8791 is not enabled,

**AvsFunction:** AcsScriptUnlockFxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Unlock the current CLOSING FX Rate Set int quote_date = Util.processingDate(); int fxrate_set_id = 1; int ret_val; String quote_str = OCalendar.formatJd(quote_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH); ret_val = Acs.unlockFxRates(quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Unable to unlock CLOSING FX Rate Set for [" + quote_str + "]\n"); Util.exitFail(); } OConsole.oprint("INFO: Unlocked CLOSING FX Rate Set for [" + quote_str + "]\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockFxRates Failed:\n" + e.getMessage() + "\n"); } } }

### `displayFxRateMatrixTable`

```java
public static com.olf.openjvs.Table displayFxRateMatrixTable(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

This function will generate a full matrix of all the currency and cross-currency FX Rates for the specified Date and FX Rate Set. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- quote_date - The Julian Date for the upload or zero for processing date.
- fxrate_set_id - The FX Rate Set Id you wish to display.

**Returns:** Always returns table.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptDisplayFxRateMatrixTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int quote_date, fxrate_set_id; String fxrate_set_name; Table tbl; quote_date = Util.processingDate(); fxrate_set_id = 1; fxrate_set_name = Acs.getFxRateSetNameById(fxrate_set_id); tbl = Acs.displayFxRateMatrixTable(quote_date, fxrate_set_id); if (Table.isTableValid(tbl) != 0){ tbl.viewTable(); tbl.destroy(); OConsole.oprint("INFO: Display FX [" + fxrate_set_name + "] Rates Matrix\n"); Util.exitSucceed(); } else { OConsole.oprint("WARN: failed to display FX Rates Matrix.\n"); Util.exitFail(); } } }

### `uploadFxRates`

```java
public static int uploadFxRates(int quote_date, int fxrate_set_id) throws com.olf.openjvs.OException
```

This function will attempt to 'populate' or 'bring forward' any authorized FX Rate Set values. Each of the authorized FX Rate Sets should have an upload performed daily and this would normally be called either from workflow or from a task. Note: Setting the 'quote_date' to zero will mean that the Processing Date will be used. Note: Setting the 'fxrate_set_id' to zero will mean all authorized FX Rate Sets will be attempted. If an FX Rate Set has a script associated with its configuration settings then that script will be executed to populate the FX Rate Pair tables. The executed script will be passed the following arguments: int quote_date int fxrate_set_id string fxrate_set_name int fxrate_set_base_ccy Table data_table On a successfull return from the script the contents of the data_table will be loaded. There are also a number of 'Bring Forward' options associated with the FX Rate Sets which further allow us to control the data. Security: Security Privilege 8525 is required. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8794 required.

**Parameters**
- quote_date - The Julian Date for the upload or zero for processing date.
- fxrate_set_id - The FX Rate Set Id or zero for all authorized FX Rate Sets.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException - thrown if Security Privilege 8794 is not enabled, or if the specified Rate Set is not authorized, or if the specified Rate Set's Load Script fails, or if no Rate Sets are configured.

**AvsFunction:** AcsScriptUploadFxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Upload any Authorized FX Rate Sets for Processing Date int ret_val; int quote_date = 0; int fxrate_set_id = 0; ret_val = Acs.uploadFxRates(quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail (); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.uploadFxRates Failed:\n" + e.getMessage() + "\n"); } } }

### `calculateFxRates`

```java
public static int calculateFxRates(int quote_date, int fxrate_set_id, com.olf.openjvs.Table src_tbl, int from_ccy_col_num, int from_amt_col_num, int to_ccy_col_num, int to_amt_col_num, int overwrite_yn) throws com.olf.openjvs.OException
```

This function uses a specified FX Rate Set and quote_date to calculate currency conversions. The calculation take as input the "From" Currency, "From" Amount, and "To" Currency columns. It populates the "To" Amount column with the converted amounts. If overwrite_yn is set to TRUE, existing values in the "To" Amount column will be overwritten. If it is set to false, pre-existing non-zero values will be preserved. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- quote_date - Julian Date for FX Rate conversion.
- fxrate_set_id - FX Rate Set Id for conversion.
- src_tbl - Source Data table.
- from_ccy_col_num - "From" Currency column number in data table.
- from_amt_col_num - "From" Amount column number in data table.
- to_ccy_col_num - "To" Currency column number in data table.
- to_amt_col_num - "To" Amount column number in data table.
- overwrite_yn - If true, function will overwrite pre-existing non-zero values in "To" Amount column. If False, pre-existing non-zero values will be preserved.

**Returns:** always returns 1.

**Throws**
- com.olf.openjvs.OException - OException, if any input parameters are invalid.

**AvsFunction:** AcsScriptCalculateFxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; Table src_tbl; int quote_date = Util.processingDate (); int fxrate_set_id = 1; int usd_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int eur_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int gbp_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"); int jpy_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "JPY"); int from_ccy_col; int from_amt_col; int to_ccy_col; int to_amt_col; String row_str; OConsole.oprint ("INFO: Convert Source Data Amounts using a reporting [CLOSING] FX Rate Set.\n"); // Create a Dummy Source Table src_tbl = Table.tableNew ("SOURCE Data Table"); src_tbl.addCols( "I(currency) S(name) F(amount) I(general_integer) F(general_double)"); // Add some Dummy Amounts to the Table row_str = "" + usd_ccy_id + ",(US Dollars), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + eur_ccy_id + ",(European EUROs), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + gbp_ccy_id + ",(British Pounds), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + jpy_ccy_id + ",(Japanese Yen), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); // Identify the columns from_ccy_col = src_tbl.getColNum( "currency"); from_amt_col = src_tbl.getColNum( "amount"); to_ccy_col = src_tbl.getColNum( "general_integer"); to_amt_col = src_tbl.getColNum( "general_double"); // SET the conversion currency to British Pounds src_tbl.setColValInt( to_ccy_col, gbp_ccy_id); // Convert the Amounts ret_val = Acs.calculateFxRates ( quote_date, fxrate_set_id, src_tbl, from_ccy_col, from_amt_col, to_ccy_col, to_amt_col, 1); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("ERROR: Conversion failed for some reason.\n"); Util.exitFail (); } // Format the Table as Appropriate src_tbl.setColFormatAsRef( "currency", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); src_tbl.setColFormatAsRef( "general_integer", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); src_tbl.setColFormatAsNotnl( "amount", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); src_tbl.setColFormatAsNotnl( "general_double", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); // Display the Source Table src_tbl.viewTable(); src_tbl.destroy(); Util.exitSucceed (); } }

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation, int PartialProcessQueryId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation, int PartialProcessQueryId, int AccountingDebugLevel) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation, int PartialProcessQueryId, int AccountingDebugLevel, com.olf.openjvs.Table pProcessGroups) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation, int PartialProcessQueryId, int AccountingDebugLevel, com.olf.openjvs.Table pProcessGroups, com.olf.openjvs.Table pRules) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runAccountProcessing`

```java
public static int runAccountProcessing(int ProcessMode, int acs_region_id, int acs_processing_date, int UpdateRegionPostingDate, int RunBalancing, int RunLocation, int PartialProcessQueryId, int AccountingDebugLevel, com.olf.openjvs.Table pProcessGroups, com.olf.openjvs.Table pRules, int PartialProcessQueryType) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `resetAccountingToDate`

```java
public static int resetAccountingToDate(int acs_region_id, int processing_date) throws com.olf.openjvs.OException
```

This function resets the posting tables back to a specific processing date. After completion the tables will appear exactly as they did before processing was run for that (or a later) date. ASSOCIATED_GUI_PROCESS: Accounting Desktop, Account Processing Tab. Select menu item 'Processing'->'Reset To Date'. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security privilege 8610 is required. Security privilege 8617 is required if processing date is different from system processing date.

**Parameters**
- acs_region_id - Accounting Region
- processing_date - Date to reset processing to

**Returns:** success - OLF_RETURN_SUCCEED = 1 failure - negative number indicating DB error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptResetAccountingToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.resetAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.resetAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `lockAccountingToDate`

```java
public static int lockAccountingToDate(int acs_region_id, int processing_date) throws com.olf.openjvs.OException
```

Lock all posting dates prior to the processing_date for the region. ASSOCIATED_GUI_PROCESS: Accountikng Desktop, Account Processing Tab, click on Lock icon. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security privilege 8621 is required. User must also have permission on the Accounting Region.

**Parameters**
- acs_region_id - Accounting Region.
- processing_date - Date to Lock Postings.

**Returns:** success - OLF_RETURN_SUCCEED = 1 failure - negative number indicating DB error.

**Throws**
- com.olf.openjvs.OException - OExeception - if security privelege 8621 not enabled, or if user not authorized for region, or if process_date does not exist in posting table.

**AvsFunction:** AcsScriptLockAccountingToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.lockAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `unlockAccountingToDate`

```java
public static int unlockAccountingToDate(int acs_region_id, int processing_date) throws com.olf.openjvs.OException
```

Unlock all posting dates after the processing_date for the region. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security privilege 8622 is required.User must also have permission on the Accounting Region. SPECIFIC_CONTEXT: None,

**Parameters**
- acs_region_id - Accounting Region.
- processing_date - Date to Unlock Postings.

**Returns:** success - OLF_RETURN_SUCCEED = 1 failure - negative number indicating DB error.

**Throws**
- com.olf.openjvs.OException - OExeception - if security privelege 8622 not enabled, or if user not authorized for region, or if process_date does not exist in posting table.

**AvsFunction:** AcsScriptUnlockAccountingToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.unlockAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `getProcessingDate`

```java
public static int getProcessingDate(int acs_region_id) throws com.olf.openjvs.OException
```

Retrieve the correct processing date for the specified region. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- acs_region_id - Accounting Region.

**Returns:** Returns date on success, 0 on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetProcessingDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Acs.getProcessingDate(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt()); int retval = Acs.runAccountProcessing( ACS_PROCESS_MODE.ACS_PROCESS_MODE_NORMAL.toInt(), ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate, 1, 1, 0, 0, 0, null, null); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Acs.runAccountProcessing Failed:\n"); throw new OException("returned retval: " + retval); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.runAccountProcessing Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setProcessingDate`

```java
public static int setProcessingDate(int acs_region_id, int processing_date) throws com.olf.openjvs.OException
```

Set the processing date for the specified region. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- acs_region_id - Accounting Region.
- processing_date - Processing Date.

**Returns:** success - OLF_RETURN_SUCCEED = 1 failure - negative number indicating DB error.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptSetProcessingDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Acs.getDefaultProcessingDate(); Acs.setProcessingDate(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setProcessingDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `getDefaultProcessingDate`

```java
public static int getDefaultProcessingDate() throws com.olf.openjvs.OException
```

Gets the default processing date for the default region. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** Returns the default processing date. No failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetDefaultProcessingDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Acs.getDefaultProcessingDate(); Acs.setProcessingDate(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setProcessingDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `runBalanceProcessing`

```java
public static int runBalanceProcessing(int acs_region_id, int acs_balance_date) throws com.olf.openjvs.OException
```

This function runs balance processing for a specific date. All data data forward of the previous balance date is cleared and then processing is done. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8615 required. Also requires permission on Region.

**Parameters**
- acs_region_id - Accounting Region.
- acs_balance_date - Date to run balancing for

**Returns:** OLF_RETURN_SUCCEED on success. Negative error code on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptRunBalanceProcessing

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.runBalanceProcessing( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned retcode = " + retval); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.runBalanceProcessing Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `lockBalancesToDate`

```java
public static int lockBalancesToDate(int acs_region_id, int balance_date) throws com.olf.openjvs.OException
```

Lock all balance dates prior to the balance_date for the region. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: 8623 required. Also requires permission on specified region.

**Parameters**
- acs_region_id - Accounting Region.
- balance_date - Date to Lock balances

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptLockBalancesToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.lockBalancesToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockBalancesToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `unlockBalancesToDate`

```java
public static int unlockBalancesToDate(int acs_region_id, int balance_date) throws com.olf.openjvs.OException
```

This function unlocks all balance dates after the specified date for the region. ASSOCIATED_GUI_PROCESS: Accounting Desktop, Journal Balances tab, click on Lock icon. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8624 required.User must also have permission on the Accounting Region.

**Parameters**
- acs_region_id - Accounting Region.
- balance_date - Date to Unlock Postings

**Returns:** OLF_RETURN_SUCCEED on success; negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OExeception - if security privelege 8624 not enabled, or if user not authorized for region, or if process_date does not exist in posting table.

**AvsFunction:** AcsScriptUnlockBalancesToDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.unlockBalancesToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockBalancesToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `newManualEntryTable`

```java
public static com.olf.openjvs.Table newManualEntryTable() throws com.olf.openjvs.OException
```

Create a new Manual Entry table for use as input to the importManualEntryTable() function. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** always returns a Table Pointer.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptNewManualEntryTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `importManualEntryTable`

```java
public static int importManualEntryTable(int acs_region_id, com.olf.openjvs.Table pTable) throws com.olf.openjvs.OException
```

Import Manual Entries into the database from a Table Structure. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8746 required. Also requires permission on specified region

**Parameters**
- acs_region_id - Accounting Region
- pTable - Table containing Manual Entry Data. Table must be created by newManualEntryTable().

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptImportManualEntryTable

**Example:** package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setManualEntryStatus`

```java
public static int setManualEntryStatus(long acs_manual_entry_id, int acs_entry_status_id) throws com.olf.openjvs.OException
```

Update the Status of an Existing Manual Entry. Entry status ID can be one of following: ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_BLOCKED MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: If parameter acs_entry_status_id is set to ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED, then 8743 is required.

**Parameters**
- acs_manual_entry_id - Manual Entry Id.
- acs_entry_status_id - Entry Status ID.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if status is set to invalid value, or if status is set to AUTHORIZED and user doesnt have security privilege 8743 set,

**AvsFunction:** AcsScriptSetManualEntryStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setManualEntryStatus(20016, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setManualEntryStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `newExternalEntryTable`

```java
public static com.olf.openjvs.Table newExternalEntryTable() throws com.olf.openjvs.OException
```

Create a new External Entry table for use as input to the importExternalEntryTable() function. MINIMUM_SYSTEM_VERSION: V10R1

**Returns:** always returns a Table Pointer.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptNewExternalEntryTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newExternalEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_ext_ref_id", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setDateTimeByParts("trading_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("settlement_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("maturity_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("tran_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("para_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "SWAP")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importExternalEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setExternalEntryStatus`

```java
public static int setExternalEntryStatus(long acs_external_entry_id, int acs_entry_status_id) throws com.olf.openjvs.OException
```

Update the Status of an Existing External Entry to ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: 8772 required.

**Parameters**
- acs_external_entry_id - External Entry ID.
- acs_entry_status_id - Entry Status Id. Only permissable value is ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if status is set to any value other than ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED or user doesnt have security privilege 8772 set,

**AvsFunction:** AcsScriptSetExternalEntryStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setExternalEntryStatus(20001, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setExternalEntryStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setExternalEntryTranStatus`

```java
public static int setExternalEntryTranStatus(long acs_external_entry_id, int tran_status) throws com.olf.openjvs.OException
```

Update the Transaction Status of a single existing External Entry. MINIMUM_SYSTEM_VERSION: V12R2 SECURITY: 8771, 8772 or 8773 may be required.

**Parameters**
- acs_external_entry_id - Single specified External Entry ID
- tran_status - Permissable Transaction Status values are: TRAN_STATUS_ENUM.TRAN_STATUS_NEW TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED TRAN_STATUS_ENUM.TRAN_STATUS_MATURED TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED TRAN_STATUS_ENUM.TRAN_STATUS_DELETED

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if the Transaction Status provided is not one of the supported values or user doesnt have required security privilege set.

**AvsFunction:** AcsScriptSetExternalEntryTranStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; // Allowable Transaction Status Values // ----------------------------------- // TRAN_STATUS_NEW // TRAN_STATUS_VALIDATED // TRAN_STATUS_MATURED // TRAN_STATUS_CANCELLED // TRAN_STATUS_DELETED if((retval = Acs.setExternalEntryTranStatus(20001, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setExternalEntryTranStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setExternalEntryTranStatusByQid`

```java
public static int setExternalEntryTranStatusByQid(int query_id, int tran_status) throws com.olf.openjvs.OException
```

Update the Transaction Status on a set of Existing External Entries identified by the Query ID provide. MINIMUM_SYSTEM_VERSION: V12R2 SECURITY: 8771, 8772 or 8773 may be required.

**Parameters**
- query_id - External Entry based Query ID, must be associated with the query_result64_acs table
- tran_status - Permissable Transaction Status values are: TRAN_STATUS_ENUM.TRAN_STATUS_NEW TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED TRAN_STATUS_ENUM.TRAN_STATUS_MATURED TRAN_STATUS_ENUM.TRAN_STATUS_CANCELLED TRAN_STATUS_ENUM.TRAN_STATUS_DELETED

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if the Query Id is invalid or associated with the incorrect query result table, the Transaction Status provided is not one of the supported values or user doesnt have required security privilege set.

**AvsFunction:** AcsScriptSetExternalEntryTranStatusByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dt = OCalendar.parseString("03-Jan-2013"); Table ext = Acs.newExternalEntryTable(); int ccy = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int qid = 0; int NumRows = 0; int Idx = 0; // CREATE LOAD THE EXTERNAL DATA ext.addNumRows(3); // ADD THREE SAMPLE ROWS ext.setInt( "acs_ext_ref_id", 1, 20001); ext.setDouble("acs_posting_amount", 1, 100.0); ext.setString("user_general_string", 1, "TEST1"); ext.setInt( "acs_ext_ref_id", 2, 20002); ext.setDouble("acs_posting_amount", 2, 200.0); ext.setString("user_general_string", 2, "TEST2"); ext.setInt( "acs_ext_ref_id", 3, 20003); ext.setDouble("acs_posting_amount", 3, 300.0); ext.setString("user_general_string", 3, "TEST3"); // Populate the Currency and Trading Date on all rows ext.setColValInt("acs_posting_currency", ccy); ext.setColValDateTimeByParts("trading_date", dt, 0); NumRows = ext.getNumRows(); if(NumRows > 0) { // IMPORT THE DATA TO REGION 1 (GLOBAL) Acs.importExternalEntryTable(1, ext); for(Idx=NumRows; Idx > 0; Idx--) { if(ext.getInt64("acs_external_entry_id", Idx) == 0) { // Remove any Rows that failed to load ext.delRow(Idx); } } // CREATE THE QUERY RESULT DATA NumRows = ext.getNumRows(); if(NumRows > 0) { qid = Query.tableQueryInsert(ext, "acs_external_entry_id", "query_result64_acs"); if(qid > 0) { // Bulk Set TRANSACTION STATUS to VALIDATED Acs.setExternalEntryTranStatusByQid(qid, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } } } // CLEANUP ext.destroy(); if(qid > 0) Query.clear(qid); } }

### `importExternalEntryTable`

```java
public static int importExternalEntryTable(int acs_region_id, com.olf.openjvs.Table pTable) throws com.olf.openjvs.OException
```

Import External Entries into the database from a Table Structure. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8775 required. Also requires permission on specified region

**Parameters**
- acs_region_id - Accounting Region
- pTable - Table containing External Entry Data.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptImportExternalEntryTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newExternalEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_ext_ref_id", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setDateTimeByParts("trading_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("settlement_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("maturity_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("tran_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("para_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "SWAP")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importExternalEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `purgeExternalEntries`

```java
public static int purgeExternalEntries(int acs_region_id, int retain_date) throws com.olf.openjvs.OException
```

Provide the ability to purge External Entries which are in a Deleted, Matured, Cancelled or Amended status. The retain_date will be tested against the trading_date on the External Entry. MINIMUM_SYSTEM_VERSION: V12R2 SECURITY: 8655 is required.

**Parameters**
- acs_region_id - Specify the specific Region to be purged
- retain_date - Specify the Julian Date before which records will be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException thrown if function is provided with an invalid region or retain_date or user doesnt have required security privilege set.

**AvsFunction:** AcsScriptPurgeExternalEntries

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; int RegionId = Ref.getValue(SHM_USR_TABLES_ENUM.ACS_REGION_TABLE, "Global"); int PurgeDate = Acs.getProcessingDate(RegionId); if((retval = Acs.purgeExternalEntries(RegionId, PurgeDate)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.purgeExternalEntries Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `getArgRowId`

```java
public static int getArgRowId(com.olf.openjvs.Table pTable, java.lang.String ArgName) throws com.olf.openjvs.OException
```

This function finds the first row in the Argument Table that contains the Argument Name. MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- pTable - Argument Table
- ArgName - Argument Name

**Returns:** Row number on success. 0 if row not found.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetArgRowId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table pArgTable = argt.getTable("arguments", 1); int Row; String Data; Row = Acs.getArgRowId(pArgTable, "ArgName1"); if(Row > 0) { Data = pArgTable.getString("arg_data", Row); OConsole.oprint("Arg Data string is: " + Data + "\n"); } else OConsole.oprint("Arg not found\n"); Util.exitSucceed(); } }

### `updateJournalAccount`

```java
public static int updateJournalAccount(long acs_entry_id, int dr_cr, int acs_account_id, java.lang.String acs_account_number) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updateUserDataIntegerField`

```java
public static int updateUserDataIntegerField(int acs_entry_source_id, long acs_entry_id, java.lang.String fld_name, int value) throws com.olf.openjvs.OException
```

This function will update a user data table field of type integer, for a specified table and entry id. If acs_entry_source_id =1, function will update acs_journal_userdata table. If acs_entry_source_id =2, function will update acs_manual_userdata table. If acs_entry_source_id =3, function will update acs_corrective_userdata table. If acs_entry_source_id =4, function will update acs_externall_userdata table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- acs_entry_id - Entry Id to update.
- fld_name - Field Name to update
- value - Integer Value

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the entry id is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptUpdateUserDataIntegerField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataIntegerField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_integer", 11001)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataIntegerField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `updateUserDataStringField`

```java
public static int updateUserDataStringField(int acs_entry_source_id, long acs_entry_id, java.lang.String fld_name, java.lang.String value) throws com.olf.openjvs.OException
```

This function will update a user data table field of type string, for a specified table and entry id. If acs_entry_source_id =1, function will update acs_journal_userdata table. If acs_entry_source_id =2, function will update acs_manual_userdata table. If acs_entry_source_id =3, function will update acs_corrective_userdata table. If acs_entry_source_id =4, function will update acs_externall_userdata table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8891. SPECIFIC_CONTEXT: None,

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- acs_entry_id - Entry Id to update.
- fld_name - Field Name to update
- value - String Value

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the entry id is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptUpdateUserDataStringField

**Example:** try { int retval; if((retval = Acs.updateUserDataStringField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_string", "Test")) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataStringField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); }

### `updateUserDataDoubleField`

```java
public static int updateUserDataDoubleField(int acs_entry_source_id, long acs_entry_id, java.lang.String fld_name, double value) throws com.olf.openjvs.OException
```

This function will update a user data table field of type double, for a specified table and entry id. If acs_entry_source_id =1, function will update acs_journal_userdata table. If acs_entry_source_id =2, function will update acs_manual_userdata table. If acs_entry_source_id =3, function will update acs_corrective_userdata table. If acs_entry_source_id =4, function will update acs_externall_userdata table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- acs_entry_id - Entry Id to update.
- fld_name - Field Name to update
- value - Double Value

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the entry id is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptUpdateUserDataDoubleField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataDoubleField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_double", 300012.23)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataDoubleField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `updateUserDataDateField`

```java
public static int updateUserDataDateField(int acs_entry_source_id, long acs_entry_id, java.lang.String fld_name, int value) throws com.olf.openjvs.OException
```

This function will update a user data table field of type Date, for a specified table and entry id. If acs_entry_source_id =1, function will update acs_journal_userdata table. If acs_entry_source_id =2, function will update acs_manual_userdata table. If acs_entry_source_id =3, function will update acs_corrective_userdata table. If acs_entry_source_id =4, function will update acs_externall_userdata table. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- acs_entry_id - Entry Id to update.
- fld_name - Field Name to update
- value - Julian Date

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the entry id is <= 0 or date value is < 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptUpdateUserDataDateField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataDateField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_date", OCalendar.mdyToDate(5,9,2004))) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataDateField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `setForcedReversal`

```java
public static int setForcedReversal(long acs_entry_id) throws com.olf.openjvs.OException
```

Update Entry to use Forced Reversal Posting Method. MINIMUM_SYSTEM_VERSION: V10R1 SECURITY: Security Privilege 8892.

**Parameters**
- acs_entry_id - Entry Id

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if entry id is <= 0, or if Security Privilege 8892 not enabled.

**AvsFunction:** AcsScriptSetForcedReversal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setForcedReversal(20001)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setForcedReversal Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `bulkUpdateUserDataIntegerField`

```java
public static int bulkUpdateUserDataIntegerField( ACS_ENTRY_SOURCE acs_entry_source_id, int query_id, java.lang.String fld_name, int value) throws com.olf.openjvs.OException
```

This function will bulk update the specified user data table, setting the specified field to the integer value provide using the Query ID also provided. MINIMUM_SYSTEM_VERSION: V11R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- query_id - The Query ID containing the list of entries that will be updated. The Query Result table query_result64_acs must be used for the update.
- fld_name - Field Name in the specified User Data table to update
- value - Integer Value to be updated

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the Query ID is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptBulkUpdateUserDataIntegerField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; int IntegerValue = 123; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataIntegerField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_integer", IntegerValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataIntegerField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `bulkUpdateUserDataStringField`

```java
public static int bulkUpdateUserDataStringField( ACS_ENTRY_SOURCE acs_entry_source_id, int query_id, java.lang.String fld_name, java.lang.String value) throws com.olf.openjvs.OException
```

This function will bulk update the specified user data table, setting the specified field to the string value provide using the Query ID also provided. MINIMUM_SYSTEM_VERSION: V11R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- query_id - The Query ID containing the list of entries that will be updated. The Query Result table query_result64_acs must be used for the update.
- fld_name - Field Name in the specified User Data table to update
- value - String Value to be updated

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the Query ID is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptBulkUpdateUserDataStringField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; String StringValue = "Hello World"; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataStringField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_string", StringValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataStringField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `bulkUpdateUserDataDoubleField`

```java
public static int bulkUpdateUserDataDoubleField( ACS_ENTRY_SOURCE acs_entry_source_id, int query_id, java.lang.String fld_name, double value) throws com.olf.openjvs.OException
```

This function will bulk update the specified user data table, setting the specified field to the Double value provide using the Query ID also provided. MINIMUM_SYSTEM_VERSION: V11R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- query_id - The Query ID containing the list of entries that will be updated. The Query Result table query_result64_acs must be used for the update.
- fld_name - Field Name in the specified User Data table to update
- value - Double Value to be updated

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the Query ID is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptBulkUpdateUserDataDoubleField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; double DoubleValue = 123.456789; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataDoubleField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_double", DoubleValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataDoubleField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `bulkUpdateUserDataDateField`

```java
public static int bulkUpdateUserDataDateField( ACS_ENTRY_SOURCE acs_entry_source_id, int query_id, java.lang.String fld_name, int value) throws com.olf.openjvs.OException
```

This function will bulk update the specified user data table, setting the specified field to the Julian Date (Integer) value provide using the Query ID also provided. MINIMUM_SYSTEM_VERSION: V11R1 SECURITY: Security Privilege 8891.

**Parameters**
- acs_entry_source_id - Specify which user data table to update. Valid choices are: ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL = 1, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_MANUAL = 2, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_CORRECTIVE = 3, ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_EXTERNAL = 4
- query_id - The Query ID containing the list of entries that will be updated. The Query Result table query_result64_acs must be used for the update.
- fld_name - Field Name in the specified User Data table to update
- value - Julian Date Value (integer) to be updated

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if an invalid Entry Source is provided, the Query ID is <= 0, or if Security Privilege 8891 not enabled.

**AvsFunction:** AcsScriptBulkUpdateUserDataDateField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; int DateValue = Util.getBusinessDate(); int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataDateField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_date", DateValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataDateField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `runIntraDayProcessing`

```java
public static int runIntraDayProcessing(int RegionId, int RunBalancing, int RunLocation, int AccountingDebugLevel) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayDealReference`

```java
public static int addIntraDayDealReference(int RegionId, int DealNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayDocumentReference`

```java
public static int addIntraDayDocumentReference(int RegionId, int DocumentNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayEventReference`

```java
public static int addIntraDayEventReference(int RegionId, int EventTrackingNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayEventReference`

```java
public static int addIntraDayEventReference(int RegionId, long EventTrackingNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayExternalDealReference`

```java
public static int addIntraDayExternalDealReference(int RegionId, int ExternalDealNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addIntraDayExternalDocumentReference`

```java
public static int addIntraDayExternalDocumentReference(int RegionId, int ExternalDocumentNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayDealReference`

```java
public static int deleteIntraDayDealReference(int RegionId, int DealNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayDocumentReference`

```java
public static int deleteIntraDayDocumentReference(int RegionId, int DocumentNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayEventReference`

```java
public static int deleteIntraDayEventReference(int RegionId, int EventTrackingNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayEventReference`

```java
public static int deleteIntraDayEventReference(int RegionId, long EventTrackingNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayExternalDealReference`

```java
public static int deleteIntraDayExternalDealReference(int RegionId, int ExternalDealNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayExternalDocumentReference`

```java
public static int deleteIntraDayExternalDocumentReference(int RegionId, int ExternalDocumentNumber) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteIntraDayAllReferences`

```java
public static int deleteIntraDayAllReferences(int RegionId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getIntraDayReferences`

```java
public static com.olf.openjvs.Table getIntraDayReferences(int RegionId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getIntraDayProcessedReferences`

```java
public static com.olf.openjvs.Table getIntraDayProcessedReferences(int RegionId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `purgeIntraDayReferences`

```java
public static int purgeIntraDayReferences(int RegionId, int RetainDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getBusinessDate`

```java
public static int getBusinessDate(int RegionId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setBusinessDate`

```java
public static int setBusinessDate(int RegionId, int BusinessDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `newBalanceDatesTable`

```java
public static com.olf.openjvs.Table newBalanceDatesTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `purgeBalanceDatesTable`

```java
public static int purgeBalanceDatesTable(int RegionId, com.olf.openjvs.Table BalanceDates) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setJournalRefInactiveFlag`

```java
public static int setJournalRefInactiveFlag(long JournalRefId, int StatusFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setJournalRefInactiveFlagByQid`

```java
public static int setJournalRefInactiveFlagByQid(int QueryId, int StatusFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `displayConfiguration`

```java
public static int displayConfiguration(int ObjectClassId, int ObjectId, int SummaryFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `calculateStraightLineAmortization`

```java
public static double calculateStraightLineAmortization(int ProcessingDate, int StartDate, int EndDate, int Currency, double FullAmount, boolean ThruFlag, boolean MonthEndLogicFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `calculateStraightLineAmortizationTable`

```java
public static int calculateStraightLineAmortizationTable(int ProcessingDate, com.olf.openjvs.Table pTable, int StartDateCol, int EndDateCol, int Currency, int FullAmountCol, int AmortizedAmountCol, boolean ThruFlag, boolean MonthEndLogicFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `calculateYieldAmortization`

```java
public static double calculateYieldAmortization(int ProcessingDate, int YieldBasis, int StartDate, int EndDate, int Currency, double FullAmount, boolean ThruFlag, boolean MonthEndLogicFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `calculateYieldAmortizationTable`

```java
public static int calculateYieldAmortizationTable(int ProcessingDate, int YieldBasis, com.olf.openjvs.Table pTable, int StartDateCol, int EndDateCol, int CurrencyCol, int FullAmountCol, int AmortizedAmountCol, boolean ThruFlag, boolean MonthEndLogicFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getLicenseTable`

```java
public static com.olf.openjvs.Table getLicenseTable() throws com.olf.openjvs.OException
```

Generate a table containing the License Features for Reporting. MINIMUM_SYSTEM_VERSION: V14.1

**Returns:** always returns a Table Pointer.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** AcsScriptGetLicenseTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table licenseTable = Acs.getLicenseTable(); licenseTable.viewTable(); licenseTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getLicenseTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }

### `saveFirstRate`

```java
public static int saveFirstRate(int DealNumber, int AcsRuleId, int AcsPostingCurrency, int AcsAccountCurrency, double FxRate, int PostingDate) throws com.olf.openjvs.OException
```

This method will facilitate the storage of FX Rates that will be applied for Accounting Desktop Rule Definitions that are configured with the Use First Rate option. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- DealNumber - The Deal Tracking Number against which our First Rate will be stored
- AcsRuleId - The Rule Id against which our First Rate will be stored, must be set to zero for shared First Rates
- AcsPostingCurrency - The Currency Id of the original value for which our Journal Entry and First Rate will be recorded
- AcsAccountCurrency - The Currency Id of the Account for which our Journal Entry and First Rate will be recorded
- FxRate - The FX Rate used and stored as the First Rate
- PostingDate - The julian date that indicates when the FX Rate was first stored. Can be zero if not known

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if basic validation on parameters fails

**AvsFunction:** AcsScriptSaveFirstRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple Test Case // ---------------- // Setup a dummy Use First Rate record for deal number 10000 between USD & GBP for 0.77 // the record would be applied to those Rules with the Use First Rate (Shared) option and // we have not supplied a Posting Date so this would not be removed by re-running Account Processing // or using the Reset to Date option. int DealNumber = 10000; int AcsRuleId = 0; int AcsPostingCurrency = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int AcsAccountCurrency = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"); double FxRate = 0.77; int AcsPostingDate = 0; try { Acs.saveFirstRate(DealNumber, AcsRuleId, AcsPostingCurrency, AcsAccountCurrency, FxRate, PostingDate); } catch (OException e) { OConsole.oprint("Acs.saveFirstRate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }

### `deleteFirstRate`

```java
public static int deleteFirstRate(int DealNumber) throws com.olf.openjvs.OException
```

This method will allow for the removal of FX Rate records stored for application by the Use First Rate option. If the DealNumber does not exist the function will succeed but obviously nothing will be removed. MINIMUM_SYSTEM_VERSION: V18.0

**Parameters**
- DealNumber - The Deal Tracking Number used to remove entries from the Use First Rate data set.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown if basic validation on parameters fails

**AvsFunction:** AcsScriptDeleteFirstRate

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DealNumber = 10000; // Testing - dummy Deal Tracking Number try { // We would normally remove FX Rates as part of the Purge processing Acs.deleteFirstRate(DealNumber); } catch (OException e) { OConsole.oprint("Acs.deleteFirstRate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int today, yest, pfolio, pfolio_row = 0; Table pfolios, sim_results_tod, sim_results_yest, tran_results_tod, gen_results_tod, tran_results_yest, gen_results_yest; // Define pfolios on the pfolio column pfolios = Table.tableNew(); pfolios.addCol("pfolio", COL_TYPE_ENUM.COL_INT); // Get Saved Simulation Result for Today and Yesterday today = OCalendar.today(); yest = today - 1; pfolio = pfolios.getInt("pfolio", pfolio_row); // Acs.getSimForDate sim_results_tod = Acs.getSimForDate(pfolio, today, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), 0); sim_results_yest = Acs.getSimForDate(pfolio, yest, SIMULATION_RUN_TYPE.GEN_SIM_TYPE.toInt(), 0); tran_results_tod = SimResult.getTranResults(sim_results_tod); gen_results_tod = SimResult.getGenResults(sim_results_tod); tran_results_yest = SimResult.getTranResults(sim_results_yest); gen_results_yest = SimResult.getGenResults(sim_results_yest); } catch (OException e) { OConsole.oprint("Acs.getSimForDate Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int currency_id = Acs.getSystemBaseCurrencyId(); String currency = Ref.getName(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, currency_id); OConsole.oprint("System currency id: " + currency_id + ", Name: " + currency + "\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getSystemBaseCurrencyId Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { String currency = Acs.getSystemBaseCurrencyName(); OConsole.oprint("System currency: " + currency + "\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getSystemBaseCurrencyName Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fxrate_set_id = Acs.getFxRateSetIdByName ("CLOSING"); OConsole.oprint ("INFO: The 'CLOSING' FX Rate Set Id is [" + fxrate_set_id + "]\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fxrate_set_id = Acs.getFxRateSetIdByName ("CLOSING"); String fxrate_set_name = Acs.getFxRateSetNameById (fxrate_set_id); OConsole.oprint ("Test: The 'CLOSING' FX Rate Set Name in the DB is [" + fxrate_set_name + "]\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Populate the CORPORATE FX Rate for 06-Feb-2008 Table tbl; tbl = Acs.newFxRatePairTable (); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (GBP), (USD), 1.98311"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (JPY), 106.485"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (EUR), 0.68375"); Acs.importFxRatePairTable (tbl); tbl.viewTable(); tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Populate the CORPORATE FX Rate for 06-Feb-2008 Table tbl; tbl = Acs.newFxRatePairTable (); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (GBP), (USD), 1.98311"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (JPY), 106.485"); tbl.addRowsWithValues("(06-Feb-2008), (CORPORATE), (USD), (EUR), 0.68375"); Acs.importFxRatePairTable (tbl); tbl.viewTable(); tbl.destroy(); } catch (OException e) { OConsole.oprint("Acs.importFxRatePairTable Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Export the CORPORATE FX Rate for the Processing Date. Table tbl; int quote_date, fxrate_set_id; quote_date = Util.processingDate(); fxrate_set_id = Acs.getFxRateSetIdByName("CORPORATE"); tbl = Acs.exportFxRatePairTable(quote_date, fxrate_set_id); tbl.viewTable(); tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.OLF_RETURN_CODE; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Load All Historic Prices for CLOSING FX Rate Set Table tbl; int quote_date = 0, fxrate_set_id = 1, bmo = 0, ret_val; tbl = Acs.exportHistoricFxRateTable(quote_date, fxrate_set_id, bmo); if (tbl.getNumRows() > 0){ ret_val = Acs.importFxRatePairTable(tbl); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Errors occurred on loading [CLOSING] FX Rate Set\n"); } tbl.viewTable(); } else { OConsole.oprint("WARN: No historic [CLOSING] FX rates found.\n"); } tbl.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Lock the current CLOSING FX Rate Set int quote_date = Util.processingDate(); int fxrate_set_id = 1; int ret_val; String quote_str = OCalendar.formatJd (quote_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH); ret_val = Acs.lockFxRates (quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Unable to lock the CLOSING FX Rate Set for [" + quote_date + "]\n"); Util.exitFail(); } OConsole.oprint("INFO: Locked the CLOSING FX Rate Set for [" + quote_date + "]\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockFxRates Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Unlock the current CLOSING FX Rate Set int quote_date = Util.processingDate(); int fxrate_set_id = 1; int ret_val; String quote_str = OCalendar.formatJd(quote_date, DATE_FORMAT.DATE_FORMAT_DMLY_NOSLASH); ret_val = Acs.unlockFxRates(quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("WARN: Unable to unlock CLOSING FX Rate Set for [" + quote_str + "]\n"); Util.exitFail(); } OConsole.oprint("INFO: Unlocked CLOSING FX Rate Set for [" + quote_str + "]\n"); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockFxRates Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int quote_date, fxrate_set_id; String fxrate_set_name; Table tbl; quote_date = Util.processingDate(); fxrate_set_id = 1; fxrate_set_name = Acs.getFxRateSetNameById(fxrate_set_id); tbl = Acs.displayFxRateMatrixTable(quote_date, fxrate_set_id); if (Table.isTableValid(tbl) != 0){ tbl.viewTable(); tbl.destroy(); OConsole.oprint("INFO: Display FX [" + fxrate_set_name + "] Rates Matrix\n"); Util.exitSucceed(); } else { OConsole.oprint("WARN: failed to display FX Rates Matrix.\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { //Upload any Authorized FX Rate Sets for Processing Date int ret_val; int quote_date = 0; int fxrate_set_id = 0; ret_val = Acs.uploadFxRates(quote_date, fxrate_set_id); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail (); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.uploadFxRates Failed:\n" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; Table src_tbl; int quote_date = Util.processingDate (); int fxrate_set_id = 1; int usd_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int eur_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "EUR"); int gbp_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"); int jpy_ccy_id = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "JPY"); int from_ccy_col; int from_amt_col; int to_ccy_col; int to_amt_col; String row_str; OConsole.oprint ("INFO: Convert Source Data Amounts using a reporting [CLOSING] FX Rate Set.\n"); // Create a Dummy Source Table src_tbl = Table.tableNew ("SOURCE Data Table"); src_tbl.addCols( "I(currency) S(name) F(amount) I(general_integer) F(general_double)"); // Add some Dummy Amounts to the Table row_str = "" + usd_ccy_id + ",(US Dollars), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + eur_ccy_id + ",(European EUROs), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + gbp_ccy_id + ",(British Pounds), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); row_str = "" + jpy_ccy_id + ",(Japanese Yen), 100.0, 0, 0.0"; src_tbl.addRowsWithValues( row_str); // Identify the columns from_ccy_col = src_tbl.getColNum( "currency"); from_amt_col = src_tbl.getColNum( "amount"); to_ccy_col = src_tbl.getColNum( "general_integer"); to_amt_col = src_tbl.getColNum( "general_double"); // SET the conversion currency to British Pounds src_tbl.setColValInt( to_ccy_col, gbp_ccy_id); // Convert the Amounts ret_val = Acs.calculateFxRates ( quote_date, fxrate_set_id, src_tbl, from_ccy_col, from_amt_col, to_ccy_col, to_amt_col, 1); if (ret_val != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("ERROR: Conversion failed for some reason.\n"); Util.exitFail (); } // Format the Table as Appropriate src_tbl.setColFormatAsRef( "currency", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); src_tbl.setColFormatAsRef( "general_integer", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); src_tbl.setColFormatAsNotnl( "amount", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); src_tbl.setColFormatAsNotnl( "general_double", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); // Display the Source Table src_tbl.viewTable(); src_tbl.destroy(); Util.exitSucceed (); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.resetAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.resetAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.lockAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.unlockAccountingToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockAccountingToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Acs.getProcessingDate(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt()); int retval = Acs.runAccountProcessing( ACS_PROCESS_MODE.ACS_PROCESS_MODE_NORMAL.toInt(), ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate, 1, 1, 0, 0, 0, null, null); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Acs.runAccountProcessing Failed:\n"); throw new OException("returned retval: " + retval); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.runAccountProcessing Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Acs.getDefaultProcessingDate(); Acs.setProcessingDate(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setProcessingDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.runBalanceProcessing( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned retcode = " + retval); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.runBalanceProcessing Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.lockBalancesToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.lockBalancesToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int processingDate = Util.processingDate(); int retval = Acs.unlockBalancesToDate( ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), processingDate); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ throw new OException("returned failure code"); } Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.unlockBalancesToDate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
package com.customer.test1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newManualEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_entry_status_id", row, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_PENDING.toInt()); importTable.setInt("acs_manual_entry_type_id", row, ACS_MANUAL_ENTRY_TYPE.ACS_MANUAL_ENTRY_TYPE_STANDARD.toInt()); importTable.setDateTimeByParts("acs_posting_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("acs_actual_reversal_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("para_seq_num", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setInt("acs_dr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "11000")); importTable.setDouble("acs_dr_amount", row, 111000.00); importTable.setInt("acs_cr_account_id", row, Ref.getValue(SHM_USR_TABLES_ENUM.ACS_ACCOUNT_NUMBER_TABLE, "12000")); importTable.setDouble("acs_cr_amount", row, -111000.00); importTable.setInt("tran_num", row, 0); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "Base")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importManualEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setManualEntryStatus(20016, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setManualEntryStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newExternalEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_ext_ref_id", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setDateTimeByParts("trading_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("settlement_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("maturity_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("tran_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("para_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "SWAP")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importExternalEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setExternalEntryStatus(20001, ACS_ENTRY_STATUS.ACS_ENTRY_STATUS_AUTHORIZED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setExternalEntryStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; // Allowable Transaction Status Values // ----------------------------------- // TRAN_STATUS_NEW // TRAN_STATUS_VALIDATED // TRAN_STATUS_MATURED // TRAN_STATUS_CANCELLED // TRAN_STATUS_DELETED if((retval = Acs.setExternalEntryTranStatus(20001, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt())) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setExternalEntryTranStatus Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int dt = OCalendar.parseString("03-Jan-2013"); Table ext = Acs.newExternalEntryTable(); int ccy = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int qid = 0; int NumRows = 0; int Idx = 0; // CREATE LOAD THE EXTERNAL DATA ext.addNumRows(3); // ADD THREE SAMPLE ROWS ext.setInt( "acs_ext_ref_id", 1, 20001); ext.setDouble("acs_posting_amount", 1, 100.0); ext.setString("user_general_string", 1, "TEST1"); ext.setInt( "acs_ext_ref_id", 2, 20002); ext.setDouble("acs_posting_amount", 2, 200.0); ext.setString("user_general_string", 2, "TEST2"); ext.setInt( "acs_ext_ref_id", 3, 20003); ext.setDouble("acs_posting_amount", 3, 300.0); ext.setString("user_general_string", 3, "TEST3"); // Populate the Currency and Trading Date on all rows ext.setColValInt("acs_posting_currency", ccy); ext.setColValDateTimeByParts("trading_date", dt, 0); NumRows = ext.getNumRows(); if(NumRows > 0) { // IMPORT THE DATA TO REGION 1 (GLOBAL) Acs.importExternalEntryTable(1, ext); for(Idx=NumRows; Idx > 0; Idx--) { if(ext.getInt64("acs_external_entry_id", Idx) == 0) { // Remove any Rows that failed to load ext.delRow(Idx); } } // CREATE THE QUERY RESULT DATA NumRows = ext.getNumRows(); if(NumRows > 0) { qid = Query.tableQueryInsert(ext, "acs_external_entry_id", "query_result64_acs"); if(qid > 0) { // Bulk Set TRANSACTION STATUS to VALIDATED Acs.setExternalEntryTranStatusByQid(qid, TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()); } } } // CLEANUP ext.destroy(); if(qid > 0) Query.clear(qid); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table importTable = Acs.newExternalEntryTable(); int row, retval; row = importTable.addRow(); importTable.setInt("acs_ext_ref_id", row, 0); importTable.setInt("acs_posting_currency", row, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD")); importTable.setDouble("acs_posting_amount", row, 123000.00); importTable.setDateTimeByParts("trading_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("settlement_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setDateTimeByParts("maturity_date", row, OCalendar.mdyToDate(5, 9, 2004), 0); importTable.setInt("deal_tracking_num", row, 0); importTable.setInt("tran_num", row, 0); importTable.setInt("ins_seq_num", row, 0); importTable.setInt("para_seq_num", row, 0); importTable.setInt("event_source", row, EVENT_SOURCE.EVENT_SOURCE_DEFAULT.toInt()); importTable.setInt("internal_portfolio", row, Ref.getValue(SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE, "SWAP")); importTable.setInt("internal_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "BANKING")); importTable.setInt("internal_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "OLF-LE")); importTable.setInt("external_bunit", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO-BU")); importTable.setInt("external_lentity", row, Ref.getValue(SHM_USR_TABLES_ENUM.PARTY_TABLE, "MOBIL-CORPCO")); importTable.setInt("toolset", row, TOOLSET_ENUM.SWAP_TOOLSET.toInt()); importTable.setInt("ins_type", row, INS_TYPE_ENUM.interest_rate_swap.toInt()); importTable.setInt("ins_num", row, 0); importTable.setString("acs_system_name", row, "Sys1"); importTable.setString("acs_system_reference", row, "Sys1Ref"); if((retval = Acs.importExternalEntryTable(ACS_CONSTANTS.ACS_DEFAULT_REGION.toInt(), importTable)) < 1) throw new OException("retcode: " + retval); importTable.viewTable(); importTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.importExternalEntryTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; int RegionId = Ref.getValue(SHM_USR_TABLES_ENUM.ACS_REGION_TABLE, "Global"); int PurgeDate = Acs.getProcessingDate(RegionId); if((retval = Acs.purgeExternalEntries(RegionId, PurgeDate)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.purgeExternalEntries Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table pArgTable = argt.getTable("arguments", 1); int Row; String Data; Row = Acs.getArgRowId(pArgTable, "ArgName1"); if(Row > 0) { Data = pArgTable.getString("arg_data", Row); OConsole.oprint("Arg Data string is: " + Data + "\n"); } else OConsole.oprint("Arg not found\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataIntegerField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_integer", 11001)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataIntegerField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
try { int retval; if((retval = Acs.updateUserDataStringField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_string", "Test")) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataStringField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataDoubleField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_double", 300012.23)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataDoubleField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.updateUserDataDateField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL.toInt(), 20001, "user_general_date", OCalendar.mdyToDate(5,9,2004))) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.updateUserDataDateField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { int retval; if((retval = Acs.setForcedReversal(20001)) < 1) throw new OException("retcode: " + retval); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.setForcedReversal Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; int IntegerValue = 123; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataIntegerField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_integer", IntegerValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataIntegerField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; String StringValue = "Hello World"; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataStringField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_string", StringValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataStringField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; double DoubleValue = 123.456789; int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataDoubleField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_double", DoubleValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataDoubleField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Run a Accounting Desktop - Journal Query int retval; String QueryName = "MyQueryName"; int DateValue = Util.getBusinessDate(); int QueryId = 0; QueryId = Query.run(QueryName); if(QueryId > 0) { retval = Acs.bulkUpdateUserDataDateField(ACS_ENTRY_SOURCE.ACS_ENTRY_SOURCE_INTERNAL, QueryId, "user_general_date", DateValue); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { Query.clear(QueryId); throw new OException("Return Code: " + retval); } Query.clear(QueryId); Util.exitSucceed(); } } catch(OException e) { OConsole.oprint("Acs.bulkUpdateUserDataDateField Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { Table licenseTable = Acs.getLicenseTable(); licenseTable.viewTable(); licenseTable.dispose(); Util.exitSucceed(); } catch (OException e) { OConsole.oprint("Acs.getLicenseTable Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple Test Case // ---------------- // Setup a dummy Use First Rate record for deal number 10000 between USD & GBP for 0.77 // the record would be applied to those Rules with the Use First Rate (Shared) option and // we have not supplied a Posting Date so this would not be removed by re-running Account Processing // or using the Reset to Date option. int DealNumber = 10000; int AcsRuleId = 0; int AcsPostingCurrency = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "USD"); int AcsAccountCurrency = Ref.getValue (SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP"); double FxRate = 0.77; int AcsPostingDate = 0; try { Acs.saveFirstRate(DealNumber, AcsRuleId, AcsPostingCurrency, AcsAccountCurrency, FxRate, PostingDate); } catch (OException e) { OConsole.oprint("Acs.saveFirstRate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DealNumber = 10000; // Testing - dummy Deal Tracking Number try { // We would normally remove FX Rates as part of the Purge processing Acs.deleteFirstRate(DealNumber); } catch (OException e) { OConsole.oprint("Acs.deleteFirstRate Failed:\n" + e.getMessage() + "\n"); Util.exitFail(); } Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `Acs.html`, `Acs_1.html`
