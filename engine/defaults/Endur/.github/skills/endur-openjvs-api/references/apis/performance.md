# Performance

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Performance extends java.lang.Object`

This class provides functionality for importing and calculating portfolio performance.

## Constructors

### `Performance`

```java
public Performance()
```

No description documented.

## Methods

### `findNewSecurityDefn`

```java
public static Table findNewSecurityDefn() throws OException
```

This function finds any new instruments created. It is restricted to the toolsets and portfolios that are enabled in the "Performance Measurement Configuration". MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_FindNewSecurityDefn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table new_sec_ins; new_sec_ins = Performance.findNewSecurityDefn(); retval = Performance.insertSecurityDefn(new_sec_ins); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Definitions\n"); new_sec_ins.destroy(); Util.exitFail(); } new_sec_ins.destroy(); Util.exitSucceed(); } }

### `findNewSecurityTran`

```java
public static Table findNewSecurityTran(int eod_date, int portfolio_id) throws OException
```

This function finds any transactions for performance measurement. It looks for trades in the portfolio specified where the trade date is greater than the last performance run date and less than or equal to the eod_date passed in. The table can be destroyed. Remember to call deleteSecurityTranLog to remove any rows in the table for the eod_date and portfolio. Rows may have been left-over due to a prior failed run. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date performance measurement is being run on.
- portfolio_id - int , The id of the performance portfolio to run on.

**Throws**
- OException

**AvsFunction:** PERF_FindNewSecurityTran

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table pfolio_list, new_sec_tran; today = OCalendar.today(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); Performance.deleteSecurityTranLog(today, pfolio_id); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); Performance.insertSecurityTranLog(new_sec_tran); } Util.exitSucceed(); } }

### `findNewSecurityTranCflows`

```java
public static Table findNewSecurityTranCflows(int eod_date, int portfolio_id, Table perf_results, Table config_table) throws OException
```

This function finds any cashflows for performance measurement. It looks for cashflows where the cflow date is greater than the last performance run date and less than or equal to the eod_date passed in. A table created using the function PERF_CreateConfigTable or PERF_CreateDefaultConfig MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - The date performance measurement is being run on.
- portfolio_id - The id of the performance portfolio to run on.
- perf_results - A set of simulation results obtained by calling the function computeSecurityResults .
- config_table -

**Throws**
- OException

**AvsFunction:** PERF_FindNewSecurityTranCflows

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table pfolio_list, new_sec_tran, perf_results = Util.NULL_TABLE, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); Performance.deleteSecurityTranLog(today, pfolio_id); new_sec_tran = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); Performance.insertSecurityTranLog(new_sec_tran); } Util.exitSucceed(); } }

### `findNewSecurityPrices`

```java
public static Table findNewSecurityPrices(int eod_date, Table perf_config) throws OException
```

This function gets the prices for each security for the eod_date using the method specified in the perf_config. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The prices for the specified date.
- perf_config - Table , A table created using the function PERF_CreateConfigTable or PERF_CreateDefaultConfig

**Throws**
- OException

**AvsFunction:** PERF_FindNewSecurityPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; config = Performance.createDefaultConfigTable(); today = OCalendar.today(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }

### `computeSecurityValues`

```java
public static Table computeSecurityValues(int eod_date, int portfolio_id, Table perf_results, Table tran_cflows, Table config_table) throws OException
```

This function computes the market value and base market value. It computes them for the specified eod_date and portfolio using the configuration, results and cashflows provided. Table , A table created using the function PERF_CreateConfigTable or PERF_CreateDefaultConfig MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - The date to compute simulation results.
- portfolio_id - The portfolio to compute security values.
- perf_results - A set of simulation results obtained by calling the method computeSecurityResults().
- tran_cflows - Transaction cash flows obtained by calling the method findNewSecurityTranCflows().
- config_table - Performance Measurement configuration properties.

**Throws**
- OException

**AvsFunction:** PERF_ComputeSecurityValues

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `computeSecurityResults`

```java
public static Table computeSecurityResults(int eod_date, int portfolio_id, Table perf_config) throws OException
```

No description documented.

**Parameters**
- eod_date -
- portfolio_id -
- perf_config -

**Throws**
- OException

**AvsFunction:** PERF_ComputeSecurityResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `computeSecurityResults`

```java
public static Table computeSecurityResults(int eod_date, int portfolio_id, Table perf_config, java.lang.String sim_name) throws OException
```

This function computes simulation results for performance measurement. It computes the results specified in the MarketValueResult column in the perf_config table, as well as all of the results in the ResultType column. The table can be destroyed. The simulation results returned are different than normal. All shared deals are valued at their original position, NOT at the current position. The simulation will automatically use the market prices saved in the perf_sec_prices for that date that we are running on. It will also run a horizon date mod if the date that it is running for is not the current date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date to find the prices for.
- portfolio_id - Int , The portfolio to compute security values for.
- perf_config - Table , A table created using the function PERF_CreateConfigTable or PERF_CreateDefaultConfig
- sim_name -

**Throws**
- OException

**AvsFunction:** PERF_ComputeSecurityResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config, "sim_name"); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `calcReturns`

```java
public static int calcReturns( Table portfolios, Table GlobalBenchMark, double risk_free, Table config, Table out_table) throws OException
```

No description documented.

**Parameters**
- portfolios -
- GlobalBenchMark -
- risk_free -
- config -
- out_table -

**Throws**
- OException

**AvsFunction:** PERF_CalcReturns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }

### `calcReturns`

```java
public static int calcReturns( Table portfolios, Table GlobalBenchMark, double risk_free, Table config, Table out_table, int iUseLocalCurrencyInd) throws OException
```

No description documented.

**Parameters**
- portfolios -
- GlobalBenchMark -
- risk_free -
- config -
- out_table -
- iUseLocalCurrencyInd -

**Throws**
- OException

**AvsFunction:** PERF_CalcReturns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table, 0); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }

### `calcReturns`

```java
public static int calcReturns( Table portfolios, Table GlobalBenchMark, double risk_free, Table config, Table out_table, int iUseLocalCurrencyInd, Table gross_fees) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- portfolios -
- GlobalBenchMark -
- risk_free -
- config -
- out_table -
- iUseLocalCurrencyInd -
- gross_fees - This table contain a list of Performance Entry Types that are to be treated as Contributions Withdrawals rather than Income Expense in calculating returns.

**Throws**
- OException

**AvsFunction:** PERF_CalcReturns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table, 0, Util.NULL_TABLE); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }

### `insertSecurityDefn`

```java
public static int insertSecurityDefn( Table new_sec_ins) throws OException
```

This function inserts security definitions into the perf_sec_defn table in the database. Table , A table created using the findNewSecurityDefn function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_sec_ins -

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityDefn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table new_sec_ins; new_sec_ins = Performance.findNewSecurityDefn(); retval = Performance.insertSecurityDefn(new_sec_ins); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Definitions\n"); new_sec_ins.destroy(); Util.exitFail(); } new_sec_ins.destroy(); Util.exitSucceed(); } }

### `insertSecurityDefnAttrib`

```java
public static int insertSecurityDefnAttrib( Table new_dim_sec) throws OException
```

Given a table of new security definition attributes, this function inserts the data into the database table perf_sec_defn_attrib table. Prerequisites: The function createSecurityDefnAttribTable () must be invoked prior to using this function. Security: Security privelge 39220, SAVE_PERFORMANCE_MEASUREMENT_SEC_DEFN_ATTRIB is required to run the insertSecurityDefnAttrib function GUI: The ability to insert values into the database table perf_sec_defn_attrib is also available from the static data screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_dim_sec - This table contains the new security definition attributes. Note that this table was created by calling the function createSecurityDefnAttribTable ().

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityDefnAttrib

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table new_dim_sec = Util.NULL_TABLE; int retval = 0; //Create the table to store security definition attributes new_dim_sec = Performance.createSecurityDefnAttribTable(); //populate table with the appropriate values //... Performance.insertSecurityDefnAttrib(new_dim_sec); } }

### `insertSecurityTranLog`

```java
public static int insertSecurityTranLog( Table sec_tran_log) throws OException
```

This function inserts security transaction data into the perf_sec_tran_log table in the database. Table , A table created using either the findNewSecurityTran or findNewSecurityTranCflows function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_tran_log -

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityTranLog

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table pfolio_list, new_sec_tran; today = OCalendar.today(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); Performance.deleteSecurityTranLog(today, pfolio_id); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); Performance.insertSecurityTranLog(new_sec_tran); } Util.exitSucceed(); } }

### `insertSecurityValues`

```java
public static int insertSecurityValues( Table sec_values) throws OException
```

This function inserts security values into the perf_sec_values table in the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_values - Security market values table created using the computeSecurityValues function.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityValues

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, retval, today; Table pfolio_list, perf_results, new_sec_tran, new_sec_tran_cflow, config, sec_values; String pfolio_name; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `insertSecurityPrices`

```java
public static int insertSecurityPrices( Table sec_prices) throws OException
```

This function inserts security prices into the perf_sec_prices table in the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_prices - Table , A table created using the findNewSecurityPrices function.

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }

### `updateSecurityPrices`

```java
public static int updateSecurityPrices( Table sec_values) throws OException
```

This function would be used when running a Performance Extract...it is intended to be used instead of the 2 existing functions deleteSecurityPrices and insertSecurityPrices . The function will modify the table passed in by adding a version column (if not already) present, and setting its value to the current version for that row. This function can be used instead of using the deleteSecurityPrices and insertSecurityPrices . Using the updateSecurityPrices also keeps track of version information and a history table. Prerequisites: The table passed to updateSecurityPrices should be created using the function findNewSecurityPrices . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_values - Table , It contains the prices to be inserted to the perf_sec_prices table. It is the same table as passed to insertSecurityPrices .

**Throws**
- OException

**AvsFunction:** PERF_UpdateSecurityPrices

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table sec_prices, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); sec_prices = Performance.findNewSecurityPrices(today, config); retval = Performance.updateSecurityPrices(sec_prices); } }

### `insertSecurityResults`

```java
public static int insertSecurityResults( Table sec_results) throws OException
```

This function inserts security results into the perf_sec_results table in the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- sec_results - Table , A table created using the PERF_CreateSecurityResults function.

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, prior_date, num_rows; String sql_str, where_str; Table curr_sec_values, prior_sec_values, prior_tran_log, output_sec_curr, sec_results; // Compute the Rate of Return between the two days // Start by getting the prior security values today = OCalendar.today(); prior_date = OCalendar.getLgbd(today); sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, " + " perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn" + " where eod_date = '" + OCalendar.formatJdForDbAccess(today) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; curr_sec_values = Table.tableNew(); try { DBaseTable.execISql(curr_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); Util.exitFail(); } sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; prior_sec_values = Table.tableNew(); try { DBaseTable.execISql(prior_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); Util.exitFail(); } sql_str = "select perf_sec_tran_log.src_security_id, perf_sec_tran_log.position, " + " perf_sec_tran_log.currency,perf_sec_tran_log.portfolio_id" + " from perf_sec_tran_log " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and entry_type >= 0"; prior_tran_log = Table.tableNew(); try { DBaseTable.execISql(prior_tran_log, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); prior_tran_log.destroy(); Util.exitFail(); } // Portfolio, Security, Currency output_sec_curr = Table.tableNew(); output_sec_curr.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_name", COL_TYPE_ENUM.COL_STRING); output_sec_curr.addCol("currency", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("begin_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("cash_position", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("begin_market_cash", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("end_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("rate_of_return", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.setColFormatAsRef("portfolio_id", SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); output_sec_curr.setColFormatAsRef("currency", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); output_sec_curr.setColFormatAsNotnlAcct("begin_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("cash_position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("end_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsRate("rate_of_return", Util.RATE_WIDTH, Util.RATE_PREC); where_str = "security_type NE " + TOOLSET_ENUM.CASH_TOOLSET; output_sec_curr.select(curr_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); output_sec_curr.select(prior_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); where_str = "portfolio_id EQ $portfolio_id AND security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_sec_values, "SUM, market_value(begin_market_value)", where_str); output_sec_curr.select(curr_sec_values, "SUM, market_value(end_market_value)", where_str); where_str = "portfolio_id EQ $portfolio_id AND src_security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_tran_log, "SUM, position(cash_position)", where_str); output_sec_curr.mathSubCol("end_market_value", "begin_market_value", "rate_of_return"); output_sec_curr.mathSubCol("rate_of_return", "cash_position", "rate_of_return"); output_sec_curr.mathMultColConst("cash_position", 1.0, "begin_market_cash"); output_sec_curr.mathAddCol("begin_market_cash", "begin_market_value", "begin_market_cash"); output_sec_curr.mathDivCol("rate_of_return", "begin_market_cash", "rate_of_return"); output_sec_curr.delCol("begin_market_cash"); sec_results = Performance.createSecurityResultsTable(); sec_results.select(output_sec_curr, "portfolio_id, security_id, currency, rate_of_return(value)", "security_id GT 0"); num_rows = sec_results.getNumRows(); for (int x = 1; x <= num_rows; x++){ sec_results.setDateTimeByParts("eff_start_date", x, today, 0); } Performance.insertSecurityResults(sec_results); } }

