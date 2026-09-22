# Volatility

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Volatility extends java.lang.Object`

This class provides functionality for dealing with market volatilities

## Constructors

### `Volatility`

```java
public Volatility()
```

No description documented.

## Methods

### `optimizeParam`

```java
public static Table optimizeParam(int pxm_id, Table itbl) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParam`

```java
public static Table optimizeParam(int pxm_id, Table itbl, int max_iter) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -
- max_iter -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParam`

```java
public static Table optimizeParam(int pxm_id, Table itbl, int max_iter, double tol) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -
- max_iter -
- tol -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500, 0.0005); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParam`

```java
public static Table optimizeParam(int pxm_id, Table itbl, int max_iter, double tol, int strike_method) throws OException
```

This function calibrates requested model to match results of Black-Scholes model. Previously this function used TS strikes for calibration based on options. We added option to use break-even swap rate. This is consistent with market conventions and thus, break-even swap rate has been chosen to be default value MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id - int , pricing model id. Valid choices are Hull-White Tree and Clewlow-Strickland Tree for V53R2, and Hull-White Tree, Clewlow-Strickland Tree, Black-Karasinski and Ho-Lee for V60.
- itbl - Table , input table with deal templates. See calibration documentation on RiskWeb for more details.
- max_iter - int , 500 number of iterations for simulated annealing method
- tol - double , 0.0001 tolerate
- strike_method - int , 0. This argument specifies which strike method will be used for calibration based on caps. Defaut value 0 means that break-even swap rate will be used. Other valid value is 1 which means that TS strikes will be used (each caplet will be at the money). Note that this is a change from default behavior when TS strikes have been used at all times.

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParam

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500, 0.0005, 0); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `createOptimizationTable`

```java
public static Table createOptimizationTable(int pxm_id) throws OException
```

Creates an optimization table structure based on the specified option pricing model. This structure is suitable for storing the details of instruments that will be used in the calibration of the specified model. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id - An enumeration indicating the option pricing model. Those that are supported are: PRICING_MODEL_ENUM.hull_white OLD_PRICING_MODEL_ENUM.hull_white_25 OLD_PRICING_MODEL_ENUM.hull_white_50 OLD_PRICING_MODEL_ENUM.hull_white_100 OLD_PRICING_MODEL_ENUM.hull_white_400 OLD_PRICING_MODEL_ENUM.black_derman_toy_400 OLD_PRICING_MODEL_ENUM.black_derman_toy_100 OLD_PRICING_MODEL_ENUM.black_derman_toy_50 OLD_PRICING_MODEL_ENUM.black_derman_toy_25 OLD_PRICING_MODEL_ENUM.black_karasinski_400 OLD_PRICING_MODEL_ENUM.black_karasinski_100, OLD_PRICING_MODEL_ENUM.black_karasinski_50 OLD_PRICING_MODEL_ENUM.black_karasinski_25

**Throws**
- OException

**AvsFunction:** VOL_CreateOptimizationTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET + "," + TOOLSET_ENUM.SWAPTION_TOOLSET + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED; try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParamFixedAlpha`

```java
public static Table optimizeParamFixedAlpha(int pxm_id, Table itbl, double a) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -
- a -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParamFixedAlpha

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParamFixedAlpha`

```java
public static Table optimizeParamFixedAlpha(int pxm_id, Table itbl, double a, int max_iter) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -
- a -
- max_iter -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParamFixedAlpha

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParamFixedAlpha`

```java
public static Table optimizeParamFixedAlpha(int pxm_id, Table itbl, double a, int max_iter, double tol) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id -
- itbl -
- a -
- max_iter -
- tol -

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParamFixedAlpha

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500, 0.0005); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `optimizeParamFixedAlpha`

```java
public static Table optimizeParamFixedAlpha(int pxm_id, Table itbl, double a, int max_iter, double tol, int strike_method) throws OException
```

The function is used to calibrate pricing models which use "a-sigma" volatility. It calculates best-fit sigma given fixed parameter a. It returns a table with same structure as table returned by optimizeParam . The optimizeParamFixedAlpha function is a calibration function which will allow fixing mean-reversion rate and calculating best-fit volatility for this rate. This function is very similar to the optimizeParam , but it assumes volatility parameter "a" to be a fixed input, rather than one of variables. Prerequisites: must create optimization table using createOptimizationTable and populate it with valid optimization entries using addOptimizationIns . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pxm_id - int , pricing model id,
- itbl - Table , inputs table (result of createOptimizationTable and addOptimizationIns ),
- a - double , fixed mean reversion rate for "a-sigma" volatility,
- max_iter - int , 500 maximum number of iterations for simulated annealing,
- tol - double , 0.0001 tolerance,
- strike_method - int , 0 strikes to use for calibration instruments: 0 - break-even strike, 1 - at-the-money strikes

**Throws**
- OException

**AvsFunction:** VOL_OptimizeParamFixedAlpha

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500, 0.0005, 0); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `addOptimizationIns`

```java
public static int addOptimizationIns( Table itbl, int ins_num, int ts_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- itbl -
- ins_num -
- ts_id -

**Throws**
- OException

**AvsFunction:** VOL_AddOptimizationIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id); Volatility.addOptimizationIns(itbl, insnm, ts_id); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id); Volatility.addOptimizationIns(itbl, insnm, ts_id); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `addOptimizationIns`

```java
public static int addOptimizationIns( Table itbl, int ins_num, int ts_id, java.lang.String desc) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- itbl -
- ins_num -
- ts_id -
- desc -

**Throws**
- OException

**AvsFunction:** VOL_AddOptimizationIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `addOptimizationIns`

```java
public static int addOptimizationIns( Table itbl, int ins_num, int ts_id, java.lang.String desc, java.lang.String mrkt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- itbl -
- ins_num -
- ts_id -
- desc -
- mrkt -

**Throws**
- OException

**AvsFunction:** VOL_AddOptimizationIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y", ""); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y", ""); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y", ""); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y", ""); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `addOptimizationIns`

```java
public static int addOptimizationIns( Table itbl, int ins_num, int ts_id, java.lang.String desc, java.lang.String mrkt, double wght) throws OException
```

Adds an instrument to the given optimization table used in the calibration of a pricing model. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- itbl - A pointer to an optimization table in memory. Typically this table is created using createOptimizationTable .
- ins_num - The instrument number.
- ts_id - The toolset id number.
- desc - (optional, default=OPTNULL)In the case of caps and floors this is a string value that is in a date or tenor specification format, e.g."03-Nov-00 Fr" or "1m" and will be taken to denote the expiry of the instrument in the relevant sense.
- mrkt - (optional, default=OPTNULL)
- wght - (optional, default=1.0)

**Throws**
- OException

**AvsFunction:** VOL_AddOptimizationIns

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y", "", 0); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y", "", 0); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y", "", 0); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y", "", 0); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }

### `calibrateBlackScholesVolatilities`

```java
public static int calibrateBlackScholesVolatilities( Table FlatVols, int tran_num) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- FlatVols -
- tran_num -

**Throws**
- OException

**AvsFunction:** VOL_CalibrateBlackScholesVolatilities

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; String sql_str, what_str, where_str; Table option_data, vol_data; // Load the Black-Scholes Options in the system sql_str = "select ab_tran.tran_num, ins_option.end_exercise_date, " + " ins_option.strike" + " from ins_option, header, ab_tran" + " where ins_option.ins_num = header.ins_num" + " and header.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.pricing_model_id = 1" + " and ins_option.param_seq_num = 0" + " and ab_tran.ins_num = header.ins_num " + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and ab_tran.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.ins_num = ab_tran.ins_num"; option_data = Table.tableNew(); try { DBaseTable.execISql(option_data, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); option_data.destroy(); Util.exitFail(); } if (option_data.getNumRows() <= 0){ option_data.destroy(); Util.exitSucceed(); } vol_data = Table.tableNew(); what_str = "DISTINCT, end_exercise_date(vol_date)"; where_str = "tran_num GT 0"; vol_data.select(option_data, what_str, where_str); what_str = "strike"; where_str = "end_exercise_date EQ $vol_date"; vol_data.select(option_data, what_str, where_str); vol_data.addCol("flat_vol", COL_TYPE_ENUM.COL_DOUBLE); vol_data.setColValDouble("flat_vol", 0.15); tran_num = option_data.getInt("tran_num", 1); Volatility.calibrateBlackScholesVolatilities(vol_data, tran_num); vol_data.viewTable(); option_data.destroy(); vol_data.destroy(); Util.exitSucceed(); } }

### `calibrateBlackScholesVolatilities`

```java
public static int calibrateBlackScholesVolatilities( Table FlatVols, int tran_num, int strike_method) throws OException
```

The function calculates forward Black-Scholes volatilities based on input of flat volatilities and observation dates. This function will be used to automate forward volatilities calibration, previously done outside application. This function will be used to automate forward volatilities calibration, previously done outside application. The argument FlatVols is altered during the execution of the function. Some columns are added to the table. col_name: col_type: description: n_caplets COL_TYPE_ENUM.COL_INT number of caplets fwd_vol COL_TYPE_ENUM.COL_DOUBLE calibrated forward volatility details COL_TYPE_ENUM.COL_TABLE details on the volatility calibration The details table has the following format. col_name: col_type: description: price COL_TYPE_ENUM.COL_DOUBLE forward price t_days COL_TYPE_ENUM.COL_INT number of days until expiration dcf COL_TYPE_ENUM.COL_DOUBLE day count factor df COL_TYPE_ENUM.COL_DOUBLE discount factor notnl COL_TYPE_ENUM.COL_DOUBLE notional of the option MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- FlatVols - Table , A table containing the volatilities to calibrate. The must have at least the following structure. col_name: col_type: description: flat_vol COL_TYPE_ENUM.COL_DOUBLE The volatility to calibrate vol_date COL_TYPE_ENUM.COL_INT The date the flat_vol applies to. Optional Columns are: col_name: col_type: description: strike COL_TYPE_ENUM.COL_DOUBLE The strike the volatility applies to, this is required if strike_method argument is 2
- tran_num - int , The transaction number of the transaction to use for calibration
- strike_method - int , The strike method to use 0 = (default) break-even strikes 1 = TS strikes 2 = strikes supplied by user (one strike per each flat volatility, if flat volatility table does not have "strike" column, then BE strikes will be used)

**Throws**
- OException

**AvsFunction:** VOL_CalibrateBlackScholesVolatilities

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; String sql_str, what_str, where_str; Table option_data, vol_data; // Load the Black-Scholes Options in the system sql_str = "select ab_tran.tran_num, ins_option.end_exercise_date, " + " ins_option.strike" + " from ins_option, header, ab_tran" + " where ins_option.ins_num = header.ins_num" + " and header.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.pricing_model_id = 1" + " and ins_option.param_seq_num = 0" + " and ab_tran.ins_num = header.ins_num " + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and ab_tran.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.ins_num = ab_tran.ins_num"; option_data = Table.tableNew(); try { DBaseTable.execISql(option_data, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); option_data.destroy(); Util.exitFail(); } if (option_data.getNumRows() <= 0){ option_data.destroy(); Util.exitSucceed(); } vol_data = Table.tableNew(); what_str = "DISTINCT, end_exercise_date(vol_date)"; where_str = "tran_num GT 0"; vol_data.select(option_data, what_str, where_str); what_str = "strike"; where_str = "end_exercise_date EQ $vol_date"; vol_data.select(option_data, what_str, where_str); vol_data.addCol("flat_vol", COL_TYPE_ENUM.COL_DOUBLE); vol_data.setColValDouble("flat_vol", 0.15); tran_num = option_data.getInt("tran_num", 1); Volatility.calibrateBlackScholesVolatilities(vol_data, tran_num, 2); vol_data.viewTable(); option_data.destroy(); vol_data.destroy(); Util.exitSucceed(); } }

### `calibrateBlackScholesVolatilitiesFromTable`

```java
public static int calibrateBlackScholesVolatilitiesFromTable( Table FlatVols, Table CapletData) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- FlatVols -
- CapletData -