### `deleteSecurityPrices`

```java
public static int deleteSecurityPrices(int eod_date) throws OException
```

This function deletes security prices from the perf_sec_prices table in the database for the date eod_date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date of the records to delete.

**Throws**
- OException

**AvsFunction:** PERF_DeleteSecurityPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; config = Performance.createDefaultConfigTable(); today = OCalendar.today(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }

### `deleteSecurityValues`

```java
public static int deleteSecurityValues(int eod_date, int portfolio_id) throws OException
```

This function deletes security values from the perf_sec_values table in the database for the date eod_date and portfolio portfolio_id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date of the records to delete.
- portfolio_id - Int , The portfolio id of the records to delete.

**Throws**
- OException

**AvsFunction:** PERF_DeleteSecurityValues

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, pfolio_id, today; String pfolio_name; Table pfolio_list, config, perf_results, new_sec_tran, new_sec_tran_cflow, sec_values; config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); today = OCalendar.today(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `deleteSecurityTranLog`

```java
public static int deleteSecurityTranLog(int eod_date, int portfolio_id) throws OException
```

This function deletes security transaction data from the perf_sec_tran_log table in the database for the date eod_date and portfolio portfolio_id. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date of the records to delete.
- portfolio_id - Int , The portfolio id of the records to delete.

**Throws**
- OException

**AvsFunction:** PERF_DeleteSecurityTranLog

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, pfolio_id, today; String pfolio_name; Table pfolio_list, config, perf_results, new_sec_tran, new_sec_tran_cflow, sec_values; config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); today = OCalendar.today(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `createSecurityResultsTable`

```java
public static Table createSecurityResultsTable() throws OException
```

This function creates a table with the following format. It will be used with functions like insertSecurityResults . Column Name, Column Type Portfolio_id, COL_TYPE_ENUM.COL_INT security_id, COL_TYPE_ENUM.COL_INT Currency, COL_TYPE_ENUM.COL_INT Eff_start_date, COL_TYPE_ENUM.COL_DATE_TIME Eff_end_date, COL_TYPE_ENUM.COL_DATE_TIME Result_type, COL_TYPE_ENUM.COL_INT Value, COL_TYPE_ENUM.COL_DOUBLE User_id, COL_TYPE_ENUM.COL_INT Last_update, COL_TYPE_ENUM.COL_DATE_TIME The table can be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateSecurityResultsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, prior_date, num_rows; String sql_str, where_str; Table curr_sec_values, prior_sec_values, prior_tran_log, output_sec_curr, sec_results; // Compute the Rate of Return between the two days // Start by getting the prior security values today = OCalendar.today(); prior_date = OCalendar.getLgbd(today); sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, " + " perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn" + " where eod_date = '" + OCalendar.formatJdForDbAccess(today) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; curr_sec_values = Table.tableNew(); try { DBaseTable.execISql(curr_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); Util.exitFail(); } sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; prior_sec_values = Table.tableNew(); try { DBaseTable.execISql(prior_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); Util.exitFail(); } sql_str = "select perf_sec_tran_log.src_security_id, perf_sec_tran_log.position, " + " perf_sec_tran_log.currency,perf_sec_tran_log.portfolio_id" + " from perf_sec_tran_log " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and entry_type >= 0"; prior_tran_log = Table.tableNew(); try { DBaseTable.execISql(prior_tran_log, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); prior_tran_log.destroy(); Util.exitFail(); } // Portfolio, Security, Currency output_sec_curr = Table.tableNew(); output_sec_curr.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_name", COL_TYPE_ENUM.COL_STRING); output_sec_curr.addCol("currency", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("begin_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("cash_position", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("begin_market_cash", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("end_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("rate_of_return", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.setColFormatAsRef("portfolio_id", SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); output_sec_curr.setColFormatAsRef("currency", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); output_sec_curr.setColFormatAsNotnlAcct("begin_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("cash_position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("end_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsRate("rate_of_return", Util.RATE_WIDTH, Util.RATE_PREC); where_str = "security_type NE " + TOOLSET_ENUM.CASH_TOOLSET; output_sec_curr.select(curr_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); output_sec_curr.select(prior_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); where_str = "portfolio_id EQ $portfolio_id AND security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_sec_values, "SUM, market_value(begin_market_value)", where_str); output_sec_curr.select(curr_sec_values, "SUM, market_value(end_market_value)", where_str); where_str = "portfolio_id EQ $portfolio_id AND src_security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_tran_log, "SUM, position(cash_position)", where_str); output_sec_curr.mathSubCol("end_market_value", "begin_market_value", "rate_of_return"); output_sec_curr.mathSubCol("rate_of_return", "cash_position", "rate_of_return"); output_sec_curr.mathMultColConst("cash_position", 1.0, "begin_market_cash"); output_sec_curr.mathAddCol("begin_market_cash", "begin_market_value", "begin_market_cash"); output_sec_curr.mathDivCol("rate_of_return", "begin_market_cash", "rate_of_return"); output_sec_curr.delCol("begin_market_cash"); sec_results = Performance.createSecurityResultsTable(); sec_results.select(output_sec_curr, "portfolio_id, security_id, currency, rate_of_return(value)", "security_id GT 0"); num_rows = sec_results.getNumRows(); for (int x = 1; x <= num_rows; x++){ sec_results.setDateTimeByParts("eff_start_date", x, today, 0); } Performance.insertSecurityResults(sec_results); } }

### `createSecurityValuesTable`

```java
public static Table createSecurityValuesTable() throws OException
```

This function creates a table with the following format. It will be used with functions like insertSecurityValues . Column Name, Column Type Eod_date, COL_TYPE_ENUM.COL_DATE_TIME security_id, COL_TYPE_ENUM.COL_INT Position, COL_TYPE_ENUM.COL_DOUBLE Market_value, COL_TYPE_ENUM.COL_DOUBLE Base_market_value, COL_TYPE_ENUM.COL_DOUBLE Fx_rate, COL_TYPE_ENUM.COL_DOUBLE Currency, COL_TYPE_ENUM.COL_INT Portfolio_id, COL_TYPE_ENUM.COL_INT User_id, COL_TYPE_ENUM.COL_INT Last_update, COL_TYPE_ENUM.COL_DATE_TIME The table can be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateSecurityValuesTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sec_values; int retval; sec_values = Performance.createSecurityValuesTable(); // Fill in the table with some data retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Cannot Insert Security Values\n"); } sec_values.destroy(); } }

### `createDefaultConfigTable`

```java
public static Table createDefaultConfigTable() throws OException
```

This function creates the default configuration table for performance measurement. The table can be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateDefaultConfigTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }

### `createSecurityPricesTable`

```java
public static Table createSecurityPricesTable() throws OException
```

This function is used to create a table to insert security prices into the performance measurement tables. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateSecurityPricesTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sec_prices, csv_import, sec_defn, sec_values, argt = Util.NULL_TABLE; String file_name; int retval, num_rows, today; // Get the Import File Name if (argt.getColNum("import_file_name") <= 0){ OConsole.oprint("ERROR: Invalid Argument Table.\n"); Util.exitFail(); } file_name = argt.getString("import_file_name", 1); // Current Date today = OCalendar.today(); // Import the data file csv_import = Table.tableNew("Import File"); csv_import.addCol("security_name", COL_TYPE_ENUM.COL_STRING); csv_import.addCol("currency", COL_TYPE_ENUM.COL_STRING); csv_import.addCol("security_price", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("security_value", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); csv_import.inputFromCSVFile(file_name); if (csv_import.getNumRows() <= 0){ OConsole.oprint("ERROR: Empty of Invalid File: " + file_name + "\n"); csv_import.destroy(); Util.exitFail(); } csv_import.addCol("currency_id", COL_TYPE_ENUM.COL_INT); for (int x = 1; x <= csv_import.getNumRows(); x++){ csv_import.setInt("currency_id", x, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, csv_import.getString("currency", x))); } sec_prices = Performance.createSecurityPricesTable(); sec_defn = Table.tableNew("Security Defn"); try { DBaseTable.loadFromDbWithSQL(sec_defn, "security_id, security_name", "perf_sec_defn", "int_ext = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } csv_import.select(sec_defn, "security_id", "security_name EQ $security_name"); sec_prices.select(csv_import, "DISTINCT, security_id", "security_id GT 0"); sec_prices.select(csv_import, "security_price(market_price), currency_id(currency)", "security_id EQ $security_id"); for (int x = 1; x <= sec_prices.getNumRows(); x++){ sec_prices.setDateTimeByParts("eod_date", x, today, 0); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices.\n"); sec_prices.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } // Import the security values sec_values = Performance.createSecurityValuesTable(); sec_values.select(csv_import, "DISTINCT, security_id", "security_id GT 0"); sec_values.select(csv_import, "position, security_value(market_value), fx_rate, currency_id(currency)", "security_id EQ $security_id"); sec_values.mathMultCol("market_value", "fx_rate", "base_market_value"); sec_values.setColValInt("portfolio_id", -1); for (int x = 1; x <= sec_values.getNumRows(); x++){ sec_values.setDateTimeByParts("eod_date", x, today, 0); } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values.\n"); sec_prices.destroy(); sec_values.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } sec_values.destroy(); sec_prices.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitSucceed(); } }

### `createSecurityDefnTable`

```java
public static Table createSecurityDefnTable() throws OException
```

This function is used to create a table to insert security definitions into the performance measurement tables. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateSecurityDefnTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table sec_defn; Table argt = Util.NULL_TABLE; if (argt.getColNum("security_name") <= 0){ OConsole.oprint("ERROR: Invalid Argument Table\n"); Util.exitFail(); } sec_defn = Performance.createSecurityDefnTable(); sec_defn.addRow(); // Finish settinp up the table for the external security, most stuff n/a for // external securities sec_defn.setString("security_name",1, argt.getString("security_name", 1)); sec_defn.setInt("int_ext", 1, 1); sec_defn.setInt("security_type", 1, 1001); sec_defn.setInt("deal_tracking_num", 1, -1); retval = Performance.insertSecurityDefn(sec_defn); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Defn\n"); sec_defn.destroy(); Util.exitFail(); } sec_defn.destroy(); Util.exitSucceed(); } }

### `createSecurityDefnAttribTable`

```java
public static Table createSecurityDefnAttribTable() throws OException
```

Creates a table containing the appropriate columns to store Performance Security Definition Attributes This function must be called prior to invoking the function insertSecurityDefnAttrib (). MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** PERF_CreateSecurityDefnAttribTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table perf_sec_defn_attrib_tbl; perf_sec_defn_attrib_tbl = Performance.createSecurityDefnAttribTable(); } }

### `regenSecurityValuesForTran`

```java
public static Table regenSecurityValuesForTran(int eod_date, int tran_num, Table perf_config) throws OException
```

This function regenerates the security values for all transactions with the security id associated with "tran_num" for the eod_date. The table can be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date to regenerate the security values for.
- tran_num - Int , The transaction number to regenerate.
- perf_config - Table , The performance measurement configuration, a table created using the createDefaultConfigTable function.

**Throws**
- OException

**AvsFunction:** PERF_RegenSecurityValuesForTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }

### `regenTranLogForTran`

```java
public static Table regenTranLogForTran(int eod_date, int tran_num, Table perf_config) throws OException
```

This function regenerates the security transaction log entries for the tran_num specified. The table can be destroyed. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date to regenerate the transaction log for.
- tran_num - Int , The transaction number to regenerate.
- perf_config - Table , The performance measurement configuration, a table created using the createDefaultConfigTable function.

**Throws**
- OException

**AvsFunction:** PERF_RegenTranLogForTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }

### `findAmendedDeals`

```java
public static Table findAmendedDeals(int eod_date) throws OException
```

This function returns a single column table that shows the list of deals that were amended since the last time the process was run and were in force prior to that last run. This is a best guess, there may be some deals that do not need to be run, and it may miss some. Using a true amended deals report as part of the EOD process will help verify these results. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date of the current performance measurement run.

**Throws**
- OException

**AvsFunction:** PERF_FindAmendedDeals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, lgbd, recast_start, recast_end, retval, tran_num, amended_trans=0, row; String start_str, end_str; Table ask_table, amended_deals, tran_list = Util.NULL_TABLE, tmp_table, argt = Util.NULL_TABLE; today = OCalendar.today(); lgbd = OCalendar.getLgbd(today); recast_start = lgbd; recast_end = lgbd; start_str = OCalendar.formatDateInt(recast_start); end_str = OCalendar.formatDateInt(recast_end); amended_deals = Performance.findAmendedDeals(today); if (amended_deals.getNumRows() > 0){ amended_trans = 1; } ask_table = Table.tableNew("Arguments"); if (amended_trans == 0){ Ask.setTextEdit(ask_table, "Transaction Number", "0", ASK_TEXT_DATA_TYPES.ASK_INT, "Enter Transaction Numner", 1); } else { Ask.setAvsTable(ask_table, amended_deals, "Transaction Numbers", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); } Ask.setTextEdit(ask_table, "Recast Start Date", start_str, ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter Recast Start Date", 1); Ask.setTextEdit(ask_table, "Recast End Date", end_str, ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter Recast End Date", 1); retval = Ask.viewTable(ask_table, "Performance Measurement Recast", "Performane Measurement Recast"); if (retval == 1){ tran_num = 0; if (amended_trans == 0){ tran_num = Str.strToInt(ask_table.getTable("return_value", 1).getString("return_value", 1)); } else { tmp_table = ask_table.getTable("return_value", 1); tran_list = Table.tableNew(); tran_list.select(tmp_table, "return_value(tran_num)", "return_value GT 0"); } recast_start = OCalendar.parseString(ask_table.getTable("return_value", 2).getString("return_value", 1)); recast_end = OCalendar.parseString(ask_table.getTable("return_value", 3).getString("return_value", 1)); if (recast_end <= 0){ Util.exitFail(); } if (recast_start <= 0){ Util.exitFail(); } if (recast_start > recast_end){ Util.exitFail(); } if ((amended_trans == 0) && (tran_num == 0)){ Util.exitFail(); } argt.addCol("tran_nums", COL_TYPE_ENUM.COL_TABLE); argt.addCol("start_date", COL_TYPE_ENUM.COL_INT); argt.addCol("end_date", COL_TYPE_ENUM.COL_INT); argt.addRow(); argt.setInt("start_date", 1, recast_start); argt.setInt("end_date", 1, recast_end); if (amended_trans == 0){ tran_list = Table.tableNew("Tran List"); tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, tran_num); } argt.setTable("tran_nums", 1, tran_list); if (tran_list.getNumRows() <= 0){ Util.exitFail(); } } Util.exitSucceed(); } }

### `deleteSecurityTranLogForTran`

```java
public static int deleteSecurityTranLogForTran(int eod_date, int tran_num) throws OException
```

This function deletes the entries in the perf_sec_tran_log table for the tran_num on the eod_date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date to delete the transaction log entries for.
- tran_num - int , The transaction number to delete the log entries for.

**Throws**
- OException

**AvsFunction:** PERF_DeleteSecurityTranLogForTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }

### `deleteSecurityValuesForSecurity`

```java
public static int deleteSecurityValuesForSecurity(int eod_date, Table sec_values) throws OException
```

This function deletes the entries in the perf_sec_values table for securities in the security_id column of sec_values on the eod_date. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date to delete the transaction log entries for.
- sec_values - Table , A table created using the regenSecurityValuesForTran .

**Throws**
- OException

**AvsFunction:** PERF_DeleteSecurityValuesForSecurity

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }

### `insertProcessLogEntry`

```java
public static int insertProcessLogEntry(int eod_date, int perf_run_type, int perf_run_target, int process_status) throws OException
```

This function inserts and entry into the perf_process_log and perf_process_log_h database table. It is used to log events that happen during performance measurement processing. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- eod_date - int , The date of the entry.
- perf_run_type - The performance measurement run type, possible values are: PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH - A batch of all portfolios PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_PORTFOLIO - A single portfolio PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST - Recasting a single deal PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST - Recasting a bunch of deals.
- perf_run_target - The id of the entry for this run type. For batch run_types, this is normally -1. For portfolio run_types, it is the portfolio_id. If it is a deal recast, the tran_num is used.
- process_status - Int , The status that you want to set the entry to. Possible values are: PERF_PROCESS_STATUS.PERF_PROCESS_FAILED PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED

**Throws**
- OException

**AvsFunction:** PERF_InsertProcessLogEntry

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }

### `computeSecurityValues`

```java
public static int computeSecurityValues(int eod_date, int portfolio_id, Table sim_results, Table tran_cflows, Table config_table, Table sec_value_table, Table sec_value_detail_table) throws OException
```

This function computes security position, market value and base market value. It computes them for the specified eod_date and portfolio using the configuration, results and cashflows provided. It returns security values in sec_value_table and related deal details in sec_value_detail_table. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- eod_date - The date to compute simulation results.
- portfolio_id - The portfolio to compute security values.
- sim_results - A set of simulation results obtained by calling the method computeSecurityResults().
- tran_cflows - Transaction cash flows obtained by calling the method findNewSecurityTranCflows().
- config_table - Performance Measurement configuration properties.
- sec_value_table - Return computed security market values.
- sec_value_detail_table - Return computed deal market values.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PERF_ComputeSecurityValuesWithDetail

**Example:** package standard.process; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; Table sec_value_detail; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Cashflows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); // Compute and insert the balances retval = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Compute Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); sec_value_detail.destroy(); continue; } retval = Performance.insertSecurityValues(sec_values, sec_value_detail); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); sec_value_detail.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }

### `insertSecurityValues`

```java
public static int insertSecurityValues( Table sec_value_table, Table sec_value_detail_table) throws OException
```

This function inserts security market values and related deal details into Performance Measurement tables in the database. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- sec_value_table - Security market values to be saved to perf_sec_values database table
- sec_value_detail_table - Deal market values to be saved to perf_sec_value_detail database table

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityValuesWithDetail

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, retval, today; Table pfolio_list, perf_results, new_sec_tran, new_sec_tran_cflow, config, sec_values; String pfolio_name; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } Util.exitSucceed(); } }

### `computeSecurityResults`

```java
public static Table computeSecurityResults(int eod_date, Table config_table, int tran_num_query_id) throws OException
```

This function computes simulation results for performance measurement. It computes the results specified in the MarketValueResult column in the perf_config table, as well as all of the results in the ResultType column. The simulation will automatically use the market prices saved in the perf_sec_prices for that date that we are running on. It will also run a horizon date mod if the date that it is running for is not the current date. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- eod_date - The as-of-date of simulation results for the given transaction query id.
- config_table - Performance Measurement configuration properties.
- tran_num_query_id - Determines the deals in which simulation results will be based on.

**Throws**
- OException

**AvsFunction:** PMM_ComputeSecurityResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `computeSecurityResults`

```java
public static Table computeSecurityResults(int eod_date, Table config_table, int tran_num_query_id, java.lang.String sim_name) throws OException
```

This function computes simulation results for performance measurement. It computes the results specified in the MarketValueResult column in the perf_config table, as well as all of the results in the ResultType column. The simulation will automatically use the market prices saved in the perf_sec_prices for that date that we are running on. It will also run a horizon date mod if the date that it is running for is not the current date. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- eod_date - The as of date of simulation results.
- config_table - Performance Measurement configuration properties.
- tran_num_query_id - Determines the deals in which simulation results will be based on.
- sim_name - A user defined scenario to compute simulation results.

**Throws**
- OException

**AvsFunction:** PMM_ComputeSecurityResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `computeSecurityValues`

```java
public static int computeSecurityValues(int eod_date, Table sim_results_table, Table tran_cflow_table, Table config_table, Table sec_value_table, Table sec_value_detail_table) throws OException
```

This function computes security position, market value and base market value. It computes them for the specified eod_date and portfolio using the configuration, results and cashflows provided. It returns security values in sec_value_table and related deal details in sec_value_detail_table. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- eod_date - The date of security values computation.
- sim_results_table - Simulation results data obtained from computeSecurityResults().
- tran_cflow_table - Deal cash flow data obtained from findNewSecurityTranCflows().
- config_table - Performance Measurement configuration properties.
- sec_value_table - Return computed security market values.
- sec_value_detail_table - Return computed deal market values.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PMM_ComputeSecurityValues

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `findNewSecurityTran`

```java
public static int findNewSecurityTran(int last_eod_date, int eod_date, int tran_num_query_id, Table new_tran_log_table) throws OException
```

This function extracts new deal data between the last extraction date and and the current extraction date for the given transaction query id. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- last_eod_date - The prior run date of Performance Measurement extraction.
- eod_date - The current run date of Performance Measurement extraction.
- tran_num_query_id - Determines the list deals which new deals will be extracted from.
- new_tran_log_table - Output table contains new deal data.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PMM_FindNewSecurityTran

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `findNewSecurityTranCflows`

```java
public static int findNewSecurityTranCflows(int last_eod_date, int eod_date, Table tran_log_table, Table sim_results_table, Table config_table, Table new_tran_log_cflow_table) throws OException
```

This function extracts new deal cash flow data between the last extraction date and and the current extraction date from the given simulation results. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- last_eod_date - The prior run date of Performance Measurement extraction.
- eod_date - The current run date of Performance Measurement extraction.
- tran_log_table - Deal information obtained from findNewSecurityTran().
- sim_results_table - A set of simulation results obtained from computeSecurityResults().
- config_table - Performance Measurement configuration properties.
- new_tran_log_cflow_table - Output table contains new deal cash flow data.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException

**AvsFunction:** PMM_FindNewSecurityTranCflows

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `generateTranNumQueryId`

```java
public static int generateTranNumQueryId(int eod_date, int portfolio_id) throws OException
```

This function returns a query id that contains all active deals for the given portfolio and run date. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- eod_date - Active deals with trade date less or equals this date are added to the query id.
- portfolio_id - Portfolio id of the active deals.

**Returns:** Transaction query id on success, or 0 on failure.

**Throws**
- OException

**AvsFunction:** PMM_GenerateTranNumQueryId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `getPriorEodDate`

```java
public static int getPriorEodDate(int portfolio_id, int eod_date) throws OException
```

This function returns the date of prior extraction date given the current extraction date. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- portfolio_id - Determines which porfolio to locate the prior extraction date.
- eod_date - The current extraction date.

**Returns:** Prior extraction date on success, or 0 on failure.

**Throws**
- OException

**AvsFunction:** PMM_GetPriorEodDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }

### `getSecurityTypes`

```java
public static OLF_RETURN_CODE getSecurityTypes( Table security_types) throws OException
```