**Throws**
- OException

**AvsFunction:** VOL_CalibrateBlackScholesVolatilitiesFromTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table flat_vols = Util.NULL_TABLE, caplets = Util.NULL_TABLE, s, t = Util.NULL_TABLE; Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets // preexisting table of caplet data ); // using default strike method = user supplied strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0, // default volatility intp method 1); // TS strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0 // default volatility intp method ); // using default strike method = user supplied strikes // The table now has a new column fwd_vol. The data can be extracted from // there. It also contains details on calibration deals for debugging purposes t.viewTable(); // remove column with forward volatilities t.delCol("fwd_vol"); s = t.getTable("details", 5); s.viewTable(); // call calibrate black-scholes volatilities from table. 0 is linear // interpolation method Volatility.calibrateBlackScholesVolatilitiesFromTable(t, s, 0); t.viewTable(); t.destroy(); } }

### `calibrateBlackScholesVolatilitiesFromTable`

```java
public static int calibrateBlackScholesVolatilitiesFromTable( Table FlatVols, Table CapletData, int InterpolationMethod) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- FlatVols -
- CapletData -
- InterpolationMethod -

**Throws**
- OException

**AvsFunction:** VOL_CalibrateBlackScholesVolatilitiesFromTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table flat_vols = Util.NULL_TABLE, caplets = Util.NULL_TABLE, s, t = Util.NULL_TABLE; Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets // preexisting table of caplet data ); // using default strike method = user supplied strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0, // default volatility intp method 1); // TS strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0 // default volatility intp method ); // using default strike method = user supplied strikes // The table now has a new column fwd_vol. The data can be extracted from // there. It also contains details on calibration deals for debugging purposes t.viewTable(); // remove column with forward volatilities t.delCol("fwd_vol"); s = t.getTable("details", 5); s.viewTable(); // call calibrate black-scholes volatilities from table. 0 is linear // interpolation method Volatility.calibrateBlackScholesVolatilitiesFromTable(t, s, 0); t.viewTable(); t.destroy(); } }

### `calibrateBlackScholesVolatilitiesFromTable`

```java
public static int calibrateBlackScholesVolatilitiesFromTable( Table FlatVols, Table CapletData, int InterpolationMethod, int strike_method) throws OException
```

This function calibrates Black-Scholes volatilities based on input tables of flat volatilities and caplet information. This function will be used to automate forward volatilities calibration, previously done outside application. Prerequisites: Create input tables either manually or from another source. They must have structure as described in inputs section. Security: Same as other Volatility calibration functions (i.e. optimizeParam ) MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- FlatVols - Table , table of flat volatilities inputs with the following columns: f(flat_vol), i(vol_date), f(strike), i(n_caplets)
- CapletData - Table , table of caplet information with the following columns f(price), i(t_days), f(notnl), f(df), f(dcf),
- InterpolationMethod - int , 0 (uses enumeration for volatility interpolation methods: 0 (default) linear, 1 - back step, 2 - front step, 3 - quad linear, 4 - delivery month, 5 - log linear, 6 - cubic spline
- strike_method - the strike method

**Throws**
- OException

**AvsFunction:** VOL_CalibrateBlackScholesVolatilitiesFromTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table flat_vols = Util.NULL_TABLE, caplets = Util.NULL_TABLE, s, t = Util.NULL_TABLE; Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets // preexisting table of caplet data ); // using default strike method = user supplied strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0, // default volatility intp method 1); // TS strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0 // default volatility intp method ); // using default strike method = user supplied strikes // The table now has a new column fwd_vol. The data can be extracted from // there. It also contains details on calibration deals for debugging purposes t.viewTable(); // remove column with forward volatilities t.delCol("fwd_vol"); s = t.getTable("details", 5); s.viewTable(); // call calibrate black-scholes volatilities from table. 0 is linear // interpolation method Volatility.calibrateBlackScholesVolatilitiesFromTable(t, s, 0); t.viewTable(); t.destroy(); } }

### `listAllVolShadows`

```java
public static Table listAllVolShadows() throws OException
```

Produces a table in memory containing a list of all the volatility shadow datasets that exist in the database. Note that in 5.2 and up, the columns were renamed to remove the spaces. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VOL_ListAllVolShadows

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0){ Util.exitFail(); } for (int row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }

### `listAllCorrelations`

```java
public static Table listAllCorrelations() throws OException
```

Produces a table in memory containing a list of all the correlation definitions that exist in the database. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VOL_ListAllCorrelations

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int cor_id; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (int row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); Volatility.loadCorUniversal(cor_id); } cor_list.destroy(); Util.exitSucceed(); } }

### `loadUniversal`

```java
public static int loadUniversal(int vol_id, int shadow_id) throws OException
```

No description documented.

**Parameters**
- vol_id -
- shadow_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadUniversal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; try { Volatility.loadUniversal(vol_id, shadow_id); //... Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadUniversal`

```java
public static int loadUniversal(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

No description documented.

**Parameters**
- vol_name -
- shadow_name -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadUniversalByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = "test vol"); String shadow_name = "test shadow"; try { Volatility.loadUniversal(vol_name, shadow_name); //... Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorUniversal`

```java
public static int loadCorUniversal(int cor_id) throws OException
```

No description documented.