Gets the table of Performance Measurement security types from the database table perf_security_type. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- security_types - Empty table to be filled with the the contents of the database table perf_security_type.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid.

**AvsFunction:** PERF_GetSecurityTypes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityTypesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf security types test!"); Table new_sec_types = Table.tableNew(); new_sec_types.addCol("type_id", COL_TYPE_ENUM.COL_INT); new_sec_types.addCol("type_name", COL_TYPE_ENUM.COL_STRING); int rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 1"); rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 2"); Performance.insertSecurityTypes(new_sec_types); Table sec_types = Table.tableNew("security_types"); Performance.getSecurityTypes(sec_types); sec_types.viewTableForDebugging(); // Cleanup elided } }

### `insertSecurityTypes`

```java
public static OLF_RETURN_CODE insertSecurityTypes( Table perf_security_types) throws OException
```

Inserts a table of Performance Measurement security types into the database table perf_security_type. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- perf_security_types - Table of Performance Measurement security types with columns type_id and type_name.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for database access errors or bad column definitions in the passed table parameter.

**AvsFunction:** PERF_InsertSecurityTypes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityTypesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf security types test!"); Table new_sec_types = Table.tableNew(); new_sec_types.addCol("type_id", COL_TYPE_ENUM.COL_INT); new_sec_types.addCol("type_name", COL_TYPE_ENUM.COL_STRING); int rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 1"); rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 2"); Performance.insertSecurityTypes(new_sec_types); Table sec_types = Table.tableNew(); Performance.getSecurityTypes(sec_types); sec_types.viewTableForDebugging(); // Cleanup elided } }

### `getPortfolioDefinitions`

```java
public static OLF_RETURN_CODE getPortfolioDefinitions( Table portfolio_definitions) throws OException
```

Gets the table of Performance Measurement portfolio definitions from the database table perf_portfolio_def. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- portfolio_definitions - An empty table to be filled with portfolio definitions from database table perf_portfolio_def

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure.

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid.

**AvsFunction:** PERF_GetPortfolioDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PortfolioDefsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf portfolio definitions test!"); Table new_portfolio_defs = Table.tableNew(); new_portfolio_defs.addCol("perf_portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("portfolio_name", COL_TYPE_ENUM.COL_STRING); new_portfolio_defs.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("is_active", COL_TYPE_ENUM.COL_INT); int rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 23"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23023); new_portfolio_defs.setInt("is_active", rowNumber, 1); rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 12"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23012); new_portfolio_defs.setInt("is_active", rowNumber, 0); Performance.insertPortfolioDefinitions(new_portfolio_defs); Table portfolio_defs = Table.tableNew(); Performance.getPortfolioDefinitions(portfolio_defs); portfolio_defs.viewTableForDebugging(); // Cleanup elided } }

### `insertPortfolioDefinitions`

```java
public static OLF_RETURN_CODE insertPortfolioDefinitions( Table perf_portfolio_defs) throws OException
```

Inserts a table of Performance Measurement portfolio definitions into the database table perf_portfolio_def. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- perf_portfolio_defs - Table of Performance Measurement portfolio definitions with the columns perf_portfolio_id, portfolio_name, portfolio_id and is_active.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for database access errors or bad column definitions in the passed table parameter.

**AvsFunction:** PERF_InsertPortfolioDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PortfolioDefsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf portfolio definitions test!"); Table new_portfolio_defs = Table.tableNew(); new_portfolio_defs.addCol("perf_portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("portfolio_name", COL_TYPE_ENUM.COL_STRING); new_portfolio_defs.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("is_active", COL_TYPE_ENUM.COL_INT); int rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 23"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23023); new_portfolio_defs.setInt("is_active", rowNumber, 1); rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 12"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23012); new_portfolio_defs.setInt("is_active", rowNumber, 0); Performance.insertPortfolioDefinitions(new_portfolio_defs); Table portfolio_defs = Table.tableNew(); Performance.getPortfolioDefinitions(portfolio_defs); portfolio_defs.viewTableForDebugging(); // Cleanup elided } }

### `getCurrencies`

```java
public static OLF_RETURN_CODE getCurrencies( Table currencies) throws OException
```

Gets the currencies from the database table perf_currency. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- currencies - An empty table to populate with the currencies from the database table perf_currency.

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure.

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid.

**AvsFunction:** PERF_GetCurrencies

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CurrenciesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf currency test!"); Table new_currencies = Table.tableNew(); new_currencies.addCol("currency_name", COL_TYPE_ENUM.COL_STRING); new_currencies.addCol("currency_id", COL_TYPE_ENUM.COL_INT); int rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "USD"); new_currencies.setInt("currency_id", rowNumber, 0); rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "DMC"); new_currencies.setInt("currency_id",", rowNumber, -1); Performance.insertCurrencies(new_currencies); Table currencies = Table.tableNew(); Performance.getCurrencies(currencies); currencies.viewTableForDebugging(); // Cleanup elided } }

### `insertCurrencies`

```java
public static OLF_RETURN_CODE insertCurrencies( Table perf_currencies) throws OException
```

Inserts a table of currencies into the database table perf_currency. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- perf_currencies - A table of currencies to insert into the database table perf_currency.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for bad column names in the table parameter or database access errors.

**AvsFunction:** PERF_InsertCurrencies

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CurrenciesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf currency test!"); Table new_currencies = Table.tableNew(); new_currencies.addCol("currency_name", COL_TYPE_ENUM.COL_STRING); new_currencies.addCol("currency_id", COL_TYPE_ENUM.COL_INT); int rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "USD"); new_currencies.setInt("currency_id", rowNumber, 0); rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "DMC"); new_currencies.setInt("currency_id",", rowNumber, -1); Performance.insertCurrencies(new_currencies); Table currencies = Table.tableNew(); Performance.getCurrencies(currencies); currencies.viewTableForDebugging(); // Cleanup elided } }

### `getExchangeRates`

```java
public static OLF_RETURN_CODE getExchangeRates( Table exchange_rates) throws OException
```

Gets a table of exchange rates for currency pairs from the database table perf_exchange_rate. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- exchange_rates - Table for output of perf_exchange rates values

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure.

**Throws**
- OException - OException can be thrown for database access errors.

**AvsFunction:** PERF_GetExchangeRates

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExchangeRatesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf exchange rates test!"); Table fx_rates = Table.tableNew(); fx_rates.addCol("eod_date", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("to_currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); int rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 0); fx_rates.setInt("to_currency_id", rowNumber, 1); fx_rates.setDouble("fx_rate", rowNumber, 3.45); rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 1); fx_rates.setInt("to_currency_id", rowNumber, 2); fx_rates.setDouble("fx_rate", rowNumber, 4.45); Performance.updateExchangeRates(fx_rates); Table savedExchangeRates = Table.tableNew(); Performance.getExchangeRates(savedExchangeRates); savedExchangeRates.viewTableForDebugging(); // Cleanup elided } }

### `updateExchangeRates`

```java
public static OLF_RETURN_CODE updateExchangeRates( Table perf_exchange_rates) throws OException
```

Updates or inserts a table of exchange rates for currency pairs in the database table perf_exchange_rate. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SPECIFIC_CONTEXT: No.

**Parameters**
- perf_exchange_rates - A table of exchange rates for currency pairs.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for bad column names in the table parameter or database access errors.

**AvsFunction:** PERF_UpdateExchangeRates

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExchangeRatesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf exchange rates test!"); Table fx_rates = Table.tableNew(); fx_rates.addCol("eod_date", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("to_currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); int rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 0); fx_rates.setInt("to_currency_id", rowNumber, 1); fx_rates.setDouble("fx_rate", rowNumber, 3.45); rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 1); fx_rates.setInt("to_currency_id", rowNumber, 2); fx_rates.setDouble("fx_rate", rowNumber, 4.45); Performance.updateExchangeRates(fx_rates); Table savedExchangeRates = Table.tableNew(); Performance.getExchangeRates(savedExchangeRates); savedExchangeRates.viewTableForDebugging(); // Cleanup elided } }

### `getSecurityPricesByDateRange`

```java
public static OLF_RETURN_CODE getSecurityPricesByDateRange( Table import_sec_date, Table import_sec_id, Table security_prices) throws OException
```

Get the table of perf_sec_prices within selected date range and specified security id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- import_sec_date - Table contains the security date and security id.
- import_sec_id - Table contains the unique security id
- security_prices - Table for output of security prices

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure.

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid.

**AvsFunction:** PERF_GetSecurityPricesByDateRange

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityPriceTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur perf security prices test!"); Table sec_dates = Table.tableNew(); sec_dates.addCol("eod_date", COL_TYPE_ENUM.COL_INT); sec_dates.addCol("security_id", COL_TYPE_ENUM.COL_INT); int rowNumber = sec_dates.addRow(); sec_dates.setInt("eod_date", rowNumber, 43311); // 1-Aug-18 sec_dates.setInt("security_id", rowNumber, 1567); // MSFT rowNumber = sec_dates.addRow(); sec_dates.setInt("eod_date", rowNumber, 43313); // 3-Aug-18 sec_dates.setInt("security_id", rowNumber, 1027); // AIG Table sec_ids = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1567); // MSFT rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Table sec_prices = Table.tableNew(); Performance.getSecurityPricesByDateRange(sec_dates, sec_ids, sec_prices); sec_prices.viewTableForDebugging(); // Cleanup elided } }

### `insertCashFlowEntryTypes`

```java
public static OLF_RETURN_CODE insertCashFlowEntryTypes( Table perf_entry_types) throws OException
```

Insert a table of cash flow entry types in the database table perf_entry_type. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- perf_entry_types - A table of entry types.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for bad column names in the table parameter or database access errors.

**AvsFunction:** PERF_InsertCashFlowEntryTypes

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowEntryTypeTest implements IScript { public void execute(IContainerContext context) throws OException { Table entry_type_table = null, db_table = null; OConsole.oprint("findur perf entry type test!"); try { entry_type_table = Table.tableNew(); entry_type_table.addCol("id_number", COL_TYPE_ENUM.COL_INT); entry_type_table.addCol("name", COL_TYPE_ENUM.COL_STRING); int rowNumber = entry_type_table.addRow(); entry_type_table.setInt("id_number", rowNumber, -1); entry_type_table.setString("name", rowNumber, "Transaction Proceeds"); // insert to perf_entry_type table Performance.insertCashFlowEntryTypes(entry_type_table); // read the perf_entry_type table from database db_table = Table.tableNew(); DBaseTable.execISql( db_table, "select * from perf_entry_type"); db_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (db_table != null) { db_table.destroy(); } if (entry_type_table != null) { entry_type_table.destroy(); } } } }

### `updateSecurityDefinitions`

```java
public static OLF_RETURN_CODE updateSecurityDefinitions( Table security_definitions) throws OException
```

Updates a table of security definitions in the database table perf_sec_defn. PREREQUISITES: No. ASSOCIATED_GUI_PROCESS: No. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Requires security privilege SAVE_PERFORMANCE_MEASUREMENT_SEC_DEFN (39210). SPECIFIC_CONTEXT: No.

**Parameters**
- security_definitions - A table of security definitions.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - OException can be thrown for bad column names in the table parameter, database access errors, or lack of security privilege.

**AvsFunction:** PERF_UpdateSecurityDefinitions

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityDefinitionsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("security definitions test!"); Table sec_ids = Table.tableNew(); Table sec_definitions = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); // Example assumes that 2200 exists for APPL and 1027 for AIG. sec_ids.setInt("security_id", rowNumber, 2200); // AAPL rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Performance.getSecurityDefinitionByIds(sec_ids, sec_definitions); sec_definitions.setString("benchmark_description", 1, "updated description for AAPL"); sec_definitions.setString("benchmark_description", 2, "updated description" for AIG"); Performance.updateSecurityDefinitions(sec_definitions); // Cleanup elided } }

### `getCashFlowsByPortfolioAndEodDates`

```java
public static OLF_RETURN_CODE getCashFlowsByPortfolioAndEodDates(int portfolio_id, int start_date, int end_date, Table cash_flows) throws OException
```

Get the table of perf_sec_tran_log within selected end of date range and specified portfolio id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_id - portfolio id
- start_date - start eod date
- end_date - end eod date
- cash_flows - Table for output of cash flows

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid

**AvsFunction:** PERF_GetCashFlowsByPortfolioAndEodDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and eod dates Performance.getCashFlowsByPortfolioAndEodDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }

### `getCashFlowsByPortfolioAndActivityDates`

```java
public static OLF_RETURN_CODE getCashFlowsByPortfolioAndActivityDates(int portfolio_id, int start_date, int end_date, Table cash_flows) throws OException
```

Get the table of perf_sec_tran_log within selected activity date range and specified portfolio id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_id - portfolio id
- start_date - start activity date
- end_date - end activity date
- cash_flows - Table for output of cash flows

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid

**AvsFunction:** PERF_GetCashFlowsByPortfolioAndActivityDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsActivityDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and activity dates Performance.getCashFlowsByPortfolioAndActivityDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }

### `getCashFlowsByPortfolioAndValueDates`

```java
public static OLF_RETURN_CODE getCashFlowsByPortfolioAndValueDates(int portfolio_id, int start_date, int end_date, Table cash_flows) throws OException
```

Get the table of perf_sec_tran_log within selected value date range and specified portfolio id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_id - portfolio id
- start_date - start value date
- end_date - end value date
- cash_flows - Table for output of cash flows

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid

**AvsFunction:** PERF_GetCashFlowsByPortfolioAndValueDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsValueDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and value dates Performance.getCashFlowsByPortfolioAndValueDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }

### `updateCompositeWeights`

```java
public static OLF_RETURN_CODE updateCompositeWeights( Table composite_weights_table) throws OException
```

API that takes a table for update of composite weights used by performance Measurement. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Requires security privilege SAVE_PERFORMANCE_MEASUREMENT_SEC_DEFN (39210).

**Parameters**
- composite_weights_table - Table containing composite benchmark weights

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException

**AvsFunction:** PERF_UpdateCompositeWeights

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("benchmark_sec_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("child_sec_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("child_sec_weight", COL_TYPE_ENUM.COL_DOUBLE); int rowNumber = tbl.addRow(); tbl.setInt("benchmark_sec_id", rowNumber, 1234); tbl.setInt("child_sec_id", rowNumber, 5678); tbl.setDouble("child_sec_weight", rowNumber, 66.66667); rowNumber = tbl.addRow(); tbl.setInt("benchmark_sec_id", rowNumber, 1234); tbl.setInt("child_sec_id", rowNumber, 6789); tbl.setDouble("child_sec_weight", rowNumber, 33.33333); Performance.updateCompositeWeights(tbl); OConsole.oprint("done!"); } }

### `updateBenchmarkPortfolioAssociation`

```java
public static OLF_RETURN_CODE updateBenchmarkPortfolioAssociation( Table portfolio_benchmark_table) throws OException
```

API that takes a table for update of portfolio benchmark association used by Performance Measurement. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_benchmark_table - Table contains portfolio to benchmark associations

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException

**AvsFunction:** PERF_UpdatePortfolioBenchmarkAssociation

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("association_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("primary_benchmark", COL_TYPE_ENUM.COL_INT); tbl.addCol("risk_free", COL_TYPE_ENUM.COL_INT); int rowNumber = tbl.addRow(); tbl.setInt("association_id", rowNumber, 0); tbl.setInt("portfolio_id", rowNumber, 123); tbl.setInt("benchmark_id", rowNumber, 345); tbl.setInt("primary_benchmark", rowNumber, 1); tbl.setInt("risk_free", rowNumber, 1); rowNumber = tbl.addRow(); tbl.setInt("association_id", rowNumber, 0); tbl.setInt("portfolio_id", rowNumber, 456); tbl.setInt("benchmark_id", rowNumber, 789); tbl.setInt("primary_benchmark", rowNumber, 0); tbl.setInt("risk_free", rowNumber, 1); Performance.updateBenchmarkPortfolioAssociation(tbl); OConsole.oprint("done!"); } }

### `insertSecurityValueDetails`

```java
public static OLF_RETURN_CODE insertSecurityValueDetails( Table value_details) throws OException
```

Insert security value details data into the database MINIMUM_SYSTEM_VERSION: V17 SECURITY: Requires security privilege SAVE_PERFORMANCE_MEASUREMENT_SEC_VALUES (39130).

**Parameters**
- value_details - table containing security value details data

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException

**AvsFunction:** PERF_InsertSecurityValueDetails

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("eod_date", COL_TYPE_ENUM.COL_INT); tbl.addCol("security_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("security_type", COL_TYPE_ENUM.COL_INT); tbl.addCol("src_security_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); tbl.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); tbl.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("market_value", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("base_market_value", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("currency", COL_TYPE_ENUM.COL_INT); tbl.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("psv_comments", COL_TYPE_ENUM.COL_STRING); tbl.addCol("lot_reference", COL_TYPE_ENUM.COL_STRING); int rowNumber = tbl.addRow(); tbl.setInt("eod_date", rowNumber, 123456); tbl.setInt("security_id", rowNumber, 5678); tbl.setInt("security_type", rowNumber, 1234); tbl.setInt("src_security_id", rowNumber, 5678); tbl.setInt("deal_tracking_num", rowNumber, 1234); tbl.setInt("param_seq_num", rowNumber, 0); tbl.setDouble("position", rowNumber, 66.66667); tbl.setDouble("market_value", rowNumber, 111111.00); tbl.setDouble("base_market_value", rowNumber, 222222.00); tbl.setDouble("fx_rate", rowNumber, 2.0); tbl.setInt("currency", rowNumber, 1234); tbl.setInt("portfolio_id", rowNumber, 5678); tbl.setString("psv_comments", rowNumber, "No comment"); tbl.setString("lot_reference", rowNumber, "lot:123-345"); rowNumber = tbl.addRow(); tbl.setInt("eod_date", rowNumber, 123456); tbl.setInt("security_id", rowNumber, 5678); tbl.setInt("security_type", rowNumber, 1234); tbl.setInt("src_security_id", rowNumber, 5678); tbl.setInt("deal_tracking_num", rowNumber, 1234); tbl.setInt("param_seq_num", rowNumber, 1); tbl.setDouble("position", rowNumber, 34.1); tbl.setDouble("market_value", rowNumber, 22222.00); tbl.setDouble("base_market_value", rowNumber, 222220.00); tbl.setDouble("fx_rate", rowNumber, 10.0); tbl.setInt("currency", rowNumber, 1234); tbl.setInt("portfolio_id", rowNumber, 5678); tbl.setString("psv_comments", rowNumber, "Yes comment"); tbl.setString("lot_reference", rowNumber, "lot:234-5937"); Performance.insertSecurityValueDetails(tbl); OConsole.oprint("done!"); } }

### `deletePortfolioHistoricalData`

```java
public static OLF_RETURN_CODE deletePortfolioHistoricalData(int eod_begin_date, int eod_end_date, int portfolio_id) throws OException
```

This method deletes the performance measurement portfolio historical data from start date to end date. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Requires security privilege SAVE_PERFORMANCE_MEASUREMENT_SEC_VALUES (39130).

**Parameters**
- eod_begin_date - The start date for portfolio historical data deletion
- eod_end_date - The end date for portfolio historical data deletion
- portfolio_id - The portfolio id to delete.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException

**AvsFunction:** PERF_DeletePortfolioHistoricalData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DeletePortfolioHistoricalDataTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Delete Portfolio Historical Data Test Begin!"); int start_date = 43367; int end_date = 43367; int portfolio_id = 20067; Performance.deletePortfolioHistoricalData(start_date, end_date, portfolio_id); OConsole.oprint("Delete Portfolio Historical Data Test End!"); // Cleanup elided } }

### `getSecurityValueDetailsByPortfolioAndEodDates`

```java
public static OLF_RETURN_CODE getSecurityValueDetailsByPortfolioAndEodDates(int portfolio_id, int start_date, int end_date, Table sec_value_details) throws OException
```

Get the table of perf_sec_value_detail within selected end of date range and specified portfolio id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_id - portfolio id
- start_date - start eod date
- end_date - end eod date
- sec_value_details - Table for output of security value details

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid

**AvsFunction:** PERF_GetSecurityValueDetailsByPortfolioAndEodDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityValueDetailsEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur security value details test!"); Table secValDetail_table = null; try { secValDetail_table = Table.tableNew(); int portfolio_id = 20026; // DEBT int start_date = 43099; // 01-Jan-18 int end_date = 43130; // 01-Feb-18 // get security value details from perf_sec_value_detail table by portfolio and eod dates Performance.getSecurityValueDetailsByPortfolioAndEodDates(portfolio_id, start_date, end_date, secValDetail_table); secValDetail_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (secValDetail_table != null) { secValDetail_table.destroy(); } } } }

### `getFXRatesByDateRange`

```java
public static OLF_RETURN_CODE getFXRatesByDateRange(int start_date, int end_date, Table fx_rates) throws OException
```

Get all fx rates within start and end dates MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- start_date - Start date for query range
- end_date - End date for query range
- fx_rates - Results of query are returned in this table

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException

**AvsFunction:** PERF_GetFXRatesByDateRange

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); Performance.getFXRatesByDateRange(12345, 23456, tbl); OConsole.oprint("done!"); } }

### `getSecurityValuesByPortfolioAndEodDates`

```java
public static OLF_RETURN_CODE getSecurityValuesByPortfolioAndEodDates(int portfolio_id, int start_date, int end_date, Table sec_values) throws OException
```

Get the table of perf_sec_values within selected end of date range and specified portfolio id MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- portfolio_id - portfolio id
- start_date - start eod date
- end_date - end eod date
- sec_values - Table for output of security values

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid

**AvsFunction:** PERF_GetSecurityValuesByPortfolioAndEodDates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityValuesEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur security values test!"); Table secVal_table = null; try { secVal_table = Table.tableNew(); int portfolio_id = 20026; // DEBT int start_date = 43099; // 01-Jan-18 int end_date = 43130; // 01-Feb-18 // get security values from perf_sec_values table by portfolio and eod dates Performance.getSecurityValuesByPortfolioAndEodDates(portfolio_id, start_date, end_date, secVal_table); secVal_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (secVal_table != null) { secVal_table.destroy(); } } } }

### `getSecurityDefinitionByIds`

```java
public static OLF_RETURN_CODE getSecurityDefinitionByIds( Table security_ids, Table security_definitions) throws OException
```

Get the table of perf_sec_defn with specified security ids MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- security_ids - Table contains the unique security id
- security_definitions - Table for output of security definitions

**Returns:** OLF_RETURN_SUCCEED or an OLF_RETURN_CODE failure.

**Throws**
- OException - OException can be thrown for database access errors or for a table passed in that is not valid.

**AvsFunction:** PERF_GetSecurityDefinitionByIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityDefinitionsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur perf security definitions test!"); Table sec_ids = null; Table sec_definitions = null; try { Table sec_ids = Table.tableNew(); Table sec_definitions = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 2200); // AAPL rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Performance.getSecurityDefinitionByIds(sec_ids, sec_definitions); sec_definitions.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (sec_ids != null) { sec_ids.destroy(); } if (sec_definitions != null) { sec_definitions.destroy(); } } } }

### `getPortfolioProcessLog`

```java
public static OLF_RETURN_CODE getPortfolioProcessLog(int eod_date, int portfolio, Table process_log_table) throws OException
```

Retrieve performance process log for the given date and portfolio. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- eod_date - EOD date
- portfolio - Portfolio ID
- process_log_table - Table for output

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code..

**Throws**
- OException

**AvsFunction:** PERF_GetPortfolioProcessLog

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); Performance.getPortfolioProcessLog(12345, 23456, tbl); OConsole.oprint("done!"); } }