**Parameters**
- cor_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorUniversal

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; try { Volatility.loadCorUniversal(cor_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorUniversal`

```java
public static int loadCorUniversal(int vol1_id, int vol2_id) throws OException
```

No description documented.

**Parameters**
- vol1_id -
- vol2_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorUniversalByVolIds

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id1 = 312; int vol_id2 = 213; try { Volatility.loadCorUniversal(vol_id1, vol_id2); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorUniversal`

```java
public static int loadCorUniversal(java.lang.String vol1_name, java.lang.String vol2_name) throws OException
```

No description documented.

**Parameters**
- vol1_name -
- vol2_name -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorUniversalByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; try { Volatility.loadCorUniversal(vol_name1, vol_name2); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadUniversalCorsForIndexes`

```java
public static int loadUniversalCorsForIndexes( Table index_table) throws OException
```

No description documented.

**Parameters**
- index_table -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadUniversalCorsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; try { Volatility.loadUniversalCorsForIndexes(index_table); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCloseCorsForIndexes`

```java
public static int loadCloseCorsForIndexes( Table index_table, java.lang.String date_str) throws OException
```

No description documented.

**Parameters**
- index_table -
- date_str -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseCorsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; date = OCalendar.today(); try { Volatility.loadCloseCorsForIndexes(index_table, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCloseCorsForIndexes`

```java
public static int loadCloseCorsForIndexes( Table index_table, java.lang.String date_str, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- index_table -
- date_str -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseCorsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCloseCorsForIndexes(index_table, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadUniversalVolsForIndexes`

```java
public static int loadUniversalVolsForIndexes( Table index_table) throws OException
```

No description documented.

**Parameters**
- index_table -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadUniversalVolsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; try { Volatility.loadUniversalVolsForIndexes(index_table); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCloseVolsForIndexes`

```java
public static int loadCloseVolsForIndexes( Table index_table, java.lang.String date_str) throws OException
```

No description documented.

**Parameters**
- index_table -
- date_str -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseVolsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; date = OCalendar.today(); try { Volatility.loadCloseVolsForIndexes(index_table, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCloseVolsForIndexes`

```java
public static int loadCloseVolsForIndexes( Table index_table, java.lang.String date_str, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- index_table -
- date_str -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseVolsForIndexes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCloseVolsForIndexes(index_table, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadClose`

```java
public static int loadClose(int vol_id, int shadow_id, java.lang.String date) throws OException
```

No description documented.

**Parameters**
- vol_id -
- shadow_id -
- date -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadClose

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int date; date = OCalendar.today(); try { Volatility.loadClose(vol_id, shadow_id, OCalendar.formatDateInt(date)); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadClose`

```java
public static int loadClose(int vol_id, int shadow_id, java.lang.String date, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- vol_id -
- shadow_id -
- date -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadClose

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadClose(vol_id, shadow_id, OCalendar.formatDateInt(date), closing_dataset_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadClose`

```java
public static int loadClose(java.lang.String vol_name, java.lang.String shadow_name, java.lang.String date) throws OException
```

No description documented.

**Parameters**
- vol_name -
- shadow_name -
- date -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = Ref.getName(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, 8); String shadow_name = ""; int date; date = OCalendar.today(); try { Volatility.loadClose(vol_name, shadow_name, OCalendar.formatDateInt(date)); Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadClose`

```java
public static int loadClose(java.lang.String vol_name, java.lang.String shadow_name, java.lang.String date, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- vol_name -
- shadow_name -
- date -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCloseByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = Ref.getName(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, 8); String shadow_name = ""; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadClose(vol_name, shadow_name, OCalendar.formatDateInt(date), closing_dataset_id); Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(int cor_id, java.lang.String date) throws OException
```

No description documented.

**Parameters**
- cor_id -
- date -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; int date; date = OCalendar.today(); try { Volatility.loadCorClose(cor_id, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(int cor_id, java.lang.String date, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- cor_id -
- date -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(cor_id, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(int vol1_id, int vol2_id, java.lang.String date) throws OException
```

No description documented.

**Parameters**
- vol1_id -
- vol2_id -
- date -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorCloseByVolIds

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id1 = 312; int vol_id2 = 213; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(vol_id1, vol_id2, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(int vol1_id, int vol2_id, java.lang.String date, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- vol1_id -
- vol2_id -
- date -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorCloseByVolIds

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id1 = 312; int vol_id2 = 213; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(vol_id1, vol_id2, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(java.lang.String vol1_name, java.lang.String vol2_name, java.lang.String date) throws OException
```

No description documented.

**Parameters**
- vol1_name -
- vol2_name -
- date -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorCloseByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; int date; date = OCalendar.today(); try { Volatility.loadCorClose(vol_name1, vol_name2, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `loadCorClose`

```java
public static int loadCorClose(java.lang.String vol1_name, java.lang.String vol2_name, java.lang.String date, int closing_dataset_id) throws OException
```

No description documented.

**Parameters**
- vol1_name -
- vol2_name -
- date -
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_LoadCorCloseByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(vol_name1, vol_name2, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `getVolData`

```java
public static Table getVolData(int vol_id, int shadow_id) throws OException
```

Gets the volatility data currently loaded in memory for the specified volatility and shadow and copies it to a table in memory. If changes are made to the data, call updateVolData () to apply the changes to the volatility. Changes should only be made to the bid, mid, offer, b/o_spread, and value_set columns. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the volatility definition for which data is to be retrieved from memory.
- shadow_id - The shadow id (i.e. version number) of the data to be retrieved.

**Throws**
- OException

**AvsFunction:** VOL_GetVolData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_data = Volatility.getVolData(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_id, shadow_id, vol_data) == 1){ if (Volatility.calcVol(vol_id, shadow_id) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR Calc'ing Volatility " + vol_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `getVolData`

```java
public static Table getVolData(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

Gets the volatility data currently loaded in memory for the specified volatility and shadow and copies it to a table in memory. If changes are made to the data, call updateVolData () to apply the changes to the volatility. Changes should only be made to the bid, mid, offer, b/o_spread, and value_set columns. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the volatility definition for which data is to be retrieved from memory.
- shadow_name - The shadow name (i.e. version name) of the data to be retrieved.

**Throws**
- OException

**AvsFunction:** VOL_GetVolDataByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_data = Volatility.getVolData(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0) continue; vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_name, shadow_name, vol_data) == 1){ if (Volatility.calcVol(vol_name, shadow_name) == 0){ err_str = "ERROR Calc'ing Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `getCorData`

```java
public static Table getCorData(int cor_id) throws OException
```

Gets the correlation data currently loaded in memory for the specified correlation definition and copies it to a table in memory. If changes are made to the data, call updateCorData () to apply the changes to the correlation. Changes should only be made to the bid, mid, offer, b/o_spread, and value_set columns. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id - The id of the correlation definition for which data is to be retrieved from memory.

**Throws**
- OException

**AvsFunction:** VOL_GetCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `getCorData`

```java
public static Table getCorData(int vol1_id, int vol2_id) throws OException
```

Retrieves the correlation data currently loaded in memory for the indicated correlation definition and copies it to a table in memory. The correlation definition is determined by specifying the two volatility definitions that define its matrix. If changes are made to the data, call updateCorData () to apply the changes to the correlation. Changes should only be made to the bid, mid, offer, b/o_spread, and value_set columns. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id - The id of one of the two volatility definitions that determine the correlation matrix for which data is to be retrieved from memory.
- vol2_id - The id of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_GetCorDataByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `getCorData`

```java
public static Table getCorData(java.lang.String vol1_name, java.lang.String vol2_name) throws OException
```

Gets the correlation data currently loaded in memory for the indicated correlation definition and copies it to a table in memory. The correlation definition is determined by specifying the two volatility definitions that define its matrix. If changes are made to the data, call updateCorData () to apply the changes to the correlation. Changes should only be made to the bid, mid, offer, b/o_spread, and value_set columns. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name - The name of one of the two volatility definitions that determine the correlation matrix for which data is to be retrieved from memory.
- vol2_name - The name of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_GetCorDataByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `updateVolData`

```java
public static int updateVolData(int vol_id, int shadow_id, Table tbl) throws OException
```

Takes the data provided in the vol_data_tbl argument and loads it into memory for the specified volatility definition and shadow (i.e. version). The table returned by the getVolData function has the structure required for the vol_data_tbl argument. See getVolData for details on creating a table of volatility data. Need to call saveUniversal () or saveClose () to make changes permanent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the volatility definition for which table data is to be loaded.
- shadow_id - The shadow id (i.e. version number) of the dataset to be loaded.
- tbl - A pointer to the table in memory containing the volatility data that is to be loaded.

**Throws**
- OException

**AvsFunction:** VOL_UpdateVolData

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_data = Volatility.getVolData(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_id, shadow_id, vol_data) == 1){ if (Volatility.calcVol(vol_id, shadow_id) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR Calc'ing Volatility " + vol_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `updateVolData`

```java
public static int updateVolData(java.lang.String vol_name, java.lang.String shadow_name, Table tbl) throws OException
```

Takes the data provided in the vol_data_tbl argument and loads it into memory for the specified volatility definition and shadow (i.e. version). The table returned by the getVolData function has the structure required for the vol_data_tbl argument. See getVolData for details on creating a table of volatility data. Need to call saveUniversal () or saveClose () to make the changes permanent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the volatility definition for which table data is to be loaded.
- shadow_name - The shadow name (i.e. version name) of the data set to be loaded.
- tbl - A pointer to the table in memory containing the volatility data that is to be loaded.

**Throws**
- OException

**AvsFunction:** VOL_UpdateVolDataByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_data = Volatility.getVolData(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_name, shadow_name, vol_data) == 1){ if (Volatility.calcVol(vol_name, shadow_name) == 0){ err_str = "ERROR Calc'ing Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `updateCorData`

```java
public static int updateCorData(int cor_id, Table tbl) throws OException
```

Takes the data provided in the cor_data_tbl argument and loads it into memory for the specified correlation definition. The table returned by the getCorData function has the structure required for the cor_data_tbl argument. See getCorData for details on creating a table of correlation data. Need to call saveCorUniversal () or saveCorClose () to make the changes permanent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id - The id of the correlation definition for which table data is to be loaded.
- tbl - A pointer to the table in memory containing the correlation data that is to be loaded. [See getCorData for description of table]

**Throws**
- OException

**AvsFunction:** VOL_UpdateCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `updateCorData`

```java
public static int updateCorData(int vol1_id, int vol2_id, Table tbl) throws OException
```

Takes the data provided in the cor_data_tbl argument and loads it into memory for the indicated correlation definition. The correlation definition is determined by specifying the two volatility definitions that define its matrix. The table returned by the getCorData function has the structure required for the cor_data_tbl argument. See getCorData for details on creating a table of correlation data. Need to call saveCorUniversal () or saveCorClose () to make the changes permanent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id - The id of one of the two volatility definitions that determine the correlation matrix for which data is to be loaded.
- vol2_id - The id of the other volatility definition.
- tbl - A pointer to the table in memory containing the correlation data that is to be loaded.

**Throws**
- OException

**AvsFunction:** VOL_UpdateCorDataByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `updateCorData`

```java
public static int updateCorData(java.lang.String vol1_name, java.lang.String vol2_name, Table tbl) throws OException
```

Takes the data provided in the cor_data_tbl argument and loads it into memory for the indicated correlation definition. The correlation definition is determined by specifying the two volatility definitions that define its matrix. The table returned by the getCorData function has the structure required for the cor_data_tbl argument. See getCorData for details on creating a table of correlation data. Need to call saveCorUniversal () or saveCorClose () to make the changes permanent. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name - The name of one of the two volatility definitions that determine the correlation matrix for which data is to be loaded.
- vol2_name - The name of the other volatility definition.
- tbl - A pointer to the table in memory containing the correlation data that is to be loaded.

**Throws**
- OException

**AvsFunction:** VOL_UpdateCorDataByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `saveUniversal`

```java
public static int saveUniversal(int vol_id, int shadow_id) throws OException
```

Takes the volatility data currently loaded in memory for the specified volatility definition and shadow (i.e. version) and saves it to the database as universal data. This function duplicates the behavior of the File -> Save Universal option on a volatility input window. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90). This is equivalent to the File->Save Universal menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the volatility definition for which universal data is to be saved.
- shadow_id - The shadow id (i.e. version number) of the volatility dataset to be saved.

**Throws**
- OException

**AvsFunction:** VOL_SaveUniversal

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0){ Util.exitFail(); } for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadClose(vol_id, shdw_id, "0d") != 1){ vol_name = vol_list.getString("name", row); OConsole.oprint("Error Loading Closing Data for Volatility/Shadow " + vol_name + "\n"); continue; } if (Volatility.saveUniversal(vol_id, shdw_id) != 1){ vol_name = vol_list.getString("name", row); OConsole.oprint("Error Save Universal Data for Volatility/Shadow " + vol_name + "\n"); } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveUniversal`

```java
public static int saveUniversal(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

Takes the volatility data currently loaded in memory for the specified volatility definition and shadow (i.e. version) and saves it to the database as universal data. This function duplicates the behavior of the File -> Save Universal option on a volatility input window. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90). This is equivalent to the File->Save Universal menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the volatility definition for which universal data is to be saved.
- shadow_name - The shadow name (i.e. version name) of the volatility dataset to be saved.

**Throws**
- OException

**AvsFunction:** VOL_SaveUniversalByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadClose(vol_name, shadow_name, "0d") != 1){ err_str = "Error Loading Closing Data for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveUniversal(vol_name, shadow_name) != 1){ err_str = "Error Save Universal Data for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveCorUniversal`

```java
public static int saveCorUniversal(int cor_id) throws OException
```

Takes the correlation data currently loaded in memory for the specified correlation definition and saves it to the database as universal data. This function duplicates the behavior of the File -> Save Universal option on a correlation input window. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90). This is equivalent to the File->Save Universal menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id - The id of the correlation definition for which universal data is to be saved.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorUniversal

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorClose(cor_id, "0d") <= 0){ name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Correlation " + name + "\n"); continue; } if (Volatility.saveCorUniversal(cor_id) <= 0){ name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Universal Dataset for Correlation " + name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }

### `saveCorUniversal`

```java
public static int saveCorUniversal(int vol1_id, int vol2_id) throws OException
```

Takes the correlation data currently loaded in memory for the indicated correlation definition and saves it to the database as universal data. The correlation definition is determined by specifying the two volatility definitions that define its matrix. This function duplicates the behavior of the File -> Save Universal option on a correlation input window. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90). This is equivalent to the File->Save Universal menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id - The id of one of the two volatility definitions that determine the correlation matrix for which data is to be saved.
- vol2_id - The id of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorUniversalByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); if (Volatility.loadCorClose(vol1_id, vol2_id, "0d") <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Closing Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Universal Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }

### `saveCorUniversal`

```java
public static int saveCorUniversal(java.lang.String vol1_name, java.lang.String vol2_name) throws OException
```

Takes the correlation data currently loaded in memory for the indicated correlation definition and saves it to the database as universal data. The correlation definition is determined by specifying the two volatility definitions that define its matrix. This function duplicates the behavior of the File -> Save Universal option on a correlation input window. Requires security permission BROADCAST_VOLTY_VALUES_MENU (90). This is equivalent to the File->Save Universal menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name - The name of one of the two volatility definitions that determine the correlation matrix for which data is to be saved.
- vol2_name - The name of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorUniversalByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorClose(vol1_name, vol2_name, "0d") <= 0){ err_str = "ERROR: Unable to Load Closing Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Save Universal Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }

### `saveClose`

```java
public static int saveClose(int vol_id, int shadow_id, java.lang.String date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- shadow_id -
- date -

**Throws**
- OException

**AvsFunction:** VOL_SaveClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0) Util.exitFail(); for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveClose(vol_id, shdw_id, "0d") <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveClose`

```java
public static int saveClose(int vol_id, int shadow_id, java.lang.String date, int closing_dataset_id) throws OException
```

Takes the Volatility Shadow data that is currently loaded in memory and saves it to the database as closing data for the specified date. This function duplicates the behavior of the File-> Save Close option on a Volatility Input window. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95). This is equivalent to the File->Save Close menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the Volatility Definition for which closing data is to be saved.
- shadow_id - The id of the Vol Shadow for which closing data is to be saved.
- date - The date for which closing data is to be saved.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING

**Throws**
- OException

**AvsFunction:** VOL_SaveClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0) Util.exitFail(); for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveClose(vol_id, shdw_id, "0d", 0) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveClose`

```java
public static int saveClose(java.lang.String vol_name, java.lang.String shadow_name, java.lang.String date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_name -
- date -

**Throws**
- OException

**AvsFunction:** VOL_SaveCloseByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name, vol_str; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadUniversal(vol_name, shadow_name) <= 0){ err_str = "ERROR: Unable to Load Universal Dataset for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveClose(vol_name, shadow_name, "0d") <= 0){ vol_str = vol_list.getString("name", x); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveClose`

```java
public static int saveClose(java.lang.String vol_name, java.lang.String shadow_name, java.lang.String date, int closing_dataset_id) throws OException
```

Takes the Volatility Shadow data that is currently loaded in memory and saves it to the database as closing data for the specified date. This function duplicates the behavior of the File-> Save Close option on a Volatility Input window. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95). This is equivalent to the File->Save Close menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the Volatility Definition for which closing data is to be saved.
- shadow_name - The name of the Vol Shadow for which closing data is to be saved.
- date - The date for which closing data is to be saved.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_SaveCloseByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name, vol_str; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadUniversal(vol_name, shadow_name) <= 0){ err_str = "ERROR: Unable to Load Universal Dataset for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveClose(vol_name, shadow_name, "0d", 0) <= 0){ vol_str = vol_list.getString("name", x); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(int cor_id, java.lang.String date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id -
- date -

**Throws**
- OException

**AvsFunction:** VOL_SaveCorClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String cor_name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorUniversal(cor_id) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Universal Dataset for Correlation " + cor_name + "\n"); continue; } if (Volatility.saveCorClose(cor_id, "0d") <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Closing Dataset for Correlation " + cor_name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(int cor_id, java.lang.String date, int closing_dataset_id) throws OException
```

Takes the correlation data currently loaded in memory for the specified correlation definition and saves it to the database as closing data for the specified date. The correlation definition is determined by specifying the two volatility definitions that define its matrix. This function duplicates the behavior of the File -> Save Close option on a correlation input window. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95). This is equivalent to the File->Save Close menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id - The id of the correlation definition for which closing data is to be saved.
- date - The date for which closing data is to be saved.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorClose

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String cor_name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorUniversal(cor_id) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Universal Dataset for Correlation " + cor_name + "\n"); continue; } if (Volatility.saveCorClose(cor_id, "0d", 0) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Closing Dataset for Correlation " + cor_name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(int vol1_id, int vol2_id, java.lang.String date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id -
- vol2_id -
- date -

**Throws**
- OException

**AvsFunction:** VOL_SaveCorCloseByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table vol_list; int vol1_id, vol2_id, num_rows; vol_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = vol_list.getInt("vol1_id", x); vol2_id = vol_list.getInt("vol2_id", x); if (Volatility.loadCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Universal Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_id, vol2_id, "0d") <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Closing Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(int vol1_id, int vol2_id, java.lang.String date, int closing_dataset_id) throws OException
```

Takes the correlation data currently loaded in memory for the indicated correlation definition and saves it to the database as closing data for the specified date. The correlation definition is determined by specifying the two volatility definitions that define its matrix. This function duplicates the behavior of the File -> Save Close option on a correlation input window. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95). This is equivalent to the File->Save Close menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id - The id of one of the two volatility definitions that determine the correlation matrix for which data is to be saved.
- vol2_id - The id of the other volatility definition.
- date - The date for which closing data is to be saved.
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorCloseByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table vol_list; int vol1_id, vol2_id, num_rows; vol_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = vol_list.getInt("vol1_id", x); vol2_id = vol_list.getInt("vol2_id", x); if (Volatility.loadCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Universal Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_id, vol2_id, "0d", 0) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Closing Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(java.lang.String vol1_name, java.lang.String vol2_name, java.lang.String date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name -
- vol2_name -
- date -

**Throws**
- OException

**AvsFunction:** VOL_SaveCorCloseByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Load Universal Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_name, vol2_name, "0d") <= 0){ err_str = "ERROR: Unable to Save Closing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }

### `saveCorClose`

```java
public static int saveCorClose(java.lang.String vol1_name, java.lang.String vol2_name, java.lang.String date, int closing_dataset_id) throws OException
```

Takes the correlation data currently loaded in memory for the indicated correlation definition and saves it to the database as closing data for the specified date. The correlation definition is determined by specifying the two volatility definitions that define its matrix. This function duplicates the behavior of the File -> Save Close option on a correlation input window. Requires security permission BCAST_CUST_VOLTY_VALUES_MENU (95). This is equivalent to the File->Save Close menu item on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name - The name of one of the two volatility definitions that determine the correlation matrix for which data is to be saved.
- vol2_name - The name of the other volatility definition.
- date - The date for which closing data is to be saved..
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_SaveCorCloseByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Load Universal Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_name, vol2_name, "0d", 0) <= 0){ err_str = "ERROR: Unable to Save Closing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }

### `calcVol`

```java
public static int calcVol(int vol_id, int shadow_id) throws OException
```

Recomputes the currently loaded dataset for the specified volatility shadow and publishes it to shared memory to make it available to other processes within the same Endur/Findur session. This functions does NOT save the dataset to the database. This is equivalent to the Calc button on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the volatility definition for which volatility data is to be calculated.
- shadow_id - The id of the shadow (i.e. version number) to which the calculated volatility data is to be designated.

**Throws**
- OException

**AvsFunction:** VOL_CalcVol

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_data = Volatility.getVolData(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_id, shadow_id, vol_data) == 1){ if (Volatility.calcVol(vol_id, shadow_id) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR Calc'ing Volatility " + vol_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `calcVol`

```java
public static int calcVol(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

Recomputes the currently loaded dataset for the specified volatility shadow and publishes it to shared memory to make it available to other processes within the same Endur/Findur session. This functions does NOT save the dataset to the database. This is equivalent to the Calc button on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the volatility definition for which volatility data is to be calculated.
- shadow_name - The name of the shadow (i.e. version name) to which the calculated volatility data is to be designated.

**Throws**
- OException

**AvsFunction:** VOL_CalcVolByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_data = Volatility.getVolData(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0) continue; vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_name, shadow_name, vol_data) == 1){ if (Volatility.calcVol(vol_name, shadow_name) == 0){ err_str = "ERROR Calc'ing Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `calcCor`

```java
public static int calcCor(int cor_id) throws OException
```

Recomputes the currently loaded dataset for the specified correlation and publishes it to shared memory to make it available to other processes within the same Endur/Findur session. This functions does NOT save the dataset to the database. This is equivalent to the Calc button on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_id - The id of the correlation definition for which correlation coefficients are to be calculated.

**Throws**
- OException

**AvsFunction:** VOL_CalcCor

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `calcCor`

```java
public static int calcCor(int vol1_id, int vol2_id) throws OException
```

Recomputes the currently loaded dataset for the correlation between the specified volatilities and publishes it to shared memory to make it available to other processes within the same Endur/Findur session. This functions does NOT save the dataset to the database. This is equivalent to the Calc button on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_id - The id of one of the two volatility definitions that determine the correlation matrix to be calculated.
- vol2_id - The id of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_CalcCorByVolIds

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `calcCor`

```java
public static int calcCor(java.lang.String vol1_name, java.lang.String vol2_name) throws OException
```

Recomputes the currently loaded dataset for the correlation between the specified volatilities and publishes it to shared memory to make it available to other processes within the same Endur/Findur session. This functions does NOT save the dataset to the database. This is equivalent to the Calc button on the Correlation Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol1_name - The name of one of the two volatility definitions that determine the correlation matrix to be calculated.
- vol2_name - The name of the other volatility definition.

**Throws**
- OException

**AvsFunction:** VOL_CalcCorByVolNames

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list, Table cor_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -
- cor_list -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list, Table cor_list, int save_universal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -
- cor_list -
- save_universal -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list, Table cor_list, int save_universal, int save_close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -
- cor_list -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list, Table cor_list, int save_universal, int save_close, java.lang.String close_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -
- cor_list -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1, "0d") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData( Table file_names, Table vol_list, Table cor_list, int save_universal, int save_close, java.lang.String close_date, int closing_dataset_id) throws OException
```

Imports volatility and correlation shadow datasets from one or more text files. This function can be used to import datasets from text files that were created using either the exportVolCorData function or the Volatility Export GUI process. See exportVolCorData for details on exporting volatility and correlation datasets to a text file. Requires security permissions: 90 (Broadcast Volatility Values Menu) 95 (Broadcast Custom Vol Values Menu) Setting both save_universal and save_close to 0 allows data to be imported without actually saving it to the database. In this case, calcVol () and calcCor () must be used to apply the imported values. This is equivalent to the Volatility/Correlation Import screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names - a one-column (COL_TYPE_ENUM.COL_STRING) table of file name(s).
- vol_list - list of volatility shadows to import data for (see listAllVolShadows () for format of table.
- cor_list - list of correlations to import data for (see listAllCorrelations () for format of table.
- save_universal - flag indicating whether the data should be saved as universal dataset 0 do not save data as Universal 1 save data as Universal
- save_close - flag indicating whether the data should be saved as closing dataset 0 do not save data as Close 1 save data as Close
- close_date - date for closing data (only required if save_close is 1)
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1, "0d", 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `exportVolCorData`

```java
public static int exportVolCorData( Table file_name, Table vol_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- vol_list -

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); if (Volatility.exportVolCorData(t, vol_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation data\n"); } vol_list.destroy(); t.destroy(); Util.exitSucceed(); } }

### `exportVolCorData`

```java
public static int exportVolCorData( Table file_name, Table vol_list, Table cor_list) throws OException
```

Exports the currently loaded volatility and correlation input data to the specified file for the specified list of volatilities and correlations. See importVolCorData for details on importing volatility and correlation datasets from a text file. This is equivalent to the Volatility/Correlation Export screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored.
- vol_list - A pointer to a table with a list of volatility shadow datasets to be exported. The table has the structure of the table returned by listAllVolShadows .
- cor_list - (optional, default=0) A pointer to a table with a list of correlation datasets to be exported. The table has the structure of the table returned by listAllCorrelations .

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorData(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation data\n"); } vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData(java.lang.String config_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData(java.lang.String config_name, int save_universal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -
- save_universal -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData(java.lang.String config_name, int save_universal, int save_close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 0) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData(java.lang.String config_name, int save_universal, int save_close, java.lang.String close_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 1, "") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorData`

```java
public static int importVolCorData(java.lang.String config_name, int save_universal, int save_close, java.lang.String close_date, int closing_dataset_id) throws OException
```

Imports volatility and correlation shadow datasets from one or more text files. This function can be used to import datasets from text files that were created using either the exportVolCorData function or the Volatility Export GUI process. See exportVolCorData for details on exporting volatility and correlation datasets to a text file. Requires security permissions: 90 (Broadcast Volatility Values Menu) 95 (Broadcast Custom Vol Values Menu) Setting both save_universal and save_close to 0 allows data to be imported without actually saving it to the database. In this case, calcVol () and calcCor () must be used to apply the imported values. This is equivalent to the Volatility/Correlation Import screen. file_names - a one-column (COL_TYPE_ENUM.COL_STRING) table of file name(s). vol_list - list of volatility shadows to import data for (see listAllVolShadows () for format of table. cor_list - list of correlations to import data for (see listAllCorrelations () for format of table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -
- save_universal - flag indicating whether the data should be saved as universal dataset 0: do not save data as Universal 1: save data as Universal
- save_close - flag indicating whether the data should be saved as closing dataset 0: do not save data as Close 1: save data as Close
- close_date - date for closing data (only required if save_close is 1)
- closing_dataset_id - (V90R1+) If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 1, "", IDX_MARKET_DATA_TYPE_ENUM.IDX_MARKET_DATA_TYPE_CLOSING.toInt()) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `exportVolCorData`

```java
public static int exportVolCorData(java.lang.String config_name) throws OException
```

Exports the currently loaded volatility and correlation input data to the specified file for the specified list of volatilities and correlations. See importVolCorData for details on importing volatility and correlation datasets from a text file. This is equivalent to the Volatility/Correlation Export screen. file_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored. vol_list - A pointer to a table with a list of volatility shadow datasets to be exported. The table has the structure of the table returned by listAllVolShadows . cor_list - (optional, default=0) A pointer to a table with a list of correlation datasets to be exported. The table has the structure of the table returned by listAllCorrelations . MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorData(t, vol_list, cor_list) == 0) OConsole.oprint("ERROR exporting volatility/correlation data\n"); vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs( Table file_names, Table vol_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs( Table file_names, Table vol_list, Table cor_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- vol_list -
- cor_list -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list, cor_list) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs( Table file_names, Table vol_list, Table cor_list, int replace_flag) throws OException
```

Imports volatility and correlation definitions from one or more text files. This function can be used to import definitions from text files that were created using exportVolCorDefs . The user must have Security Privilege 80 (Update Volatility Defns Menu) to use this function. There can be two or more volatilities on an interest rate curve. There has to be a unique vol for each model/instrument pair. This is true for ALL curves except power curves, where the vol is unique for each model/instrument/product. See exportVolCorDefs for details on exporting volatility and correlation definitions to a text file. This function is the equivalent to the Volatility/Correlation Definition Import screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names - A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING).
- vol_list - A pointer to a table. The structure and contents are ignored.
- cor_list - (optional, default=0) A pointer to a table. The structure and contents are ignored.
- replace_flag - (optional, default=1) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list, cor_list, 0) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `exportVolCorDefs`

```java
public static int exportVolCorDefs( Table file_name, Table vol_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- vol_list -

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); if (Volatility.exportVolCorDefs(t, vol_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } vol_list.destroy(); t.destroy(); Util.exitSucceed(); } }

### `exportVolCorDefs`

```java
public static int exportVolCorDefs( Table file_name, Table vol_list, Table cor_list) throws OException
```

Exports volatility and correlation definitions to a text file. This function can be used to export definitions from one system database to a text file that can then be used with importVolCorDefs for importing into another database. See importVolCorDefs for details on importing volatility and correlation definitions from a text file. This is equivalent to the Volatility/Correlation Definition Export screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored.
- vol_list - A pointer to a table with a list of volatility definitions to be exported. The table must have two columns: "selected"(COL_TYPE_ENUM.COL_INT) and "vol id" (COL_TYPE_ENUM.COL_INT). The volatility definitions on rows where selected=1 will be exported.
- cor_list - (optional, default=0) A pointer to a table with a list of correlation definitions to be exported. The table must have two columns:"selected" (COL_TYPE_ENUM.COL_INT) and "cor id" (COL_TYPE_ENUM.COL_INT). The correlation definitions on rows where selected=1 will be exported.

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorDefs(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs(java.lang.String config_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs("") == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `importVolCorDefs`

```java
public static int importVolCorDefs(java.lang.String config_name, int replace_flag) throws OException
```

Imports volatility and correlation definitions from one or more text files. This function can be used to import definitions from text files that were created using exportVolCorDefs . The user must have Security Privilege 80 (Update Volatility Defns Menu) to use this function. There can be two or more volatilities on an interest rate curve. There has to be a unique vol for each model/instrument pair. This is true for ALL curves except power curves, where the vol is unique for each model/instrument/product. See exportVolCorDefs for details on exporting volatility and correlation definitions to a text file. This function is the equivalent to the Volatility/Correlation Definition Import screen. file_name - A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). vol_list - A pointer to a table. The structure and contents are ignored. cor_list - (optional, default=0) A pointer to a table. The structure and contents are ignored. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -
- replace_flag - (optional, default=1) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** VOL_ImportVolCorDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs("", 0) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }

### `exportVolCorDefs`

```java
public static int exportVolCorDefs(java.lang.String config_name) throws OException
```

Exports volatility and correlation definitions to a text file. This function can be used to export definitions from one system database to a text file that can then be used with importVolCorDefs for importing into another database. See importVolCorDefs for details on importing volatility and correlation definitions from a text file. This is equivalent to the Volatility/Correlation Definition Export screen. file_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored. vol_list - A pointer to a table with a list of volatility definitions to be exported. The table must have two columns: "selected"(COL_TYPE_ENUM.COL_INT) and "vol id" (COL_TYPE_ENUM.COL_INT). The volatility definitions on rows where selected=1 will be exported. cor_list - (optional, default=0) A pointer to a table with a list of correlation definitions to be exported. The table must have two columns:"selected" (COL_TYPE_ENUM.COL_INT) and "cor id" (COL_TYPE_ENUM.COL_INT). The correlation definitions on rows where selected=1 will be exported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** VOL_ExportVolCorDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); if (Volatility.exportVolCorDefs("") == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } t.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(int vol_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(int vol_id, int shadow_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- shadow_id -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(int vol_id, int shadow_id, int bmo_flag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- shadow_id -
- bmo_flag -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(int vol_id, int shadow_id, int bmo_flag, java.lang.String end_coverage) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- shadow_id -
- bmo_flag -
- end_coverage -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(int vol_id, int shadow_id, int bmo_flag, java.lang.String end_coverage, Table keys) throws OException
```

Creates an output table with calculated volatilities. This is equivalent to the View-->Output menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The volatility definition id.
- shadow_id - (optional, default=0)The id of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1=MID,2=OFFER.
- end_coverage - (optional, default="")The end time period for the output.
- keys - (optional, default=0) A pointer to a table giving parameters/dimensions for the output table. Typically this table is created using defaultKeysTableForVol .

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, int shadow_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_id -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, int shadow_id, int bmo_flag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_id -
- bmo_flag -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, int shadow_id, int bmo_flag, java.lang.String end_coverage) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_id -
- bmo_flag -
- end_coverage -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, int shadow_id, int bmo_flag, java.lang.String end_coverage, Table keys) throws OException
```

Creates an output table with calculated volatilities. This is equivalent to the View->Output menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The volatility definition name.
- shadow_id - (optional, default=0)The id of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1= MID,2=OFFER
- end_coverage - (optional, default="")The end time period for the output.
- keys - (optional, default=0)A pointer to a table dimensions/dimensions for the output table. Typically this table is created using defaultKeysTableForVol .

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_name -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolNN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, java.lang.String shadow_name, int bmo_flag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_name -
- bmo_flag -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolNN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, java.lang.String shadow_name, int bmo_flag, java.lang.String end_coverage) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- shadow_name -
- bmo_flag -
- end_coverage -

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolNN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `outputTableForVol`

```java
public static Table outputTableForVol(java.lang.String vol_name, java.lang.String shadow_name, int bmo_flag, java.lang.String end_coverage, Table keys) throws OException
```

Creates an output table with calculated volatilities. This is equivalent to the View->Output menu item on the Volatility Input screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The volatility definition name.
- shadow_name - (optional, default=0)The name of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. ?0=BID,1=MID,2=OFFER
- end_coverage - (optional, default="")The end time period for the output.
- keys - (optional, default=0)A pointer to a table dimensions/dimensions for the output table. Typically this table is created using defaultKeysTableForVol .

**Throws**
- OException

**AvsFunction:** VOL_OutputTableForVolNN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `defaultKeysTableForVol`

```java
public static Table defaultKeysTableForVol(int vol_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -

**Throws**
- OException

**AvsFunction:** VOL_DefaultKeysTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `defaultKeysTableForVol`

```java
public static Table defaultKeysTableForVol(int vol_id, int shadow_id) throws OException
```

Locates default lookup keys for the given volatility and shadow dataset and puts them into a table. Lookup keys are the parameters to the vol output. They define the axes for the graph which is the vol output table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The volatility definition id.
- shadow_id - (optional, default=0) The id of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.

**Throws**
- OException

**AvsFunction:** VOL_DefaultKeysTableForVol

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `defaultKeysTableForVol`

```java
public static Table defaultKeysTableForVol(java.lang.String vol_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -

**Throws**
- OException

**AvsFunction:** VOL_DefaultKeysTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `defaultKeysTableForVol`

```java
public static Table defaultKeysTableForVol(java.lang.String vol_name, int shadow_id) throws OException
```

Locates default lookup keys for the given volatility and shadow dataset and builds a table. Lookup keys are the parameters to the vol output. They define the axes for the graph which is the vol output table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The volatility definition name.
- shadow_id - (optional, default=0) The id of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.

**Throws**
- OException

**AvsFunction:** VOL_DefaultKeysTableForVolN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `defaultKeysTableForVol`

```java
public static Table defaultKeysTableForVol(java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

Locates default lookup keys for the given volatility and shadow dataset and builds a table. Lookup keys are the parameters to the vol output. They define the axes for the graph which is the vol output table. See Also: outputTableForVol - 1 outputTableForVol - 2 outputTableForVol - 3 VOL_DefaulyKeysTableForVol - 2 VOL_DefaulyKeysTableForVol - 3 MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The volatility definition name.
- shadow_name - (optional, default=0) The name of the shadow dataset. If omitted, defaults to the 'official' shadow dataset.

**Throws**
- OException

**AvsFunction:** VOL_DefaultKeysTableForVolNN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }

### `removeBidOfferData`

```java
public static int removeBidOfferData(int remove_from_vol, int remove_from_cor) throws OException
```

Volatilities and Correlations support the ability for each grid point to have separate Bid, Mid, and Offer values. For this support, the system stores 4 separate values for each grid point (bid, mid, offer, and bid/offer spread). For cases where the bid, mid, and offer values are the same, the system is storing redundant information. This function will remove this redundant data by replacing these 4 values with just one (the value is stored as Mid) for either volatilities and/or correlations, based on the input flags. This will significantly reduce the amount of memory required by volatilities and correlations which do not require separate bid, mid, and offer values. Requires security privilege 'Application Upgrade Run Script' (3053). Starting with Version 6.1, volatilities and correlations can be configured as to whether the definition supports separate Bid, Mid, and Offer values. Prior to this version, correlations could not have a bid/offer spread, so all correlations are storing this redundant data. As part of the upgrade to Version 6.1, this function was automatically run on correlations to remove the redundant, so there should generally be no need to run this function. However, for those volatilities which are not storing separate Bid, Mid, and Offer values, additional memory savings can be achieved by running this function for volatilities. There is no harm in running this function multiple times, as volatilities and correlations which were already processed will be ignored. This function should only be used by administrators. It should be run with no other users logged in to the system. After running this function, the system should be shutdown and restarted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- remove_from_vol - flag indicating whether bid and offer data values should be removed from volatilities with a zero bid/offer spread; set to TRUE to remove data from volatilities, set to FALSE to exclude volatilities from processing
- remove_from_cor - flag indicating whether bid and offer data values should be removed from correlations with a zero bid/offer spread; set to TRUE to remove data from correlations, set to FALSE to exclude correlations from processing

**Throws**
- OException

**AvsFunction:** VOL_RemoveBidOfferData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Volatility.removeBidOfferData(0, 1) != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("Failed to process all correlations\n"); } else { OConsole.oprint("Exit and Restart Endur/Findur\n"); } Util.exitSucceed(); } }

### `rename`

```java
public static int rename(int vol_id, java.lang.String new_vol_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- new_vol_name -

**Throws**
- OException

**AvsFunction:** VOL_Rename

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id; vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); Volatility.rename(vol_id, "newVolName"); } }

### `activateGridpoint`

```java
public static int activateGridpoint(int vol_id, int shadow_id, int dim_id, int which_axis, int gpt_id) throws OException
```

Activates a gridpoint given its id in the volatility dataset. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol_id - volatility id
- shadow_id - volatility dataset id
- dim_id - layer number
- which_axis - row axis(0) or col axis(1)
- gpt_id - gridpoint id to be activated.

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** VOL_ActivateDatasetGridPoint

**Example:** import java.util.Random; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int dim_id = 0; int which_axis = 0; int gpt_id = 1; try { Volatility.activateGridpoint(vol_id, shadow_id, dim_id, which_axis, gpt_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `deactivateGridpoint`

```java
public static int deactivateGridpoint(int vol_id, int shadow_id, int dim_id, int which_axis, int gpt_id) throws OException
```

Deactivates a volatility dataset gridpoint given its gridpoint id. MINIMUM_SYSTEM_VERSION: V10R2

**Parameters**
- vol_id - volatility id
- shadow_id - volatility dataset id
- dim_id - layer number
- which_axis - row axis(0) or col axis(1)
- gpt_id - gridpoint id

**Returns:** OLF_RETURN_SUCCEED on success. OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** VOL_DeactivateDatasetGridPoint

**Example:** import java.util.Random; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int dim_id = 0; int which_axis = 0; int gpt_id = 1; try { Volatility.deactivateGridpoint(vol_id, shadow_id, dim_id, which_axis, gpt_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }

### `calibrateLabelVol`

```java
@Deprecated public static OLF_RETURN_CODE calibrateLabelVol(java.lang.String vol_name, boolean save_universal, boolean save_close, java.lang.String save_date) throws OException
```

Deprecated.

**Parameters**
- vol_name - Volatility Name
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- save_date - Symbolic closing date

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingDefaultCfgNamed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = new String("NYM_NG_Heston"); // Retrieve the volatility definition and calibrate the results Volatility.calibrateLabelVol(vol_name, true, true, "0d"); } }

### `calibrateLabelVol`

```java
@Deprecated public static OLF_RETURN_CODE calibrateLabelVol(java.lang.String vol_name, boolean save_universal, boolean save_close, java.lang.String save_date, int dataset_id) throws OException
```

Deprecated.

**Parameters**
- vol_name - Volatility Name
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- save_date - Symbolic closing date
- dataset_id - The Id of the dataset associated with the volatility.

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingDefaultCfgNamed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = new String("NYM_NG_Heston"); // Retrieve the volatility definition and calibrate the results Volatility.calibrateLabelVol(vol_name, true, true, "0d"); } }

### `calibrateLabelVol`

```java
public static OLF_RETURN_CODE calibrateLabelVol(int vol_id, boolean save_universal, boolean save_close, int jd) throws OException
```

If Save Universal and/or Save Close flags are set, then this method calibrates volatility by name based on the saved configuration. It then saves the results to Universal or Closing dataset based on the inputs specified ASSOCIATED_GUI_PROCESS: When viewing the label-based volatility and clicking on the calibration tool to calibrate is equivalent to calling this method. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Volatility security privileges are required.

**Parameters**
- vol_id - The Id of the Volatility definition to calibrate.
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- jd - Julian date of the closing date.

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingDefaultCfg

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = 24032; int currentDate = OCalendar.today(); Volatility.calibrateLabelVol(volId, true, true, currentDate); } }

### `calibrateLabelVol`

```java
public static OLF_RETURN_CODE calibrateLabelVol(int vol_id, boolean save_universal, boolean save_close, int jd, int dataset_id) throws OException
```

If Save Universal and/or Save Close flags are set, then this method calibrates volatility by name based on the saved configuration. It then saves the results to Universal or Closing dataset based on the inputs specified ASSOCIATED_GUI_PROCESS: When viewing the label-based volatility and clicking on the calibration tool to calibrate is equivalent to calling this method. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Volatility security privileges are required.

**Parameters**
- vol_id - The Id of the Volatility definition to calibrate.
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- jd - Julian date of the closing date.
- dataset_id - The Id of the dataset associated with the volatility.

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingDefaultCfg

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = 24032; int currentDate = OCalendar.today(); Volatility.calibrateLabelVol(volId, true, true, currentDate); } }

### `calibrateLabelVol`

```java
public static OLF_RETURN_CODE calibrateLabelVol(int vol_id, boolean save_universal, boolean save_close, int jd, int dataset_id, java.lang.String cfg_name) throws OException
```

If Save Universal and/or Save Close flags are set, then this method calibrates volatility by name based on the specified configuration. It then saves the results to Universal or Closing dataset based on the inputs specified. ASSOCIATED_GUI_PROCESS: When viewing the label-based volatility and clicking on the calibration tool to calibrate is equivalent to calling this method. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Volatility security privileges are required.

**Parameters**
- vol_id - The Id of the Volatility definition to calibrate.
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- jd - Julian date of the closing date.
- dataset_id - The Id of the dataset associated with the volatility.
- cfg_name - The configuration to use to calibrate the label volatility.

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingCfgNamed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); int closingDate = OCalendar.parseString("0d"); int datasetId = -1; String cfgName = "NYM_NG_Heston Downhill Simplex"; Volatility.calibrateLabelVol(volId, true, true, closingDate, datasetId, cfgName); } }

### `supportsCalibration`

```java
public static boolean supportsCalibration(int vol_id) throws OException
```

This method returns true or false depending on whether volatility supports calibration or not. MINIMUM_SYSTEM_VERSION: V17 SECURITY: Volatility security privileges are required.

**Parameters**
- vol_id - The Id of the Volatility definition to check.

**Returns:** true if the volatility definition supports calibration or false otherwise.

**Throws**
- OException

**AvsFunction:** SCRIPT_VOL_SupportsCalibration

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CalibrateLabelVolatilities implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); bool canCalibrate = Volatility.supportsCalibration(volId); if (canCalibrate) { int closingDate = OCalendar.today(); Volatility.calibrateLabelVol(volId, true, true, closingDate); } } }

### `calibrateLabelVol`

```java
@Deprecated public static OLF_RETURN_CODE calibrateLabelVol(int vol_id, boolean save_universal, boolean save_close, java.lang.String save_date) throws OException
```

Deprecated.

**Throws**
- OException

### `calibrateLabelVol`

```java
@Deprecated public static OLF_RETURN_CODE calibrateLabelVol(int vol_id, boolean save_universal, boolean save_close, java.lang.String save_date, int dataset_id) throws OException
```

Deprecated.

**Parameters**
- vol_id - The Id of the Volatility definition to calibrate.
- save_universal - Flag indicating whether to save the universal data set.
- save_close - Flag indicating whether to save the closing data set.
- save_date - Symbolic closing date.
- dataset_id - The Id of the dataset associated with the volatility.

**Returns:** Upon sucess, the method returns OLF_RETURN_SUCCEED. Upon failure, an appropriate error return code is returned, including OLF_RETURN_APP_FAILURE and OLF_RETURN_INVALID_ARG.

**Throws**
- OException - If there any database errors when retrieving the volatility, or when an incorrect argument is passed to the method, then the method will fail. Furthermore, if the volatility does not support calibration, the method will fail.

**AvsFunction:** SCRIPT_VOL_CalibrateLabelVolUsingDefaultCfgJD

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); int datasetId = -1; Volatility.calibrateLabelVol(volId, true, true, "0d", datasetId); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(int vol1_id, int vol2_id, Table vol1keys, Table vol2keys) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_id - Id of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_id - Id of the other volatility definition.
- vol1keys - A pointer to a table giving parameters/dimensions for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(int vol1_id, int vol2_id, Table vol1keys, Table vol2keys, int matrix_id) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_id - Id of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_id - Id of the other volatility definition.
- vol1keys - A pointer to a table giving parameters/dimensions for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(int vol1_id, int vol2_id, Table vol1keys, Table vol2keys, int matrix_id, int bmo_flag) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_id - Id of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_id - Id of the other volatility definition.
- vol1keys - A pointer to a table giving parameters/dimensions for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1=MID,2=OFFER.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt()); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(int vol1_id, int vol2_id, Table vol1keys, Table vol2keys, int matrix_id, int bmo_flag, java.lang.String end_coverage) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- vol1_id - Id of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_id - Id of the other volatility definition.
- vol1keys - A pointer to a table giving Keys for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1=MID,2=OFFER.
- end_coverage - (optional, default="")The end time period for the output.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(java.lang.String vol1_name, java.lang.String vol2_name, Table vol1keys, Table vol2keys) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_name - Name of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_name - Id of the other volatility definition.
- vol1keys - A pointer to a table giving Keys for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(java.lang.String vol1_name, java.lang.String vol2_name, Table vol1keys, Table vol2keys, int matrix_id) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_name - Name of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_name - Id of the other volatility definition.
- vol1keys - A pointer to a table giving Keys for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(java.lang.String vol1_name, java.lang.String vol2_name, Table vol1keys, Table vol2keys, int matrix_id, int bmo_flag) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- vol1_name - Name of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_name - Id of the other volatility definition.
- vol1keys - A pointer to a table giving Keys for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1=MID,2=OFFER.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt()); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

### `outputTableForCor`

```java
public static Table outputTableForCor(java.lang.String vol1_name, java.lang.String vol2_name, Table vol1keys, Table vol2keys, int matrix_id, int bmo_flag, java.lang.String end_coverage) throws OException
```

Returns an output table with calculated correlations for the given set of parent Volatility Keys. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- vol1_name - Name of one of the two volatility definitions that determine the correlation matrix for which output data is to be retrieved.
- vol2_name - Id of the other volatility definition.
- vol1keys - A pointer to a table giving Keys for Volatility 1 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- vol2keys - A pointer to a table giving parameters/dimensions for Volatility 2 to be used in retrieving correlation output data for. Typically this table is created using defaultKeysTableForVol . Only a single Lookup Key Value is supported. Sequences and Lists are not supported
- matrix_id - (optional, default=0)The id of the correlation matrix to retrieve data for.
- bmo_flag - (optional, default=1)A bmo indicator. See bmo_enumerations for valid choices. 0=BID,1=MID,2=OFFER.
- end_coverage - (optional, default="")The end time period for the output.

**Returns:** Returns the Correlation Output Table on success. Returns null on failure

**Throws**
- OException - OException

**AvsFunction:** VOL_OutputTableForCorrN

**Example:** iimport com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500, 0.0005); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable(PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500, 0.0005, 0); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET + "," + TOOLSET_ENUM.SWAPTION_TOOLSET + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED; try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500, 0.0005); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParamFixedAlpha(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 0.03, 500, 0.0005, 0); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id); Volatility.addOptimizationIns(itbl, insnm, ts_id); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id); Volatility.addOptimizationIns(itbl, insnm, ts_id); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y"); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y"); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y"); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y", ""); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y", ""); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y", ""); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y", ""); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_rows, ts_id, insnm; Table ab_tran, itbl = Util.NULL_TABLE, otbl; String where_clause; ab_tran = Table.tableNew(); where_clause = "toolset in (" + TOOLSET_ENUM.OPTION_TOOLSET.toInt() + "," + TOOLSET_ENUM.SWAPTION_TOOLSET.toInt() + ")" + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt(); try { DBaseTable.loadFromDbWithSQL(ab_tran, "ins_num, toolset", "ab_tran", where_clause); } catch (OException exception){ OConsole.oprint("Failed to load table from database."); ab_tran.destroy(); Util.exitFail(); } num_rows = ab_tran.getNumRows(); if (num_rows > 0){ itbl = Volatility.createOptimizationTable( PRICING_MODEL_ENUM.hull_white_tree.toInt()); for (int i = 1; i <= num_rows; i++){ insnm = ab_tran.getInt(1, i); ts_id = ab_tran.getInt(2, i); if (ts_id == TOOLSET_ENUM.SWAPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "2yX2y", "", 0); Volatility.addOptimizationIns(itbl, insnm, ts_id, "1yX3y", "", 0); } if (ts_id == TOOLSET_ENUM.OPTION_TOOLSET.toInt()){ Volatility.addOptimizationIns(itbl, insnm, ts_id, "1y", "", 0); Volatility.addOptimizationIns(itbl, insnm, ts_id, "2y", "", 0); } } } otbl = Volatility.optimizeParam(PRICING_MODEL_ENUM.hull_white_tree.toInt(), itbl, 500); otbl.viewTable(); otbl.destroy(); itbl.destroy(); ab_tran.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; String sql_str, what_str, where_str; Table option_data, vol_data; // Load the Black-Scholes Options in the system sql_str = "select ab_tran.tran_num, ins_option.end_exercise_date, " + " ins_option.strike" + " from ins_option, header, ab_tran" + " where ins_option.ins_num = header.ins_num" + " and header.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.pricing_model_id = 1" + " and ins_option.param_seq_num = 0" + " and ab_tran.ins_num = header.ins_num " + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and ab_tran.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.ins_num = ab_tran.ins_num"; option_data = Table.tableNew(); try { DBaseTable.execISql(option_data, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); option_data.destroy(); Util.exitFail(); } if (option_data.getNumRows() <= 0){ option_data.destroy(); Util.exitSucceed(); } vol_data = Table.tableNew(); what_str = "DISTINCT, end_exercise_date(vol_date)"; where_str = "tran_num GT 0"; vol_data.select(option_data, what_str, where_str); what_str = "strike"; where_str = "end_exercise_date EQ $vol_date"; vol_data.select(option_data, what_str, where_str); vol_data.addCol("flat_vol", COL_TYPE_ENUM.COL_DOUBLE); vol_data.setColValDouble("flat_vol", 0.15); tran_num = option_data.getInt("tran_num", 1); Volatility.calibrateBlackScholesVolatilities(vol_data, tran_num); vol_data.viewTable(); option_data.destroy(); vol_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num; String sql_str, what_str, where_str; Table option_data, vol_data; // Load the Black-Scholes Options in the system sql_str = "select ab_tran.tran_num, ins_option.end_exercise_date, " + " ins_option.strike" + " from ins_option, header, ab_tran" + " where ins_option.ins_num = header.ins_num" + " and header.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.pricing_model_id = 1" + " and ins_option.param_seq_num = 0" + " and ab_tran.ins_num = header.ins_num " + " and ab_tran.tran_status = " + TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED + " and ab_tran.toolset = " + TOOLSET_ENUM.OPTION_TOOLSET + " and header.ins_num = ab_tran.ins_num"; option_data = Table.tableNew(); try { DBaseTable.execISql(option_data, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); option_data.destroy(); Util.exitFail(); } if (option_data.getNumRows() <= 0){ option_data.destroy(); Util.exitSucceed(); } vol_data = Table.tableNew(); what_str = "DISTINCT, end_exercise_date(vol_date)"; where_str = "tran_num GT 0"; vol_data.select(option_data, what_str, where_str); what_str = "strike"; where_str = "end_exercise_date EQ $vol_date"; vol_data.select(option_data, what_str, where_str); vol_data.addCol("flat_vol", COL_TYPE_ENUM.COL_DOUBLE); vol_data.setColValDouble("flat_vol", 0.15); tran_num = option_data.getInt("tran_num", 1); Volatility.calibrateBlackScholesVolatilities(vol_data, tran_num, 2); vol_data.viewTable(); option_data.destroy(); vol_data.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table flat_vols = Util.NULL_TABLE, caplets = Util.NULL_TABLE, s, t = Util.NULL_TABLE; Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets // preexisting table of caplet data ); // using default strike method = user supplied strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0, // default volatility intp method 1); // TS strikes Volatility.calibrateBlackScholesVolatilitiesFromTable(flat_vols, // pre-existing table of flat volatilities caplets, // preexisting table of caplet data 0 // default volatility intp method ); // using default strike method = user supplied strikes // The table now has a new column fwd_vol. The data can be extracted from // there. It also contains details on calibration deals for debugging purposes t.viewTable(); // remove column with forward volatilities t.delCol("fwd_vol"); s = t.getTable("details", 5); s.viewTable(); // call calibrate black-scholes volatilities from table. 0 is linear // interpolation method Volatility.calibrateBlackScholesVolatilitiesFromTable(t, s, 0); t.viewTable(); t.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0){ Util.exitFail(); } for (int row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int cor_id; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (int row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); Volatility.loadCorUniversal(cor_id); } cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; try { Volatility.loadUniversal(vol_id, shadow_id); //... Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = "test vol"); String shadow_name = "test shadow"; try { Volatility.loadUniversal(vol_name, shadow_name); //... Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; try { Volatility.loadCorUniversal(cor_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id1 = 312; int vol_id2 = 213; try { Volatility.loadCorUniversal(vol_id1, vol_id2); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; try { Volatility.loadCorUniversal(vol_name1, vol_name2); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; try { Volatility.loadUniversalCorsForIndexes(index_table); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; date = OCalendar.today(); try { Volatility.loadCloseCorsForIndexes(index_table, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCloseCorsForIndexes(index_table, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; try { Volatility.loadUniversalVolsForIndexes(index_table); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; date = OCalendar.today(); try { Volatility.loadCloseVolsForIndexes(index_table, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_table = Util.NULL_TABLE; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCloseVolsForIndexes(index_table, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int date; date = OCalendar.today(); try { Volatility.loadClose(vol_id, shadow_id, OCalendar.formatDateInt(date)); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadClose(vol_id, shadow_id, OCalendar.formatDateInt(date), closing_dataset_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = Ref.getName(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, 8); String shadow_name = ""; int date; date = OCalendar.today(); try { Volatility.loadClose(vol_name, shadow_name, OCalendar.formatDateInt(date)); Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = Ref.getName(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, 8); String shadow_name = ""; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadClose(vol_name, shadow_name, OCalendar.formatDateInt(date), closing_dataset_id); Volatility.saveUniversal(vol_name, shadow_name); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; int date; date = OCalendar.today(); try { Volatility.loadCorClose(cor_id, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int cor_id = 312; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(cor_id, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id1 = 312; int vol_id2 = 213; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(vol_id1, vol_id2, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; int date; date = OCalendar.today(); try { Volatility.loadCorClose(vol_name1, vol_name2, OCalendar.formatDateInt(date)); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name1 = "testvol1"; String vol_name2 = "testvol2"; int date; int closing_dataset_id = -1; date = OCalendar.today(); try { Volatility.loadCorClose(vol_name1, vol_name2, OCalendar.formatDateInt(date), closing_dataset_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_data = Volatility.getVolData(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_id, shadow_id, vol_data) == 1){ if (Volatility.calcVol(vol_id, shadow_id) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR Calc'ing Volatility " + vol_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_data = Volatility.getVolData(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0) continue; vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_name, shadow_name, vol_data) == 1){ if (Volatility.calcVol(vol_name, shadow_name) == 0){ err_str = "ERROR Calc'ing Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_data = Volatility.getVolData(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_id, shadow_id, vol_data) == 1){ if (Volatility.calcVol(vol_id, shadow_id) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR Calc'ing Volatility " + vol_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_data = Volatility.getVolData(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0){ continue; } vol_data.setColValDouble("mid", 15.0); if (Volatility.updateVolData(vol_name, shadow_name, vol_data) == 1){ if (Volatility.calcVol(vol_name, shadow_name) == 0){ err_str = "ERROR Calc'ing Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_data.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0){ continue; } cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String vol_name; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0){ Util.exitFail(); } for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadClose(vol_id, shdw_id, "0d") != 1){ vol_name = vol_list.getString("name", row); OConsole.oprint("Error Loading Closing Data for Volatility/Shadow " + vol_name + "\n"); continue; } if (Volatility.saveUniversal(vol_id, shdw_id) != 1){ vol_name = vol_list.getString("name", row); OConsole.oprint("Error Save Universal Data for Volatility/Shadow " + vol_name + "\n"); } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadClose(vol_name, shadow_name, "0d") != 1){ err_str = "Error Loading Closing Data for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveUniversal(vol_name, shadow_name) != 1){ err_str = "Error Save Universal Data for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorClose(cor_id, "0d") <= 0){ name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Correlation " + name + "\n"); continue; } if (Volatility.saveCorUniversal(cor_id) <= 0){ name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Universal Dataset for Correlation " + name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); if (Volatility.loadCorClose(vol1_id, vol2_id, "0d") <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Closing Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Universal Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorClose(vol1_name, vol2_name, "0d") <= 0){ err_str = "ERROR: Unable to Load Closing Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Save Universal Correlations for " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0) Util.exitFail(); for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveClose(vol_id, shdw_id, "0d") <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String err_str, vol_str; Table vol_list; int row, vol_id, shdw_id; vol_list = Volatility.listAllVolShadows(); if (Table.isTableValid(vol_list) == 0) Util.exitFail(); for (row = 1; row <= vol_list.getNumRows(); row++){ vol_id = vol_list.getInt(1, row); shdw_id = vol_list.getInt(2, row); if (Volatility.loadUniversal(vol_id, shdw_id) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Load Universal Volatility Dataset for " + vol_str + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveClose(vol_id, shdw_id, "0d", 0) <= 0){ vol_str = vol_list.getString("name", row); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name, vol_str; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadUniversal(vol_name, shadow_name) <= 0){ err_str = "ERROR: Unable to Load Universal Dataset for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveClose(vol_name, shadow_name, "0d") <= 0){ vol_str = vol_list.getString("name", x); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name, vol_str; Table vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); if (Volatility.loadUniversal(vol_name, shadow_name) <= 0){ err_str = "ERROR: Unable to Load Universal Dataset for Volatility/Shadow " + vol_name + "/" + shadow_name + "\n"; OConsole.oprint(err_str); } if (Volatility.saveClose(vol_name, shadow_name, "0d", 0) <= 0){ vol_str = vol_list.getString("name", x); err_str = "ERROR: Unable to Save Closing Volatility Dataset for today for " + vol_str + "\n"; OConsole.oprint("Error\n"); continue; } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String cor_name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorUniversal(cor_id) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Universal Dataset for Correlation " + cor_name + "\n"); continue; } if (Volatility.saveCorClose(cor_id, "0d") <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Closing Dataset for Correlation " + cor_name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table cor_list; int row, cor_id; String cor_name; cor_list = Volatility.listAllCorrelations(); if (Table.isTableValid(cor_list) == 0){ Util.exitFail(); } for (row = 1; row <= cor_list.getNumRows(); row++){ cor_id = cor_list.getInt(1, row); if (Volatility.loadCorUniversal(cor_id) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Load Universal Dataset for Correlation " + cor_name + "\n"); continue; } if (Volatility.saveCorClose(cor_id, "0d", 0) <= 0){ cor_name = cor_list.getString(2, row); OConsole.oprint("ERROR: Failed to Save Closing Dataset for Correlation " + cor_name + "\n"); } } cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table vol_list; int vol1_id, vol2_id, num_rows; vol_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = vol_list.getInt("vol1_id", x); vol2_id = vol_list.getInt("vol2_id", x); if (Volatility.loadCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Universal Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_id, vol2_id, "0d") <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Closing Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table vol_list; int vol1_id, vol2_id, num_rows; vol_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(vol_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Volatility Data"); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = vol_list.getInt("vol1_id", x); vol2_id = vol_list.getInt("vol2_id", x); if (Volatility.loadCorUniversal(vol1_id, vol2_id) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Load Universal Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_id, vol2_id, "0d", 0) <= 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR: Unable to Save Closing Dataset for Correlation between " + vol1_name + "/" + vol2_name + "\n"; OConsole.oprint(err_str); } } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Load Universal Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_name, vol2_name, "0d") <= 0){ err_str = "ERROR: Unable to Save Closing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); catch (OException exception){ OConsole.oprint("Unable to load Correlation Data"); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); if (Volatility.loadCorUniversal(vol1_name, vol2_name) <= 0){ err_str = "ERROR: Unable to Load Universal Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); continue; } if (Volatility.saveCorClose(vol1_name, vol2_name, "0d", 0) <= 0){ err_str = "ERROR: Unable to Save Closing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, cor_name; Table cor_data, corr_list; int cor_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ cor_id = corr_list.getInt("vol_id", x); cor_data = Volatility.getCorData(cor_id); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(cor_id, cor_data) == 1){ if (Volatility.calcCor(cor_id) == 0){ // Correlation names are stored with volatility names cor_name = Table.formatRefInt(cor_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); OConsole.oprint("Error CALCing Correlation " + cor_name + "\n"); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int vol1_id, vol2_id, num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vol1_id, vol2_id from vol_def where def_type = 1 and db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_id = corr_list.getInt("vol1_id", x); vol2_id = corr_list.getInt("vol2_id", x); cor_data = Volatility.getCorData(vol1_id, vol2_id); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_id, vol2_id, cor_data) == 1){ if (Volatility.calcCor(vol1_id, vol2_id) == 0){ vol1_name = Table.formatRefInt(vol1_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); vol2_name = Table.formatRefInt(vol2_id, SHM_USR_TABLES_ENUM.VOLATILITY_TABLE); err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, vol1_name, vol2_name, err_str; Table cor_data, corr_list; int num_rows; corr_list = Table.tableNew(); // Correlations are stored in the vol_def table where def_type = 1 sql_str = "select vd1.vol_name vol1_name, vd2.vol_name vol2_name " + " from vol_def vd1, vol_def vd2, vol_def " + " where vol_def.def_type = 1 and vol_def.db_status = 1 and " + " vd1.vol_id = vol_def.vol1_id and vd2.vol_id = vol_def.vol2_id" + " and vd1.db_status = 1 and vd2.db_status = 1"; try { DBaseTable.execISql(corr_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); corr_list.destroy(); Util.exitFail(); } num_rows = corr_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol1_name = corr_list.getString("vol1_name", x); vol2_name = corr_list.getString("vol2_name", x); cor_data = Volatility.getCorData(vol1_name, vol2_name); if (Table.isTableValid(cor_data) == 0) continue; cor_data.setColValDouble("mid", 0.8); if (Volatility.updateCorData(vol1_name, vol2_name, cor_data) == 1){ if (Volatility.calcCor(vol1_name, vol2_name) == 0){ err_str = "ERROR Calc'ing Correlation between " + vol1_name + " and " + vol2_name + "\n"; OConsole.oprint(err_str); } } cor_data.destroy(); } corr_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1, "0d") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData(t, vol_list, cor_list, 1, 1, "0d", 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); if (Volatility.exportVolCorData(t, vol_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation data\n"); } vol_list.destroy(); t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorData(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation data\n"); } vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 0) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 1, "") == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorData("", 0, 1, "", IDX_MARKET_DATA_TYPE_ENUM.IDX_MARKET_DATA_TYPE_CLOSING.toInt()) == 0){ OConsole.oprint("ERROR importing volatility/correlation data\n"); } t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorData(t, vol_list, cor_list) == 0) OConsole.oprint("ERROR exporting volatility/correlation data\n"); vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list, cor_list) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs(t, vol_list, cor_list, 0) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); if (Volatility.exportVolCorDefs(t, vol_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } vol_list.destroy(); t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.exportVolCorDefs(t, vol_list, cor_list) == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } vol_list.destroy(); cor_list.destroy(); t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs("") == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, vol_list, cor_list; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); vol_list = Volatility.listAllVolShadows(); cor_list = Volatility.listAllCorrelations(); if (Volatility.importVolCorDefs("", 0) == 0) OConsole.oprint("ERROR importing volatility/correlation defs\n"); t.destroy(); vol_list.destroy(); cor_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); if (Volatility.exportVolCorDefs("") == 0){ OConsole.oprint("ERROR exporting volatility/correlation definitions\n"); } t.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id, shadow_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt()); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name, shadow_name; Table vol_keys, vol_data, vol_list; int num_rows; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_name, vol_data.shadow_name " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_name = vol_list.getString("shadow_name", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_name); vol_data = Volatility.outputTableForVol(vol_name, shadow_name, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_id = vol_list.getInt("vol_id", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_id); vol_data = Volatility.outputTableForVol(vol_id, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ vol_name = vol_list.getString("vol_name", x); err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sql_str, err_str, vol_name; Table vol_keys, vol_data, vol_list; int num_rows, vol_id, shadow_id; // Load the information for the universal data set vol_list = Table.tableNew(); sql_str = "select vol_def.vol_id, vol_def.vol_name, vol_data.shadow_id " + " from vol_def, vol_data where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and vol_data.vol_id = vol_def.vol_id" + " and vol_data.vol_version_id = vol_def.vol_version_id" + " and vol_data.dataset_type = 2"; try { DBaseTable.execISql(vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ExecISql failed."); vol_list.destroy(); Util.exitFail(); } num_rows = vol_list.getNumRows(); for (int x = 1; x <= num_rows; x++){ vol_name = vol_list.getString("vol_name", x); shadow_id = vol_list.getInt("shadow_id", x); vol_keys = Volatility.defaultKeysTableForVol(vol_name, shadow_id); vol_data = Volatility.outputTableForVol(vol_name, shadow_id, BMO_ENUMERATION.BMO_MID.toInt(), "10y", vol_keys); if (Table.isTableValid(vol_data) == 0){ err_str = "ERROR: Cannot get 10y vol outputs for " + vol_name + "\n"; OConsole.oprint(err_str); } vol_data.viewTable(); vol_data.destroy(); vol_keys.destroy(); } vol_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Volatility.removeBidOfferData(0, 1) != DB_RETURN_CODE.SYB_RETURN_SUCCEED.toInt()){ OConsole.oprint("Failed to process all correlations\n"); } else { OConsole.oprint("Exit and Restart Endur/Findur\n"); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id; vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); Volatility.rename(vol_id, "newVolName"); } }
```

```java
import java.util.Random; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int dim_id = 0; int which_axis = 0; int gpt_id = 1; try { Volatility.activateGridpoint(vol_id, shadow_id, dim_id, which_axis, gpt_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception){ OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import java.util.Random; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "test vol"); int shadow_id = 0; int dim_id = 0; int which_axis = 0; int gpt_id = 1; try { Volatility.deactivateGridpoint(vol_id, shadow_id, dim_id, which_axis, gpt_id); Volatility.saveUniversal(vol_id, shadow_id); } catch(OException exception) { OConsole.oprint("Exception Thrown" + exception.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { String vol_name = new String("NYM_NG_Heston"); // Retrieve the volatility definition and calibrate the results Volatility.calibrateLabelVol(vol_name, true, true, "0d"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = 24032; int currentDate = OCalendar.today(); Volatility.calibrateLabelVol(volId, true, true, currentDate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); int closingDate = OCalendar.parseString("0d"); int datasetId = -1; String cfgName = "NYM_NG_Heston Downhill Simplex"; Volatility.calibrateLabelVol(volId, true, true, closingDate, datasetId, cfgName); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CalibrateLabelVolatilities implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); bool canCalibrate = Volatility.supportsCalibration(volId); if (canCalibrate) { int closingDate = OCalendar.today(); Volatility.calibrateLabelVol(volId, true, true, closingDate); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Str; public class volCalibration implements IScript { public void execute(IContainerContext context) throws OException { int volId = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "NYM_NG_Heston"); int datasetId = -1; Volatility.calibrateLabelVol(volId, true, true, "0d", datasetId); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt()); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { int vol1_id = 20009; int vol2_id = 20265; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_id, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_id, vol2_id, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt()); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

```java
iimport com.olf.openjvs.*; import com.olf.openjvs.enums.BMO_ENUMERATION; public class MarketDataScript implements IScript { public void execute(IContainerContext context) throws OException { String vol1_name = "VOL_JPMS.USD"; String vol2_name = "VOL_JPMS.GBP"; //Volatility 1 Table vol1_keys = Volatility.defaultKeysTableForVol(vol1_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol1_keys.setInt(2, 1, 1); vol1_keys.setString(3, 1, "1lom"); //Volatility 2 Table vol2_keys = Volatility.defaultKeysTableForVol(vol2_name, 0); //Set Value Type to 'Value' (1) as that is only supported Value Type for Correlation Output Table vol2_keys.setInt(2, 1, 1); vol2_keys.setString(3, 1, "1lom"); Table vol_data = Volatility.outputTableForCor(vol1_name, vol2_name, vol1_keys, vol2_keys, 0, BMO_ENUMERATION.BMO_MID.toInt(), "10y"); vol_data.viewTable(); vol1_keys.dispose(); vol2_keys.dispose(); vol_data.dispose(); } }
```

## Provenance

Embedded pages: `Volatility.html`, `Volatility_1.html`