### `setProcessLogValidationStatus`

```java
public static OLF_RETURN_CODE setProcessLogValidationStatus(int eod_date, PERF_PROCESS_RUN_TYPE perf_run_type, int perf_run_target, PERF_PROCESS_VALIDATION_STATUS validation_status) throws OException
```

This will update the validation_status in the perf_process_log table if the record exists for the date, run_type and run_target specified. If record does not exist it will insert a new record with the values passed and the process_status will be set to PERF_PROCESS_SUCCEEDED. If the validation_status parameter is unknown or error all records with a date greater than the date parameter will have their validation_status set to unknown. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- eod_date - The valuation date.
- perf_run_type - The run type.
- perf_run_target - The run target.
- validation_status - The validation status.

**Returns:** An OLF_RETURN_CODE, either OLF_RETURN_SUCCEED or a failure code.

**Throws**
- OException - Exceptions can be thrown on database access errors.

**AvsFunction:** PERF_SetProcessLogValidationStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestSetProcessLogValidationStatus implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Starting TestSetProcessLogValidationStatus."); // Set the validation status to validated for // the portfolio 20026 on the julian date 43099 int portfolioId = 20026; int eodDate = 43099; Performance.setProcessLogValidationStatus( eodDate, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_PORTFOLIO, portfolioId, PERF_PROCESS_VALIDATION_STATUS.PERF_PROCESS_VALIDATION_STATUS_VALIDATED); OConsole.oprint("done!"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table new_sec_ins; new_sec_ins = Performance.findNewSecurityDefn(); retval = Performance.insertSecurityDefn(new_sec_ins); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Definitions\n"); new_sec_ins.destroy(); Util.exitFail(); } new_sec_ins.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table pfolio_list, new_sec_tran; today = OCalendar.today(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); Performance.deleteSecurityTranLog(today, pfolio_id); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); Performance.insertSecurityTranLog(new_sec_tran); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, pfolio_id; Table pfolio_list, new_sec_tran, perf_results = Util.NULL_TABLE, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); Performance.deleteSecurityTranLog(today, pfolio_id); new_sec_tran = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); Performance.insertSecurityTranLog(new_sec_tran); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; config = Performance.createDefaultConfigTable(); today = OCalendar.today(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config, "sim_name"); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table, 0); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table portfolios, out_table, config_table; portfolios = Table.tableNew(); out_table = Table.tableNew(); config_table = Performance.createDefaultConfigTable(); portfolios.addCol("start_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("end_date", COL_TYPE_ENUM.COL_INT); portfolios.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); portfolios.addNumRows(3); portfolios.setInt("start_date", 1, 38347); portfolios.setInt("end_date", 1, 38381); portfolios.setInt("portfolio_id", 1, 20038); portfolios.setInt("start_date", 2, 38347); portfolios.setInt("end_date", 2, 38381); portfolios.setInt("portfolio_id", 2, 20039); portfolios.setInt("start_date", 3, 38347); portfolios.setInt("end_date", 3, 38381); portfolios.setInt("portfolio_id", 3, 20040); Performance.calcReturns(portfolios, Util.NULL_TABLE, 0.0, config_table, out_table, 0, Util.NULL_TABLE); portfolios.destroy(); out_table.destroy(); config_table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table new_dim_sec = Util.NULL_TABLE; int retval = 0; //Create the table to store security definition attributes new_dim_sec = Performance.createSecurityDefnAttribTable(); //populate table with the appropriate values //... Performance.insertSecurityDefnAttrib(new_dim_sec); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, retval, today; Table pfolio_list, perf_results, new_sec_tran, new_sec_tran_cflow, config, sec_values; String pfolio_name; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, price_method, today; Table sec_prices, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); price_method = config.getInt("MarketPriceMethod", 1); if (price_method != PERF_PRICE_METHOD.PERF_PRICE_METHOD_EXTERNAL.toInt()){ sec_prices = Performance.findNewSecurityPrices(today, config); if (sec_prices.getNumRows() <= 0){ OConsole.oprint("ERROR: Unable to Find New Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.deleteSecurityPrices(today); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices\n"); sec_prices.destroy(); Util.exitFail(); } sec_prices.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, retval; Table sec_prices, config; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); sec_prices = Performance.findNewSecurityPrices(today, config); retval = Performance.updateSecurityPrices(sec_prices); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, prior_date, num_rows; String sql_str, where_str; Table curr_sec_values, prior_sec_values, prior_tran_log, output_sec_curr, sec_results; // Compute the Rate of Return between the two days // Start by getting the prior security values today = OCalendar.today(); prior_date = OCalendar.getLgbd(today); sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, " + " perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn" + " where eod_date = '" + OCalendar.formatJdForDbAccess(today) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; curr_sec_values = Table.tableNew(); try { DBaseTable.execISql(curr_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); Util.exitFail(); } sql_str = "select portfolio_id, perf_sec_values.security_id, perf_sec_defn.security_name, perf_sec_values.currency, " + "perf_sec_values.market_value, perf_sec_values.base_market_value, perf_sec_defn.security_type, perf_sec_values.position, perf_sec_values.fx_rate " + " from perf_sec_values, perf_sec_defn " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and perf_sec_values.security_id = perf_sec_defn.security_id"; prior_sec_values = Table.tableNew(); try { DBaseTable.execISql(prior_sec_values, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); Util.exitFail(); } sql_str = "select perf_sec_tran_log.src_security_id, perf_sec_tran_log.position, " + " perf_sec_tran_log.currency,perf_sec_tran_log.portfolio_id" + " from perf_sec_tran_log " + " where eod_date = '" + OCalendar.formatJdForDbAccess(prior_date) + "'" + " and entry_type >= 0"; prior_tran_log = Table.tableNew(); try { DBaseTable.execISql(prior_tran_log, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); curr_sec_values.destroy(); prior_sec_values.destroy(); prior_tran_log.destroy(); Util.exitFail(); } // Portfolio, Security, Currency output_sec_curr = Table.tableNew(); output_sec_curr.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_id", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("security_name", COL_TYPE_ENUM.COL_STRING); output_sec_curr.addCol("currency", COL_TYPE_ENUM.COL_INT); output_sec_curr.addCol("begin_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("cash_position", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("begin_market_cash", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("end_market_value", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.addCol("rate_of_return", COL_TYPE_ENUM.COL_DOUBLE); output_sec_curr.setColFormatAsRef("portfolio_id", SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); output_sec_curr.setColFormatAsRef("currency", SHM_USR_TABLES_ENUM.CURRENCY_TABLE); output_sec_curr.setColFormatAsNotnlAcct("begin_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("cash_position", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsNotnlAcct("end_market_value", Util.NOTNL_WIDTH, Util.NOTNL_PREC, COL_FORMAT_BASE_ENUM.BASE_NONE.toInt()); output_sec_curr.setColFormatAsRate("rate_of_return", Util.RATE_WIDTH, Util.RATE_PREC); where_str = "security_type NE " + TOOLSET_ENUM.CASH_TOOLSET; output_sec_curr.select(curr_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); output_sec_curr.select(prior_sec_values, "DISTINCT, portfolio_id, security_id, security_name, currency", where_str); where_str = "portfolio_id EQ $portfolio_id AND security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_sec_values, "SUM, market_value(begin_market_value)", where_str); output_sec_curr.select(curr_sec_values, "SUM, market_value(end_market_value)", where_str); where_str = "portfolio_id EQ $portfolio_id AND src_security_id EQ $security_id AND currency EQ $currency"; output_sec_curr.select(prior_tran_log, "SUM, position(cash_position)", where_str); output_sec_curr.mathSubCol("end_market_value", "begin_market_value", "rate_of_return"); output_sec_curr.mathSubCol("rate_of_return", "cash_position", "rate_of_return"); output_sec_curr.mathMultColConst("cash_position", 1.0, "begin_market_cash"); output_sec_curr.mathAddCol("begin_market_cash", "begin_market_value", "begin_market_cash"); output_sec_curr.mathDivCol("rate_of_return", "begin_market_cash", "rate_of_return"); output_sec_curr.delCol("begin_market_cash"); sec_results = Performance.createSecurityResultsTable(); sec_results.select(output_sec_curr, "portfolio_id, security_id, currency, rate_of_return(value)", "security_id GT 0"); num_rows = sec_results.getNumRows(); for (int x = 1; x <= num_rows; x++){ sec_results.setDateTimeByParts("eff_start_date", x, today, 0); } Performance.insertSecurityResults(sec_results); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, pfolio_id, today; String pfolio_name; Table pfolio_list, config, perf_results, new_sec_tran, new_sec_tran_cflow, sec_values; config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); today = OCalendar.today(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sec_values; int retval; sec_values = Performance.createSecurityValuesTable(); // Fill in the table with some data retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Cannot Insert Security Values\n"); } sec_values.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table sec_prices, csv_import, sec_defn, sec_values, argt = Util.NULL_TABLE; String file_name; int retval, num_rows, today; // Get the Import File Name if (argt.getColNum("import_file_name") <= 0){ OConsole.oprint("ERROR: Invalid Argument Table.\n"); Util.exitFail(); } file_name = argt.getString("import_file_name", 1); // Current Date today = OCalendar.today(); // Import the data file csv_import = Table.tableNew("Import File"); csv_import.addCol("security_name", COL_TYPE_ENUM.COL_STRING); csv_import.addCol("currency", COL_TYPE_ENUM.COL_STRING); csv_import.addCol("security_price", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("security_value", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); csv_import.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); csv_import.inputFromCSVFile(file_name); if (csv_import.getNumRows() <= 0){ OConsole.oprint("ERROR: Empty of Invalid File: " + file_name + "\n"); csv_import.destroy(); Util.exitFail(); } csv_import.addCol("currency_id", COL_TYPE_ENUM.COL_INT); for (int x = 1; x <= csv_import.getNumRows(); x++){ csv_import.setInt("currency_id", x, Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, csv_import.getString("currency", x))); } sec_prices = Performance.createSecurityPricesTable(); sec_defn = Table.tableNew("Security Defn"); try { DBaseTable.loadFromDbWithSQL(sec_defn, "security_id, security_name", "perf_sec_defn", "int_ext = 1"); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } csv_import.select(sec_defn, "security_id", "security_name EQ $security_name"); sec_prices.select(csv_import, "DISTINCT, security_id", "security_id GT 0"); sec_prices.select(csv_import, "security_price(market_price), currency_id(currency)", "security_id EQ $security_id"); for (int x = 1; x <= sec_prices.getNumRows(); x++){ sec_prices.setDateTimeByParts("eod_date", x, today, 0); } retval = Performance.insertSecurityPrices(sec_prices); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Prices.\n"); sec_prices.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } // Import the security values sec_values = Performance.createSecurityValuesTable(); sec_values.select(csv_import, "DISTINCT, security_id", "security_id GT 0"); sec_values.select(csv_import, "position, security_value(market_value), fx_rate, currency_id(currency)", "security_id EQ $security_id"); sec_values.mathMultCol("market_value", "fx_rate", "base_market_value"); sec_values.setColValInt("portfolio_id", -1); for (int x = 1; x <= sec_values.getNumRows(); x++){ sec_values.setDateTimeByParts("eod_date", x, today, 0); } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values.\n"); sec_prices.destroy(); sec_values.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitFail(); } sec_values.destroy(); sec_prices.destroy(); csv_import.destroy(); sec_defn.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table sec_defn; Table argt = Util.NULL_TABLE; if (argt.getColNum("security_name") <= 0){ OConsole.oprint("ERROR: Invalid Argument Table\n"); Util.exitFail(); } sec_defn = Performance.createSecurityDefnTable(); sec_defn.addRow(); // Finish settinp up the table for the external security, most stuff n/a for // external securities sec_defn.setString("security_name",1, argt.getString("security_name", 1)); sec_defn.setInt("int_ext", 1, 1); sec_defn.setInt("security_type", 1, 1001); sec_defn.setInt("deal_tracking_num", 1, -1); retval = Performance.insertSecurityDefn(sec_defn); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Defn\n"); sec_defn.destroy(); Util.exitFail(); } sec_defn.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table perf_sec_defn_attrib_tbl; perf_sec_defn_attrib_tbl = Performance.createSecurityDefnAttribTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, recast_start_date, recast_end_date; int retval, num_trans, today; Table tran_log, sec_values, perf_config, tran_list, argt = Util.NULL_TABLE; if (argt.getNumRows() <= 0){ Util.exitFail(); } today = OCalendar.today(); tran_list = argt.getTable("tran_nums", 1); num_trans = tran_list.getNumRows(); if (num_trans <= 0){ OConsole.oprint("ERROR: No Transaction Numbers Specified!\n"); Util.exitFail(); } recast_start_date = argt.getInt("start_date", 1); if (recast_start_date <= 0){ OConsole.oprint("ERROR: Invalid Recast Start Date Specified: " + recast_start_date + "\n"); Util.exitFail(); } recast_end_date = argt.getInt("end_date", 1); if ((recast_end_date <= 0) || (recast_end_date < recast_start_date)){ OConsole.oprint("ERROR: Invalid Recast End Date Specified: " + recast_end_date + "\n"); Util.exitFail(); } // If I am running more than 1, do a batch log if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); } perf_config = Performance.createDefaultConfigTable(); for (int y = 1; y <= num_trans; y++){ tran_num = tran_list.getInt("tran_num", y); for (int x = recast_start_date; x <= recast_end_date; x = OCalendar.getNgbd(x)){ Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_IN_PROGRESS.toInt()); tran_log = Performance.regenTranLogForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityTranLogForTran(x, tran_num); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityTranLog(tran_log); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Tran Log Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } sec_values = Performance.regenSecurityValuesForTran(x, tran_num, perf_config); retval = Performance.deleteSecurityValuesForSecurity(x, sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Delete Old Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ tran_log.destroy(); sec_values.destroy(); OConsole.oprint("ERROR: Failed To Insert New Security Values Entries\n"); Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_FAILED.toInt()); break; } Performance.insertProcessLogEntry(x, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_DEAL_RECAST.toInt(), tran_num, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); tran_log.destroy(); sec_values.destroy(); } } if (num_trans > 1){ Performance.insertProcessLogEntry(today, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_BATCH_DEAL_RECAST.toInt(), -1, PERF_PROCESS_STATUS.PERF_PROCESS_SUCCEEDED.toInt()); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today, lgbd, recast_start, recast_end, retval, tran_num, amended_trans=0, row; String start_str, end_str; Table ask_table, amended_deals, tran_list = Util.NULL_TABLE, tmp_table, argt = Util.NULL_TABLE; today = OCalendar.today(); lgbd = OCalendar.getLgbd(today); recast_start = lgbd; recast_end = lgbd; start_str = OCalendar.formatDateInt(recast_start); end_str = OCalendar.formatDateInt(recast_end); amended_deals = Performance.findAmendedDeals(today); if (amended_deals.getNumRows() > 0){ amended_trans = 1; } ask_table = Table.tableNew("Arguments"); if (amended_trans == 0){ Ask.setTextEdit(ask_table, "Transaction Number", "0", ASK_TEXT_DATA_TYPES.ASK_INT, "Enter Transaction Numner", 1); } else { Ask.setAvsTable(ask_table, amended_deals, "Transaction Numbers", 1, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 1); } Ask.setTextEdit(ask_table, "Recast Start Date", start_str, ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter Recast Start Date", 1); Ask.setTextEdit(ask_table, "Recast End Date", end_str, ASK_TEXT_DATA_TYPES.ASK_DATE, "Enter Recast End Date", 1); retval = Ask.viewTable(ask_table, "Performance Measurement Recast", "Performane Measurement Recast"); if (retval == 1){ tran_num = 0; if (amended_trans == 0){ tran_num = Str.strToInt(ask_table.getTable("return_value", 1).getString("return_value", 1)); } else { tmp_table = ask_table.getTable("return_value", 1); tran_list = Table.tableNew(); tran_list.select(tmp_table, "return_value(tran_num)", "return_value GT 0"); } recast_start = OCalendar.parseString(ask_table.getTable("return_value", 2).getString("return_value", 1)); recast_end = OCalendar.parseString(ask_table.getTable("return_value", 3).getString("return_value", 1)); if (recast_end <= 0){ Util.exitFail(); } if (recast_start <= 0){ Util.exitFail(); } if (recast_start > recast_end){ Util.exitFail(); } if ((amended_trans == 0) && (tran_num == 0)){ Util.exitFail(); } argt.addCol("tran_nums", COL_TYPE_ENUM.COL_TABLE); argt.addCol("start_date", COL_TYPE_ENUM.COL_INT); argt.addCol("end_date", COL_TYPE_ENUM.COL_INT); argt.addRow(); argt.setInt("start_date", 1, recast_start); argt.setInt("end_date", 1, recast_end); if (amended_trans == 0){ tran_list = Table.tableNew("Tran List"); tran_list.addCol("tran_num", COL_TYPE_ENUM.COL_INT); tran_list.addRow(); tran_list.setInt(1, 1, tran_num); } argt.setTable("tran_nums", 1, tran_list); if (tran_list.getNumRows() <= 0){ Util.exitFail(); } } Util.exitSucceed(); } }
```

```java
package standard.process; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id; String pfolio_name; int today; int retval; Table config; Table perf_results; Table new_sec_tran; Table new_sec_tran_cflow; Table sec_values; Table sec_value_detail; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today today = OCalendar.today(); retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Cashflows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); // Compute and insert the balances retval = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Compute Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); sec_value_detail.destroy(); continue; } retval = Performance.insertSecurityValues(sec_values, sec_value_detail); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); sec_value_detail.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); perf_results.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int pfolio_id, retval, today; Table pfolio_list, perf_results, new_sec_tran, new_sec_tran_cflow, config, sec_values; String pfolio_name; today = OCalendar.today(); config = Performance.createDefaultConfigTable(); pfolio_list = Table.tableNew(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (OException exception){ OConsole.oprint("ExecISql failed."); pfolio_list.destroy(); Util.exitFail(); } for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); // Purge Existing entries for today retval = Performance.deleteSecurityTranLog(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Tran Log for Portfolio " + pfolio_name + "\n"); continue; } retval = Performance.deleteSecurityValues(today, pfolio_id); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Delete Old Security Values for Portfolio " + pfolio_name + "\n"); continue; } // Computing Results needed perf_results = Performance.computeSecurityResults(today, pfolio_id, config); new_sec_tran = Performance.findNewSecurityTran(today, pfolio_id); new_sec_tran_cflow = Performance.findNewSecurityTranCflows(today, pfolio_id, perf_results, config); // Insert the Transactions and Casfhlows into the Transaction Log retval = Performance.insertSecurityTranLog(new_sec_tran); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Log for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } retval = Performance.insertSecurityTranLog(new_sec_tran_cflow); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert New Security Tran Cflows for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); continue; } // Compute and insert the balances sec_values = Performance.computeSecurityValues(today, pfolio_id, perf_results, new_sec_tran_cflow, config); retval = Performance.insertSecurityValues(sec_values); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("ERROR: Failed to Insert Security Values for Portfolio " + pfolio_name + "\n"); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); perf_results.destroy(); sec_values.destroy(); continue; } new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table pfolio_list; int pfolio_id = 0; String pfolio_name; int today = 0; int prior_extraction_date; int tran_num_query_id; int retval; Table config; Table perf_results = null; Table new_sec_tran = null; Table new_sec_tran_cflow = null; Table sec_values = null; Table sec_value_detail = null; pfolio_list = Table.tableNew(); config = Performance.createDefaultConfigTable(); try { DBaseTable.execISql(pfolio_list, "select portfolio_id from perf_portfolio"); } catch (Exception e){ pfolio_list.destroy(); Util.exitFail("ExecISql failed, " + e.toString()); } try { for (int x = 1; x <= pfolio_list.getNumRows(); x++){ pfolio_id = pfolio_list.getInt(1, x); pfolio_name = Table.formatRefInt(pfolio_id, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); today = OCalendar.today(); prior_extraction_date = Performance.getPriorEodDate(pfolio_id, today); tran_num_query_id = Performance.generateTranNumQueryId(today, pfolio_id); // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); // Compute simulation results for the given configuration perf_results = Performance.computeSecurityResults(today, config, tran_num_query_id); // Obtain security transactions new_sec_tran = Table.tableNew("new deal tran log"); Performance.findNewSecurityTran(prior_extraction_date, today, tran_num_query_id, new_sec_tran); // Obtain security cash flows new_sec_tran_cflow = Table.tableNew("new cash flow tran log"); Performance.findNewSecurityTranCflows(prior_extraction_date, today, new_sec_tran, perf_results, config, new_sec_tran_cflow); // Compute security market values sec_values = Table.tableNew("sec value table"); sec_value_detail = Table.tableNew("sec value table detail"); Performance.computeSecurityValues(today, perf_results, new_sec_tran_cflow, config, sec_values, sec_value_detail); // Save Performance data to database Performance.insertSecurityTranLog(new_sec_tran); Performance.insertSecurityTranLog(new_sec_tran_cflow); Performance.insertSecurityValues(sec_values, sec_value_detail); perf_results.destroy(); new_sec_tran.destroy(); new_sec_tran_cflow.destroy(); sec_values.destroy(); sec_value_detail.destroy(); } } catch (Exception e) { if (today > 0 && pfolio_id > 0) { // Purge existing entries for today Performance.deleteSecurityTranLog(today, pfolio_id); Performance.deleteSecurityValues(today, pfolio_id); } if (perf_results != null) { perf_results.destroy(); } if (new_sec_tran != null) { new_sec_tran.destroy(); } if (new_sec_tran_cflow != null) { new_sec_tran_cflow.destroy(); } if (sec_values != null) { sec_values.destroy(); } if (sec_value_detail != null) { sec_value_detail.destroy(); } Util.exitFail("Error: Performance extraction failed, " + e.toString()); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityTypesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf security types test!"); Table new_sec_types = Table.tableNew(); new_sec_types.addCol("type_id", COL_TYPE_ENUM.COL_INT); new_sec_types.addCol("type_name", COL_TYPE_ENUM.COL_STRING); int rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 1"); rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 2"); Performance.insertSecurityTypes(new_sec_types); Table sec_types = Table.tableNew("security_types"); Performance.getSecurityTypes(sec_types); sec_types.viewTableForDebugging(); // Cleanup elided } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityTypesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf security types test!"); Table new_sec_types = Table.tableNew(); new_sec_types.addCol("type_id", COL_TYPE_ENUM.COL_INT); new_sec_types.addCol("type_name", COL_TYPE_ENUM.COL_STRING); int rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 1"); rowNumber = new_sec_types.addRow(); new_sec_types.setInt("type_id", rowNumber, -1); new_sec_types.setString("type_name", rowNumber, "external type 2"); Performance.insertSecurityTypes(new_sec_types); Table sec_types = Table.tableNew(); Performance.getSecurityTypes(sec_types); sec_types.viewTableForDebugging(); // Cleanup elided } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class PortfolioDefsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf portfolio definitions test!"); Table new_portfolio_defs = Table.tableNew(); new_portfolio_defs.addCol("perf_portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("portfolio_name", COL_TYPE_ENUM.COL_STRING); new_portfolio_defs.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); new_portfolio_defs.addCol("is_active", COL_TYPE_ENUM.COL_INT); int rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 23"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23023); new_portfolio_defs.setInt("is_active", rowNumber, 1); rowNumber = new_portfolio_defs.addRow(); new_portfolio_defs.setInt("perf_portfolio_id", rowNumber, -1); new_portfolio_defs.setString("portfolio_name", rowNumber, "external portfolio 12"); new_portfolio_defs.setInt("portfolio_id", rowNumber, 23012); new_portfolio_defs.setInt("is_active", rowNumber, 0); Performance.insertPortfolioDefinitions(new_portfolio_defs); Table portfolio_defs = Table.tableNew(); Performance.getPortfolioDefinitions(portfolio_defs); portfolio_defs.viewTableForDebugging(); // Cleanup elided } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CurrenciesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf currency test!"); Table new_currencies = Table.tableNew(); new_currencies.addCol("currency_name", COL_TYPE_ENUM.COL_STRING); new_currencies.addCol("currency_id", COL_TYPE_ENUM.COL_INT); int rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "USD"); new_currencies.setInt("currency_id", rowNumber, 0); rowNumber = new_currencies.addRow(); new_currencies.setString("currency_name", rowNumber, "DMC"); new_currencies.setInt("currency_id",", rowNumber, -1); Performance.insertCurrencies(new_currencies); Table currencies = Table.tableNew(); Performance.getCurrencies(currencies); currencies.viewTableForDebugging(); // Cleanup elided } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExchangeRatesTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("jpm perf exchange rates test!"); Table fx_rates = Table.tableNew(); fx_rates.addCol("eod_date", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("to_currency_id", COL_TYPE_ENUM.COL_INT); fx_rates.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); int rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 0); fx_rates.setInt("to_currency_id", rowNumber, 1); fx_rates.setDouble("fx_rate", rowNumber, 3.45); rowNumber = fx_rates.addRow(); fx_rates.setInt("eod_date", rowNumber, 12345); fx_rates.setInt("currency_id", rowNumber, 1); fx_rates.setInt("to_currency_id", rowNumber, 2); fx_rates.setDouble("fx_rate", rowNumber, 4.45); Performance.updateExchangeRates(fx_rates); Table savedExchangeRates = Table.tableNew(); Performance.getExchangeRates(savedExchangeRates); savedExchangeRates.viewTableForDebugging(); // Cleanup elided } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityPriceTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur perf security prices test!"); Table sec_dates = Table.tableNew(); sec_dates.addCol("eod_date", COL_TYPE_ENUM.COL_INT); sec_dates.addCol("security_id", COL_TYPE_ENUM.COL_INT); int rowNumber = sec_dates.addRow(); sec_dates.setInt("eod_date", rowNumber, 43311); // 1-Aug-18 sec_dates.setInt("security_id", rowNumber, 1567); // MSFT rowNumber = sec_dates.addRow(); sec_dates.setInt("eod_date", rowNumber, 43313); // 3-Aug-18 sec_dates.setInt("security_id", rowNumber, 1027); // AIG Table sec_ids = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1567); // MSFT rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Table sec_prices = Table.tableNew(); Performance.getSecurityPricesByDateRange(sec_dates, sec_ids, sec_prices); sec_prices.viewTableForDebugging(); // Cleanup elided } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowEntryTypeTest implements IScript { public void execute(IContainerContext context) throws OException { Table entry_type_table = null, db_table = null; OConsole.oprint("findur perf entry type test!"); try { entry_type_table = Table.tableNew(); entry_type_table.addCol("id_number", COL_TYPE_ENUM.COL_INT); entry_type_table.addCol("name", COL_TYPE_ENUM.COL_STRING); int rowNumber = entry_type_table.addRow(); entry_type_table.setInt("id_number", rowNumber, -1); entry_type_table.setString("name", rowNumber, "Transaction Proceeds"); // insert to perf_entry_type table Performance.insertCashFlowEntryTypes(entry_type_table); // read the perf_entry_type table from database db_table = Table.tableNew(); DBaseTable.execISql( db_table, "select * from perf_entry_type"); db_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (db_table != null) { db_table.destroy(); } if (entry_type_table != null) { entry_type_table.destroy(); } } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityDefinitionsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("security definitions test!"); Table sec_ids = Table.tableNew(); Table sec_definitions = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); // Example assumes that 2200 exists for APPL and 1027 for AIG. sec_ids.setInt("security_id", rowNumber, 2200); // AAPL rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Performance.getSecurityDefinitionByIds(sec_ids, sec_definitions); sec_definitions.setString("benchmark_description", 1, "updated description for AAPL"); sec_definitions.setString("benchmark_description", 2, "updated description" for AIG"); Performance.updateSecurityDefinitions(sec_definitions); // Cleanup elided } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and eod dates Performance.getCashFlowsByPortfolioAndEodDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsActivityDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and activity dates Performance.getCashFlowsByPortfolioAndActivityDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class cashFlowsValueDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur cash flow test!"); Table cashflow_table = null; try { cashflow_table = Table.tableNew(); int portfolio_id = 20067; // OLF-BANK int start_date = 41358; // 27-Mar-13 int end_date = 41358; // 27-Mar-13 // get cash flows from perf_sec_tran_log table by portfolio and value dates Performance.getCashFlowsByPortfolioAndValueDates(portfolio_id, start_date, end_date, cashflow_table); cashflow_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (cashflow_table != null) { cashflow_table.destroy(); } } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("benchmark_sec_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("child_sec_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("child_sec_weight", COL_TYPE_ENUM.COL_DOUBLE); int rowNumber = tbl.addRow(); tbl.setInt("benchmark_sec_id", rowNumber, 1234); tbl.setInt("child_sec_id", rowNumber, 5678); tbl.setDouble("child_sec_weight", rowNumber, 66.66667); rowNumber = tbl.addRow(); tbl.setInt("benchmark_sec_id", rowNumber, 1234); tbl.setInt("child_sec_id", rowNumber, 6789); tbl.setDouble("child_sec_weight", rowNumber, 33.33333); Performance.updateCompositeWeights(tbl); OConsole.oprint("done!"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("association_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("primary_benchmark", COL_TYPE_ENUM.COL_INT); tbl.addCol("risk_free", COL_TYPE_ENUM.COL_INT); int rowNumber = tbl.addRow(); tbl.setInt("association_id", rowNumber, 0); tbl.setInt("portfolio_id", rowNumber, 123); tbl.setInt("benchmark_id", rowNumber, 345); tbl.setInt("primary_benchmark", rowNumber, 1); tbl.setInt("risk_free", rowNumber, 1); rowNumber = tbl.addRow(); tbl.setInt("association_id", rowNumber, 0); tbl.setInt("portfolio_id", rowNumber, 456); tbl.setInt("benchmark_id", rowNumber, 789); tbl.setInt("primary_benchmark", rowNumber, 0); tbl.setInt("risk_free", rowNumber, 1); Performance.updateBenchmarkPortfolioAssociation(tbl); OConsole.oprint("done!"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); tbl.addCol("eod_date", COL_TYPE_ENUM.COL_INT); tbl.addCol("security_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("security_type", COL_TYPE_ENUM.COL_INT); tbl.addCol("src_security_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("deal_tracking_num", COL_TYPE_ENUM.COL_INT); tbl.addCol("param_seq_num", COL_TYPE_ENUM.COL_INT); tbl.addCol("position", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("market_value", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("base_market_value", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("fx_rate", COL_TYPE_ENUM.COL_DOUBLE); tbl.addCol("currency", COL_TYPE_ENUM.COL_INT); tbl.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); tbl.addCol("psv_comments", COL_TYPE_ENUM.COL_STRING); tbl.addCol("lot_reference", COL_TYPE_ENUM.COL_STRING); int rowNumber = tbl.addRow(); tbl.setInt("eod_date", rowNumber, 123456); tbl.setInt("security_id", rowNumber, 5678); tbl.setInt("security_type", rowNumber, 1234); tbl.setInt("src_security_id", rowNumber, 5678); tbl.setInt("deal_tracking_num", rowNumber, 1234); tbl.setInt("param_seq_num", rowNumber, 0); tbl.setDouble("position", rowNumber, 66.66667); tbl.setDouble("market_value", rowNumber, 111111.00); tbl.setDouble("base_market_value", rowNumber, 222222.00); tbl.setDouble("fx_rate", rowNumber, 2.0); tbl.setInt("currency", rowNumber, 1234); tbl.setInt("portfolio_id", rowNumber, 5678); tbl.setString("psv_comments", rowNumber, "No comment"); tbl.setString("lot_reference", rowNumber, "lot:123-345"); rowNumber = tbl.addRow(); tbl.setInt("eod_date", rowNumber, 123456); tbl.setInt("security_id", rowNumber, 5678); tbl.setInt("security_type", rowNumber, 1234); tbl.setInt("src_security_id", rowNumber, 5678); tbl.setInt("deal_tracking_num", rowNumber, 1234); tbl.setInt("param_seq_num", rowNumber, 1); tbl.setDouble("position", rowNumber, 34.1); tbl.setDouble("market_value", rowNumber, 22222.00); tbl.setDouble("base_market_value", rowNumber, 222220.00); tbl.setDouble("fx_rate", rowNumber, 10.0); tbl.setInt("currency", rowNumber, 1234); tbl.setInt("portfolio_id", rowNumber, 5678); tbl.setString("psv_comments", rowNumber, "Yes comment"); tbl.setString("lot_reference", rowNumber, "lot:234-5937"); Performance.insertSecurityValueDetails(tbl); OConsole.oprint("done!"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DeletePortfolioHistoricalDataTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Delete Portfolio Historical Data Test Begin!"); int start_date = 43367; int end_date = 43367; int portfolio_id = 20067; Performance.deletePortfolioHistoricalData(start_date, end_date, portfolio_id); OConsole.oprint("Delete Portfolio Historical Data Test End!"); // Cleanup elided } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SecurityValueDetailsEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur security value details test!"); Table secValDetail_table = null; try { secValDetail_table = Table.tableNew(); int portfolio_id = 20026; // DEBT int start_date = 43099; // 01-Jan-18 int end_date = 43130; // 01-Feb-18 // get security value details from perf_sec_value_detail table by portfolio and eod dates Performance.getSecurityValueDetailsByPortfolioAndEodDates(portfolio_id, start_date, end_date, secValDetail_table); secValDetail_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (secValDetail_table != null) { secValDetail_table.destroy(); } } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); Performance.getFXRatesByDateRange(12345, 23456, tbl); OConsole.oprint("done!"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityValuesEndOfDateTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur security values test!"); Table secVal_table = null; try { secVal_table = Table.tableNew(); int portfolio_id = 20026; // DEBT int start_date = 43099; // 01-Jan-18 int end_date = 43130; // 01-Feb-18 // get security values from perf_sec_values table by portfolio and eod dates Performance.getSecurityValuesByPortfolioAndEodDates(portfolio_id, start_date, end_date, secVal_table); secVal_table.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (secVal_table != null) { secVal_table.destroy(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class securityDefinitionsTest implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("findur perf security definitions test!"); Table sec_ids = null; Table sec_definitions = null; try { Table sec_ids = Table.tableNew(); Table sec_definitions = Table.tableNew(); sec_ids.addCol("security_id", COL_TYPE_ENUM.COL_INT); rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 2200); // AAPL rowNumber = sec_ids.addRow(); sec_ids.setInt("security_id", rowNumber, 1027); // AIG Performance.getSecurityDefinitionByIds(sec_ids, sec_definitions); sec_definitions.viewTableForDebugging(); } catch (OException ex) { throw new OException(ex.getMessage()); } finally { if (sec_ids != null) { sec_ids.destroy(); } if (sec_definitions != null) { sec_definitions.destroy(); } } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Test implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("test!"); Table tbl = Table.tableNew(); Performance.getPortfolioProcessLog(12345, 23456, tbl); OConsole.oprint("done!"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestSetProcessLogValidationStatus implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("Starting TestSetProcessLogValidationStatus."); // Set the validation status to validated for // the portfolio 20026 on the julian date 43099 int portfolioId = 20026; int eodDate = 43099; Performance.setProcessLogValidationStatus( eodDate, PERF_PROCESS_RUN_TYPE.PERF_RUN_TYPE_PORTFOLIO, portfolioId, PERF_PROCESS_VALIDATION_STATUS.PERF_PROCESS_VALIDATION_STATUS_VALIDATED); OConsole.oprint("done!"); } }
```

## Provenance

Embedded pages: `Performance.html`, `Performance_1.html`
