# ValueAtRisk

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ValueAtRisk extends OIntPtr`

This class provides functionality for dealing with value at risk calculations

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static ValueAtRisk wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `saveVaRDef`

```java
public int saveVaRDef() throws OException
```

Saves a new Value at Risk definition to the database. var_def must have a name. The existing VaRdef cannot be overwritten. If an existing VaRdef has the same name, the save will fail. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. This Function requires security permission 24050 to operate. The following security permissions have been added in V80 to control the accessibility of operations on VaR Definitions: VAR_DEF_SAVE (24050) - Required to save a VaR definition VAR_DEF_DELETE (24051) - Required to delete a VaR definition VAR_DEF_SYNC_OBJECTS (24052) - Required to synchronize the indexes and their corresponding volatility datasets VAR_DEF_CREATE_DATASETS (24053) - Required to create volatility datasets and correlations required by a VaR definition MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_SaveVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityMapFromVaRDef("WTI Volatility"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `copyVaRDef`

```java
public ValueAtRisk copyVaRDef() throws OException
```

Copy the index and vol datasets into a new VaRDef. Name has to be reset before saving. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_CopyVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id, market; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def, copy_var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select vol_def.index_id, vol_def.vol_id, vol_name, idx_def.market " + " from vol_def, idx_def where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and idx_def.index_id = vol_def.index_id " + " and idx_def.db_status = 1"; try { DBaseTable.execISql(idx_vol_list, sql_str); }if (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR Non-Commodity Indexes"); copy_var_def = var_def.copyVaRDef(); copy_var_def.setVaRDefName("MyVaR - Commodity Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); market = idx_vol_list.getInt(4, x); if (market == IDX_MARKET_ENUM.IDX_MARKET_COMMODITIES.toInt()){ retval = copy_var_def.addIndexToVaRDef(index_id, vol_id); } else { retval = var_def.addIndexToVaRDef(index_id, vol_id); if (retval == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Non-Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } if (copy_var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); copy_var_def.releaseVaRDef(); Util.exitSucceed(); } } }

### `releaseVaRDef`

```java
public void releaseVaRDef() throws OException
```

Releases the memory for a specified VaR definition. Should be called when a ValueAtRisk is no longer used. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_ReleaseVaRDef

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ValueAtRisk var_def; var_def = ValueAtRisk.loadVaRDef(20001); var_def.addIndexToVaRDef("VAR_WTI_NYM", "VOL_VAR_WTI_NYM", "Monthly"); if (var_def.saveVaRDef() != 0){ OConsole.oprint("Error saving VaR definition\n"); } var_def.releaseVaRDef(); } }

### `getVaRDefID`

```java
public int getVaRDefID() throws OException
```

Retrieves the ID associated with the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, cor_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } cor_data = var_def.getVaRDefCorrelations(); if (Table.isTableValid(cor_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Correlations for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Correlations." + var_def_name + ".txt"; cor_data.printTableDumpToFile(file_name); cor_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `setVaRDefName`

```java
public int setVaRDefName(java.lang.String var_def_name) throws OException
```

Sets the name attribute of the specified VaR definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_def_name - The name to change to.

**Throws**
- OException

**AvsFunction:** VAR_SetVaRDefName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id, market; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def, copy_var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select vol_def.index_id, vol_def.vol_id, vol_name, idx_def.market " + " from vol_def, idx_def where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and idx_def.index_id = vol_def.index_id " + " and idx_def.db_status = 1"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR Non-Commodity Indexes"); copy_var_def = var_def.copyVaRDef(); copy_var_def.setVaRDefName("MyVaR - Commodity Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); market = idx_vol_list.getInt(4, x); if (market == IDX_MARKET_ENUM.IDX_MARKET_COMMODITIES.toInt()){ retval = copy_var_def.addIndexToVaRDef(index_id, vol_id); } else { retval = var_def.addIndexToVaRDef(index_id, vol_id); if (retval == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Non-Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } if (copy_var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); copy_var_def.releaseVaRDef(); Util.exitSucceed(); } } }

### `getVaRDefName`

```java
public java.lang.String getVaRDefName() throws OException
```

Retrieves the name associated with the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexMappings(); if (Table.isTableValid(idx_data) == 0){ OConsole.oprint("ERROR: Unable To Get Index Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexMap." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getVaRDefIndexDatasets`

```java
public Table getVaRDefIndexDatasets() throws OException
```

Retrieves the volatility datasets for the VaR indexes for the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefIndexDatasets

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexDatasets(); if (Table.isTableValid(idx_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Index Datasets for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexData." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getVaRDefVolatilityDatasets`

```java
public Table getVaRDefVolatilityDatasets() throws OException
```

Retrieves the volatility datasets for the VaR volatilities for the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefVolatilityDatasets

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, vol_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } vol_data = var_def.getVaRDefVolatilityDatasets(); if (Table.isTableValid(vol_data) == 0){ OConsole.oprint("ERROR: Unable To Get Vol Data for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_VolData." + var_def_name + ".txt"; vol_data.printTableDumpToFile(file_name); vol_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getVaRDefCorrelations`

```java
public Table getVaRDefCorrelations() throws OException
```

Retrieves the correlations being used by the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefCorrelations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, cor_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_data = var_def.getVaRDefCorrelations(); if (Table.isTableValid(cor_data) == 0){ OConsole.oprint("ERROR: Unable To Get Correlations for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Correlations." + var_def_name + ".txt"; cor_data.printTableDumpToFile(file_name); cor_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(int index_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -

**Throws**
- OException

**AvsFunction:** VAR_AddIndexToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(int index_id, int vol_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- vol_id -

**Throws**
- OException

**AvsFunction:** VAR_AddIndexToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(int index_id, int vol_id, int shadow_id) throws OException
```

Adds the specified index to the Delta VaR section of the VaR Definition. If vol_id is not specified, the first volatility defined for the index will be used as the risk volatility. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - ID of the index to add
- vol_id - Optional: ID of the volatility for index to retrieve risk volatility
- shadow_id - Optional: ID of the shadow within volatility

**Throws**
- OException

**AvsFunction:** VAR_AddIndexToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id, 0) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(java.lang.String index_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -

**Throws**
- OException

**AvsFunction:** VAR_AddIndexByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name) == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(java.lang.String index_name, java.lang.String vol_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- vol_name -

**Throws**
- OException

**AvsFunction:** VAR_AddIndexByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name, vol_name) == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addIndexToVaRDef`

```java
public int addIndexToVaRDef(java.lang.String index_name, java.lang.String vol_name, java.lang.String shadow_name) throws OException
```

Adds a specified index to the Delta VaR section of a VaR Definition. If vol_name is not specified, the first volatility defined for the index will be used as the risk volatility. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - Name of the index to add
- vol_name - Optional: Name of the volatility for index to retrieve risk volatility
- shadow_name - Optional: Name of the shadow within volatility

**Throws**
- OException

**AvsFunction:** VAR_AddIndexByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name, vol_name, "") == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(int vol_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(int vol_id, int vov_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id -
- vov_id -

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id, wti_vov_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(int vol_id, int vov_id, int vov_shadow_id) throws OException
```

Adds a volatility and its vol_on_vol and vol_on_vol shadow to a VaR Definition. Adds specified volatility to the Vega VaR section of the VaR Definition. If vov_id is not specified, the first volatility-of-volatility found will be used as the risk volatility-of-volatility The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - ID of volatility to add
- vov_id - Optional: ID of volatility-of-volatility to retrieve risk volatility from
- vov_shadow_id - Optional: ID of shadow within volatility-of-volatility

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id, wti_vov_id, wti_vov_shadow_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(java.lang.String vol_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(java.lang.String vol_name, java.lang.String vov_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name -
- vov_name -

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility", "WTI Volatility-on-Volatility") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityToVaRDef`

```java
public int addVolatilityToVaRDef(java.lang.String vol_name, java.lang.String vov_name, java.lang.String vov_shadow_name) throws OException
```

Add an volatility and its vol_on_vol and vol_on_vol shadow to the Value at Risk definition. If vov_name is not specified, the first volatility-of-volatility found will be used as the risk volatility-of-volatility. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - Name of volatility to add
- vov_name - Optional: Name of volatility-of-volatility to retrieve risk volatility from
- vov_shadow_name - Optional: Name of shadow within volatility-of-volatility

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility", "WTI Volatility-on-Volatility", "WTI Volatility-on-Volatility Shadow") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeIndexFromVaRDef`

```java
public void removeIndexFromVaRDef(int index_id) throws OException
```

Removes a specified index from the Delta VaR section of the VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveIndexFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexFromVaRDef(libor_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeIndexFromVaRDef`

```java
public void removeIndexFromVaRDef(java.lang.String index_name) throws OException
```

Removes a specified index from the Delta VaR section of the VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the index to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveIndexByNameFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexFromVaRDef("LIBOR.USD"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeVolatilityFromVaRDef`

```java
public void removeVolatilityFromVaRDef(int vol_id) throws OException
```

Removes a specified volatility from the Vega VaR section of a VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_id - The id of the volatility to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveVolatilityFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityFromVaRDef(wti_vol_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeVolatilityFromVaRDef`

```java
public void removeVolatilityFromVaRDef(java.lang.String vol_name) throws OException
```

Removes a specified volatility from the Vega VaR section of a VaR Definition The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- vol_name - The name of the volatility to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveVolatilityByNameFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityFromVaRDef("WTI Volatility"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getVaRDefIndexMappings`

```java
public Table getVaRDefIndexMappings() throws OException
```

Retrieves the index mappings for the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefIndexMappings

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexMappings(); if (Table.isTableValid(idx_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Index Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexMap." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getVaRDefVolatilityMappings`

```java
public Table getVaRDefVolatilityMappings() throws OException
```

Retrieves the volatility mappings for the specified VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_GetVaRDefVolatilityMappings

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, vol_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } vol_data = var_def.getVaRDefVolatilityMappings(); if (Table.isTableValid(vol_data) == 0){ OConsole.oprint("ERROR: Unable To Get Vol Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_VolMap." + var_def_name + ".txt"; vol_data.printTableDumpToFile(file_name); vol_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addIndexMapToVaRDef`

```java
public int addIndexMapToVaRDef(int source_idx, int dest_idx) throws OException
```

Adds a specified index mapping to the Delta VaR section of a VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_idx - The id of the source index.
- dest_idx - The id of the destination index.

**Throws**
- OException

**AvsFunction:** VAR_AddIndexMapToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; int libor_id, varcurve_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); varcurve_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "JPMS.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef(libor_id, varcurve_id) == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addIndexMapToVaRDef`

```java
public int addIndexMapToVaRDef(java.lang.String source_idx, java.lang.String dest_idx) throws OException
```

Adds an index mapping to a VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_idx - The name of the source index.
- dest_idx - The name of the destination index.

**Throws**
- OException

**AvsFunction:** VAR_AddIndexMapByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef("LIBOR.USD", "JPMS.USD") == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeIndexMapFromVaRDef`

```java
public void removeIndexMapFromVaRDef(int source_idx) throws OException
```

Removes the specified index mapping from the Delta VaR section of a VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_idx - The id of the source index of the mapping to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveIndexMapFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexMapFromVaRDef(libor_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeIndexMapFromVaRDef`

```java
public void removeIndexMapFromVaRDef(java.lang.String source_idx) throws OException
```

Removes the specified index mapping from the Delta VaR section of a VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_idx - The name of the source index of the mapping to be removed.

**Throws**
- OException

**AvsFunction:** VAR_RemoveIndexMapByNameFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexMapFromVaRDef("LIBOR.USD"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityMapToVaRDef`

```java
public int addVolatilityMapToVaRDef(int source_idx, int dest_idx) throws OException
```

Add specified volatility mapping to Vega VaR section of VaR Definition Replace old one if an entry with same source_vol already exists. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_idx - The id of the source volatility.
- dest_idx - The id of the destination volatility.

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityMapToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, jpm_wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); jpm_wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "VOL_JPMWTI.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityMapToVaRDef(wti_vol_id, jpm_wti_vol_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `addVolatilityMapToVaRDef`

```java
public int addVolatilityMapToVaRDef(java.lang.String source_vol, java.lang.String dest_vol) throws OException
```

Add specified volatility mapping to Vega VaR section of VaR Definition Replace old one if an entry with same source_vol already exists. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_vol - The name of the source volatility.
- dest_vol - The name of the destination volatility.

**Throws**
- OException

**AvsFunction:** VAR_AddVolatilityMapByNameToVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int x, retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityMapToVaRDef("WTI Volatility", "VOL_JPMWTI.USD") == 0){ OConsole.oprint("ERROR: Failed to add volatility map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeVolatilityMapFromVaRDef`

```java
public void removeVolatilityMapFromVaRDef(int source_vol) throws OException
```

Removes specified volatility mapping from Vega VaR section of VaR Definition The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_vol - ID of source volatility

**Throws**
- OException

**AvsFunction:** VAR_RemoveVolatilityMapFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityMapFromVaRDef(wti_vol_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `removeVolatilityMapFromVaRDef`

```java
public void removeVolatilityMapFromVaRDef(java.lang.String source_vol) throws OException
```

Removes specified volatility mapping from Vega VaR section of VaR Definition. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- source_vol - Name of source volatility

**Throws**
- OException

**AvsFunction:** VAR_RemoveVolatilityMapByNameFromVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityMapFromVaRDef("WTI Volatility"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getGptData`

```java
public Table getGptData() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; ValueAtRisk var_def; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } gpt_data = var_def.getGptData(); gpt_data.viewTable(); var_def.releaseVaRDef(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getGptData`

```java
public Table getGptData(int bmo) throws OException
```

No description documented.

**Parameters**
- bmo -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; ValueAtRisk var_def; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } gpt_data = var_def.getGptData(0); gpt_data.viewTable(); var_def.releaseVaRDef(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getCorrelationMatrix`

```java
public Table getCorrelationMatrix() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GetCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, corr_matrix; ValueAtRisk var_def; corr_matrix = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } corr_matrix = var_def.getCorrelationMatrix(); corr_matrix.viewTable(); var_def.releaseVaRDef(); } corr_matrix.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getCorrelationMatrix`

```java
public Table getCorrelationMatrix(int bmo) throws OException
```

No description documented.

**Parameters**
- bmo -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GetCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, corr_matrix; ValueAtRisk var_def; corr_matrix = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } corr_matrix = var_def.getCorrelationMatrix(0); corr_matrix.viewTable(); var_def.releaseVaRDef(); } corr_matrix.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `newVaRDef`

```java
public static ValueAtRisk newVaRDef() throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** VAR_NewVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef(); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `newVaRDef`

```java
public static ValueAtRisk newVaRDef(java.lang.String name) throws OException
```

Create a new Value at Risk definition structure. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- name - String name for the VaR definition to be created.

**Throws**
- OException

**AvsFunction:** VAR_NewVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }

### `loadVaRDef`

```java
public static ValueAtRisk loadVaRDef(int var_def_id) throws OException
```

Reads a VaR Definition from the database, loads it into memory, and returns a pointer to it. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_def_id - The id of the VaR Definition to be loaded into memory.

**Throws**
- OException

**AvsFunction:** VAR_LoadVaRDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id, varcurve_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); varcurve_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "JPMS.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef(libor_id, varcurve_id) == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `loadVaRDef`

```java
public static ValueAtRisk loadVaRDef(java.lang.String var_def_name) throws OException
```

Reads a VaR Definition from the database, loads it into memory, and returns a pointer to it. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_def_name - The name of the VaR Definition to be loaded into memory.

**Throws**
- OException

**AvsFunction:** VAR_LoadVaRDefByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, cor_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } cor_data = var_def.getVaRDefCorrelations(); if (Table.isTableValid(cor_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Correlations for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Correlations." + var_def_name + ".txt"; cor_data.printTableDumpToFile(file_name); cor_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `importVaRDefs`

```java
public static int importVaRDefs( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** VAR_ImportVaRDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }

### `importVaRDefs`

```java
public static int importVaRDefs( Table file_names, Table var_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- var_list -

**Throws**
- OException

**AvsFunction:** VAR_ImportVaRDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs, var_list = Util.NULL_TABLE; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t, var_list) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }

### `importVaRDefs`

```java
public static int importVaRDefs( Table file_names, Table var_list, int replace_flag) throws OException
```

Imports VaR definitions from one or more text files. This function can be used to import definitions from text files that were created using exportVaRDefs . See exportVaRDefs for details on exporting VaR definitions to a text file. This is equivalent to the VaR Definition Import screen. Available in Version 5.2 and later. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names - A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING).
- var_list - (optional, default=0) A pointer to a table. The structure and contents are ignored.
- replace_flag - (optional, default=1) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** VAR_ImportVaRDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs, var_list = Util.NULL_TABLE; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t, var_list, 1) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }

### `importVaRDefs`

```java
public static int importVaRDefs(java.lang.String config_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** VAR_ImportVaRDefsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.importVaRDefs("Energy VaR Defs") == 0){ OConsole.oprint("ERROR importing volatility/correlation definitions\n"); } } }

### `importVaRDefs`

```java
public static int importVaRDefs(java.lang.String config_name, int replace_flag) throws OException
```

Imports VaR definitions from one or more text files. The files to be imported are specified within the VaR Import Configuration indicated by config_name. This function can be used to import definitions from text files that were created using exportVaRDefs . See exportVaRDefs for details on exporting volatility and correlation definitions to a text file. This is equivalent to the VaR Definition Import screen. Available in Version 5.2 and later. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - The name of a saved VaR Import Configuration.
- replace_flag - (optional, default=1) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** VAR_ImportVaRDefsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.importVaRDefs("Energy VaR Defs", 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation definitions\n"); } } }

### `exportVaRDefs`

```java
public static int exportVaRDefs( Table file_names, Table var_list) throws OException
```

Exports VaR definitions to a text file. This function can be used to export definitions from one Endur/Findur database to a text file that can then be used with importVaRDefs for importing into another database. See importVaRDefs for details on importing VaR definitions from a text file. This is equivalent to the VaR Definition Export screen. Available in Version 5.2 and later. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored.
- var_list - A pointer to a table with a list of VaR definitions to be exported. The table must have two columns: "selected" (COL_TYPE_ENUM.COL_INT) and"var id" (COL_TYPE_ENUM.COL_INT). The VaR definitions on rows where selected=1will be exported.

**Throws**
- OException

**AvsFunction:** VAR_ExportVaRDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table var_defs; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); var_defs = Table.tableNew(); var_defs.setTableName("var_def"); DBUserTable.load(var_defs); t.setColName(1, "var id"); if (ValueAtRisk.exportVaRDefs(t, var_defs) == 0){ OConsole.oprint("ERROR exporting VaR definitions\n"); } } }

### `exportVaRDefs`

```java
public static int exportVaRDefs(java.lang.String config_name) throws OException
```

Exports VaR definitions to a text file. The export file and the VaR definitions to be exported are specified within the VaR Export Configuration indicated by config_name. This function can be used to export definitions from one Endur/Findur database to a text file that can then be used with importVaRDefs for importing into another database. See importVaRDefs for details on importing VaR definitions from a text file. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - The name of a saved VaR Export Configuration.

**Throws**
- OException

**AvsFunction:** VAR_ExportVaRDefsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.exportVaRDefs("Energy VaR Defs") == 0){ OConsole.oprint("ERROR exporting VaR definitions\n"); } } }

### `computeVaR`

```java
public static double computeVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVaR`

```java
public static double computeVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVaR`

```java
public static double computeVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk, assuming a standard deviation of 1.0 The first version of this function is provided for backward compatibility and is analogous to: computeVaR (cor_matrix, gpt_info, 0.84, result_confidence,gamma_correction_on) Existing scripts should be changed to use the second (more explicit) version VAR_ComputeVar-2. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - correlation matrix this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Scaling factor to apply to computed parametric Value at Risk
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVaR`

```java
public static double computeVaR( Table cor_matrix, Table gpt_info, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeUnitSigmaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVaR`

```java
public static double computeVaR( Table cor_matrix, Table gpt_info, double output_scale, int var_method) throws OException
```

Computes the VaR for unit sigma. This is equivalent to the PFOLIO_RESULT_TYPE.VALUE_AT_RISK_RESULT (99) result. Please note that this function does not take cross-Gamma input values, so the VaR results are computed as if the cross-Gamma terms are zero. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - correlation matrix this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- output_scale - Scaling factor to apply to computed parametric Value at Risk
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]

**Throws**
- OException

**AvsFunction:** VAR_ComputeUnitSigmaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeDeltaVaR`

```java
public static double computeDeltaVaR( Table cor_matrix, Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeDeltaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeDeltaVaR`

```java
public static double computeDeltaVaR( Table cor_matrix, Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeDeltaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeDeltaVaR`

```java
public static double computeDeltaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeDeltaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeDeltaVaR`

```java
public static double computeDeltaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeDeltaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeDeltaVaR`

```java
public static double computeDeltaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk considering only the Delta component (ignores volatility risk factors). This is equivalent to the PFOLIO_RESULT_TYPE.DELTA_VAR_RESULT (167) result. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - correlation matrix this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: scaling factor to apply to computed parametric Value at Risk
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeDeltaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVegaVaR`

```java
public static double computeVegaVaR( Table cor_matrix, Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVegaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVegaVaR`

```java
public static double computeVegaVaR( Table cor_matrix, Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVegaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVegaVaR`

```java
public static double computeVegaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVegaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVegaVaR`

```java
public static double computeVegaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVegaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeVegaVaR`

```java
public static double computeVegaVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk considering only the Vega component (ignores index risk factors). This is equivalent to the PFOLIO_RESULT_TYPE.VEGA_VAR_RESULT (168) result. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - correlation matrix this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: Scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: Scaling factor to apply to computed parametric Value at Risk
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeVegaVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexVaR`

```java
public static Table computeIndexVaR( Table cor_matrix, Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexVaR`

```java
public static Table computeIndexVaR( Table cor_matrix, Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexVaR`

```java
public static Table computeIndexVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexVaR`

```java
public static Table computeIndexVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexVaR`

```java
public static Table computeIndexVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk grouping risk factors by index (ignores volatility risk factors) This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_INDEX_RESULT (134) result. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - This must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: scaling factor to apply to computed parametric Value at Risk value
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityVaR`

```java
public static Table computeVolatilityVaR( Table cor_matrix, Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityVaR`

```java
public static Table computeVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityVaR`

```java
public static Table computeVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityVaR`

```java
public static Table computeVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityVaR`

```java
public static Table computeVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk grouping risk factors by volatility (ignores index risk factors). This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_VOL_RESULT (135) result The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - correlation matrix this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: Scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: Scaling factor to apply to computed parametric Value at Risk
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityVaR`

```java
public static Table computeIndexAndVolatilityVaR( Table cor_matrix, Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityVaR`

```java
public static Table computeIndexAndVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityVaR`

```java
public static Table computeIndexAndVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityVaR`

```java
public static Table computeIndexAndVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix -
- gpt_info -
- input_scale -
- output_scale -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityVaR`

```java
public static Table computeIndexAndVolatilityVaR( Table cor_matrix, Table gpt_info, double input_scale, double output_scale, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk grouping risk factors by index and volatility. This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_INDEX_RESULT (134) and PFOLIO_RESULT_TYPE.VAR_BY_VOL_RESULT (135) results. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_matrix - This must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: scaling factor to apply to computed parametric Value at Risk value
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexGptVaR`

```java
public static Table computeIndexGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk for each individual index-based risk factor (ignores volatility-based risk factors) This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_INDEX_GRIDPOINT_RESULT (131) result. If the correlation matrix is not specified, then the marginal and component VaR for each grid point are not computed. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: Scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: Scaling factor to apply to computed parametric Value at Risk value
- cor_matrix - Optional: This must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.84134474); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeVolatilityGptVaR`

```java
public static Table computeVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk for each individual volatility-based risk factor (ignores index-based risk factors). This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_VOL_GRIDPOINT_RESULT (132) result. If the correlation matrix is not specified, then the marginal and component VaR for each grid point are not computed. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - Optional: scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - Optional: scaling factor to apply to computed parametric Value at Risk value
- cor_matrix - Optional: This must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeIndexAndVolatilityGptVaR`

```java
public static Table computeIndexAndVolatilityGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method, double confidence) throws OException
```

gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table. input_scale - Optional: Scaling factor to apply to risk factor volatilities (gpt_sigma) output_scale - Optional: Scaling factor to apply to computed parametric Value at Risk value cor_matrix - Optional: This must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix (). var_method - Optional: Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4] confidence - Optional: Confidence level for calculation. Valid values are between 0 and 1, exclusive. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - scaling factor to apply to computed parametric Value at Risk value
- cor_matrix - correlation matrix - this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- var_method - Parametric Value at Risk Method, which is one of the following [CF = Cornish-Fisher]: VAR_METHODS.VAR_MTHD_DELTA [0] VAR_METHODS.VAR_MTHD_DELTA_GAMMA [1] VAR_METHODS.VAR_MTHD_DELTA_CROSS_GAMMA [2] VAR_METHODS.VAR_MTHD_CF_DELTA_GAMMA [3] VAR_METHODS.VAR_MTHD_CF_DELTA_CROSS_GAMMA [4]
- confidence - (optional, default=0.84134474) The degree of assurance that a specified failure rate is not exceeded. Valid values are between 0 and 1, exclusive.

**Throws**
- OException

**AvsFunction:** VAR_ComputeIndexAndVolatilityGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info, double input_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info, double input_scale, double output_scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info -
- input_scale -
- output_scale -
- cor_matrix -
- var_method -

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix, 0); } }

### `computeGptVaR`

```java
public static Table computeGptVaR( Table gpt_info, double input_scale, double output_scale, Table cor_matrix, int var_method, double confidence) throws OException
```

Computes overall Parametric Value at Risk for each individual index-based risk factor (ignores volatility-based risk factors). This is equivalent to the PFOLIO_RESULT_TYPE.VAR_BY_INDEX_GRIDPOINT_RESULT (131) result. If the correlation matrix is not specified, then the marginal and component VaR for each grid point are not computed. This function is obsolete. The function computeIndexGptVaR () should be used instead. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. A flag indicating whether or not to use gamma correction MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gpt_info - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- input_scale - scaling factor to apply to risk factor volatilities (gpt_sigma)
- output_scale - scaling factor to apply to computed parametric Value at Risk value
- cor_matrix - correlation matrix - this must be a square matrix with the number and order of rows and columns matching the number of rows in gpt_info. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- var_method -
- confidence - Confidence level for calculation. Valid values are between 0 and 1, exclusive. data_confidence - The confidence level that the gpt_info is specified in (between 0.0 and 1.0, exclusive). result_confidence - The confidence level to specify the output in(between 0.0 and 1.0, exclusive).

**Throws**
- OException

**AvsFunction:** VAR_ComputeGptVaR

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix, 0, 0.0); } }

### `getGptDataById`

```java
public static Table getGptDataById(int var_def_id) throws OException
```

No description documented.

**Parameters**
- var_def_id -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDefById

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataById(var_def_id); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getGptDataById`

```java
public static Table getGptDataById(int var_def_id, int bmo) throws OException
```

No description documented.

**Parameters**
- var_def_id -
- bmo -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDefById

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataById(var_def_id, 0); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getGptDataByName`

```java
public static Table getGptDataByName(java.lang.String var_def_name) throws OException
```

No description documented.

**Parameters**
- var_def_name -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDefByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataByName(var_def_name); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `getGptDataByName`

```java
public static Table getGptDataByName(java.lang.String var_def_name, int bmo) throws OException
```

No description documented.

**Parameters**
- var_def_name -
- bmo -

**Throws**
- OException

**AvsFunction:** SCRIPT_VAR_GptDataForVaRDefByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataByName(var_def_name, 0); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }

### `decomposeCorrelationMatrix`

```java
public static Table decomposeCorrelationMatrix( Table cor_mtx) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_mtx -

**Throws**
- OException

**AvsFunction:** VAR_DecomposeCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `decomposeCorrelationMatrix`

```java
public static Table decomposeCorrelationMatrix( Table cor_mtx, int method) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_mtx -
- method -

**Throws**
- OException

**AvsFunction:** VAR_DecomposeCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `decomposeCorrelationMatrix`

```java
public static Table decomposeCorrelationMatrix( Table cor_mtx, int method, double pca_level) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_mtx -
- method -
- pca_level -

**Throws**
- OException

**AvsFunction:** VAR_DecomposeCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0, 0.0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `decomposeCorrelationMatrix`

```java
public static Table decomposeCorrelationMatrix( Table cor_mtx, int method, double pca_level, int verify_flag) throws OException
```

Decomposes a given a correlation matrix (using a method specified in the arguments) to produce a table containing the results. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- cor_mtx - This must be a square matrix. This input is generally taken from the PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT (136) result or from the function getCorrelationMatrix ().
- method - Optional: decomposition method, which is one of: MCVAR_DECOMP_METHOD.MCVAR_DECOMP_METHOD_CHOLESKY [0] MCVAR_DECOMP_METHOD.MCVAR_DECOMP_METHOD_EIGENVALUE [1] MCVAR_DECOMP_METHOD.MCVAR_DECOMP_METHOD_SINGULAR_VALUE [2]
- pca_level - Optional: Principal Component Analysis level. Valid values are between 0 and 1, inclusive.
- verify_flag -

**Throws**
- OException

**AvsFunction:** VAR_DecomposeCorrelationMatrix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0, 0.0, 0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getShockVectorForTrial`

```java
public static Table getShockVectorForTrial( Table var_gpts, Table decomp, double seed, int trial_num) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_gpts -
- decomp -
- seed -
- trial_num -

**Throws**
- OException

**AvsFunction:** VAR_GetShockVectorForTrial

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getShockVectorForTrial`

```java
public static Table getShockVectorForTrial( Table var_gpts, Table decomp, double seed, int trial_num, double scale) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_gpts -
- decomp -
- seed -
- trial_num -
- scale -

**Throws**
- OException

**AvsFunction:** VAR_GetShockVectorForTrial

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10, 0.0); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

### `getShockVectorForTrial`

```java
public static Table getShockVectorForTrial( Table var_gpts, Table decomp, double seed, int trial_num, double scale, int assume_lognormal) throws OException
```

This function computes the risk factor shifts for a particular Monte Carlo VaR trial. It generates a random number vector which has the sigma as defined in VaR grid point table, and is correlated as defined by the correlation matrix. The Value_At_Risk license is required for this function to compile in V8.0R1 and up. decomposed correlation matrix. This is generally the output of decomposeCorrelationMatrix (). See decomposeCorrelationMatrix () for the format of this table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- var_gpts - VaR risk factor information. This is generally taken from the PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT (133) result or from the function getGptData (). See getGptData () for the format of the table.
- decomp - decomposed correlation matrix. This is generally the output of decomposeCorrelationMatrix (). See decomposeCorrelationMatrix () for the format of this table.
- seed - Seed value for random number generator
- trial_num - Monte Carlo VaR trial number
- scale - scaling factor to apply to risk factor volatilities
- assume_lognormal - flag indicating whether the risk factors in var_gpts should be considered lognormal. (Argument available in V8.0 and above)

**Throws**
- OException

**AvsFunction:** VAR_GetShockVectorForTrial

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10, 0.0, 0); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityMapFromVaRDef("WTI Volatility"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id, market; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def, copy_var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select vol_def.index_id, vol_def.vol_id, vol_name, idx_def.market " + " from vol_def, idx_def where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and idx_def.index_id = vol_def.index_id " + " and idx_def.db_status = 1"; try { DBaseTable.execISql(idx_vol_list, sql_str); }if (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR Non-Commodity Indexes"); copy_var_def = var_def.copyVaRDef(); copy_var_def.setVaRDefName("MyVaR - Commodity Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); market = idx_vol_list.getInt(4, x); if (market == IDX_MARKET_ENUM.IDX_MARKET_COMMODITIES.toInt()){ retval = copy_var_def.addIndexToVaRDef(index_id, vol_id); } else { retval = var_def.addIndexToVaRDef(index_id, vol_id); if (retval == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Non-Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } if (copy_var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); copy_var_def.releaseVaRDef(); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ValueAtRisk var_def; var_def = ValueAtRisk.loadVaRDef(20001); var_def.addIndexToVaRDef("VAR_WTI_NYM", "VOL_VAR_WTI_NYM", "Monthly"); if (var_def.saveVaRDef() != 0){ OConsole.oprint("Error saving VaR definition\n"); } var_def.releaseVaRDef(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, cor_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } cor_data = var_def.getVaRDefCorrelations(); if (Table.isTableValid(cor_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Correlations for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Correlations." + var_def_name + ".txt"; cor_data.printTableDumpToFile(file_name); cor_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id, market; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def, copy_var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select vol_def.index_id, vol_def.vol_id, vol_name, idx_def.market " + " from vol_def, idx_def where vol_def.db_status = 1 " + " and vol_def.def_type = 0" + " and idx_def.index_id = vol_def.index_id " + " and idx_def.db_status = 1"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR Non-Commodity Indexes"); copy_var_def = var_def.copyVaRDef(); copy_var_def.setVaRDefName("MyVaR - Commodity Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); market = idx_vol_list.getInt(4, x); if (market == IDX_MARKET_ENUM.IDX_MARKET_COMMODITIES.toInt()){ retval = copy_var_def.addIndexToVaRDef(index_id, vol_id); } else { retval = var_def.addIndexToVaRDef(index_id, vol_id); if (retval == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Non-Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } if (copy_var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save Commodity VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); copy_var_def.releaseVaRDef(); Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexMappings(); if (Table.isTableValid(idx_data) == 0){ OConsole.oprint("ERROR: Unable To Get Index Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexMap." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexDatasets(); if (Table.isTableValid(idx_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Index Datasets for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexData." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, vol_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } vol_data = var_def.getVaRDefVolatilityDatasets(); if (Table.isTableValid(vol_data) == 0){ OConsole.oprint("ERROR: Unable To Get Vol Data for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_VolData." + var_def_name + ".txt"; vol_data.printTableDumpToFile(file_name); vol_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, cor_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_data = var_def.getVaRDefCorrelations(); if (Table.isTableValid(cor_data) == 0){ OConsole.oprint("ERROR: Unable To Get Correlations for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Correlations." + var_def_name + ".txt"; cor_data.printTableDumpToFile(file_name); cor_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol; int index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id, 0) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name) == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name, vol_name) == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, sql_str); } catch (OException exception){ OConsole.oprint("ERROR: Failed to Load Index/Volatility List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); if (var_def.addIndexToVaRDef(idx_name, vol_name, "") == 0){ err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id, wti_vov_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef(wti_vol_id, wti_vov_id, wti_vov_shadow_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility", "WTI Volatility-on-Volatility") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, wti_vov_id, wti_vov_shadow_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); wti_vov_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility"); wti_vov_shadow_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility-on-Volatility Shadow"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityToVaRDef("WTI Volatility", "WTI Volatility-on-Volatility", "WTI Volatility-on-Volatility Shadow") == 0){ OConsole.oprint("ERROR: Failed to add volatility to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexFromVaRDef(libor_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexFromVaRDef("LIBOR.USD"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityFromVaRDef(wti_vol_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityFromVaRDef("WTI Volatility"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, idx_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_name); if (var_def == Util.NULL_VAR_DEF){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } idx_data = var_def.getVaRDefIndexMappings(); if (Table.isTableValid(idx_data) == 0){ var_def_id = var_def.getVaRDefID(); OConsole.oprint("ERROR: Unable To Get Index Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_IndexMap." + var_def_name + ".txt"; idx_data.printTableDumpToFile(file_name); idx_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name, file_name; int retval, num_var_defs, var_def_id; Table var_list, vol_data; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); var_def_name = var_list.getString(2, x); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + "/" + var_def_id + ".\n"); continue; } vol_data = var_def.getVaRDefVolatilityMappings(); if (Table.isTableValid(vol_data) == 0){ OConsole.oprint("ERROR: Unable To Get Vol Mappings for " + var_def_name + "/" + var_def_id + ".\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_VolMap." + var_def_name + ".txt"; vol_data.printTableDumpToFile(file_name); vol_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; int libor_id, varcurve_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); varcurve_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "JPMS.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef(libor_id, varcurve_id) == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef("LIBOR.USD", "JPMS.USD") == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexMapFromVaRDef(libor_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeIndexMapFromVaRDef("LIBOR.USD"); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id, jpm_wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); jpm_wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "VOL_JPMWTI.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityMapToVaRDef(wti_vol_id, jpm_wti_vol_id) == 0){ OConsole.oprint("ERROR: Failed to add volatility map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int x, retval, num_var_defs, var_def_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addVolatilityMapToVaRDef("WTI Volatility", "VOL_JPMWTI.USD") == 0){ OConsole.oprint("ERROR: Failed to add volatility map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, wti_vol_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } wti_vol_id = Ref.getValue(SHM_USR_TABLES_ENUM.VOLATILITY_TABLE, "WTI Volatility"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } var_def.removeVolatilityMapFromVaRDef(wti_vol_id); if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; ValueAtRisk var_def; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } gpt_data = var_def.getGptData(); gpt_data.viewTable(); var_def.releaseVaRDef(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; ValueAtRisk var_def; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } gpt_data = var_def.getGptData(0); gpt_data.viewTable(); var_def.releaseVaRDef(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, corr_matrix; ValueAtRisk var_def; corr_matrix = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } corr_matrix = var_def.getCorrelationMatrix(); corr_matrix.viewTable(); var_def.releaseVaRDef(); } corr_matrix.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, corr_matrix; ValueAtRisk var_def; corr_matrix = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } corr_matrix = var_def.getCorrelationMatrix(0); corr_matrix.viewTable(); var_def.releaseVaRDef(); } corr_matrix.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef(); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval, num_idx_vol, index_id, vol_id; String sql_str, idx_name, vol_name, err_str; ValueAtRisk var_def; Table idx_vol_list; idx_vol_list = Table.tableNew(); sql_str = "select index_id, vol_id, vol_name " + " from vol_def where db_status = 1 and def_type = 0"; try { DBaseTable.execISql(idx_vol_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); idx_vol_list.destroy(); Util.exitFail(); } var_def = ValueAtRisk.newVaRDef("MyVaR-All Indexes"); num_idx_vol = idx_vol_list.getNumRows(); for (int x = 1; x <= num_idx_vol; x++){ index_id = idx_vol_list.getInt(1, x); vol_id = idx_vol_list.getInt(2, x); if (var_def.addIndexToVaRDef(index_id, vol_id) == 0){ idx_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); vol_name = idx_vol_list.getString(3, x); err_str = "ERROR: Failed to Add " + idx_name + "/" + vol_name + " to VaR Def\n"; OConsole.oprint(err_str); continue; } } if (var_def.saveVaRDef() == 0){ err_str = "ERROR: Failed to Save VaR Def\n"; OConsole.oprint(err_str); var_def.releaseVaRDef(); idx_vol_list.destroy(); Util.exitFail(); } idx_vol_list.destroy(); var_def.releaseVaRDef(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id, libor_id, varcurve_id; Table var_list; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } libor_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); varcurve_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "JPMS.USD"); num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } if (var_def.addIndexMapToVaRDef(libor_id, varcurve_id) == 0){ OConsole.oprint("ERROR: Failed to add index map to VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } if (var_def.saveVaRDef() == 0){ OConsole.oprint("ERROR: Failed saving VaR definition " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs, var_list = Util.NULL_TABLE; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t, var_list) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t, var_defs, var_list = Util.NULL_TABLE; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(2); t.setString(1, 1, "c:/tmp/file1.imp"); t.setString(1, 2, "c:/tmp/file2.imp"); if (ValueAtRisk.importVaRDefs(t, var_list, 1) == 0){ OConsole.oprint("ERROR importing VaR definitions\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.importVaRDefs("Energy VaR Defs") == 0){ OConsole.oprint("ERROR importing volatility/correlation definitions\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.importVaRDefs("Energy VaR Defs", 1) == 0){ OConsole.oprint("ERROR importing volatility/correlation definitions\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table var_defs; t = Table.tableNew(); t.addCol("file_name", COL_TYPE_ENUM.COL_STRING); t.addNumRows(1); t.setString(1, 1, "c:/tmp/file1.imp"); var_defs = Table.tableNew(); var_defs.setTableName("var_def"); DBUserTable.load(var_defs); t.setColName(1, "var id"); if (ValueAtRisk.exportVaRDefs(t, var_defs) == 0){ OConsole.oprint("ERROR exporting VaR definitions\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (ValueAtRisk.exportVaRDefs("Energy VaR Defs") == 0){ OConsole.oprint("ERROR exporting VaR definitions\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVaR(cor_mtx, var_gpts, 0.99, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ var_def_name = var_list.getString(2, x); OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeDeltaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; double var; String var_def_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } var_list.addCol("var", COL_TYPE_ENUM.COL_DOUBLE); num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var = ValueAtRisk.computeVegaVaR(cor_mtx, var_gpts, 0.0, 0.0, 0, 0.0); var_list.setDouble(3, x, var); var_def.releaseVaRDef(); } var_list.viewTable(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityVaR(var_gpts, cor_mtx, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityVaR(cor_mtx, var_gpts, 1.0, 1.6449, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.84134474); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int num_var, retval, var_def_id; String var_def_name, file_name; ValueAtRisk var_def; Table var_gpts, cor_mtx, var_list, var_data; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var = var_list.getNumRows(); for (int x = 1; x <= num_var; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable to Load VaR Defintion " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_gpts = var_def.getGptData(); if (Table.isTableValid(var_gpts) == 0){ OConsole.oprint("ERROR: Unable to Load Gpt Data for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Load Correlation Matrix for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } var_data = ValueAtRisk.computeIndexAndVolatilityGptVaR(var_gpts, 1.0, 1.6449, cor_mtx, 0, 0.0); if (Table.isTableValid(var_data) == 0){ OConsole.oprint("ERROR: Unable to Compute Index/Vol Gpt VaR for " + var_def_name + "\n"); var_def.releaseVaRDef(); continue; } file_name = "VAR_Export." + var_def_name + ".txt"; var_data.printTableDumpToFile(file_name); var_data.destroy(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix, 0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table scen_gen_results, sim_today = Util.NULL_TABLE, cor_matrix, gpt_table, var_tbl; int scen_row = 0, matrix_row, raw_gpt_row; scen_gen_results = SimResult.getGenResults(sim_today, scen_row); matrix_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_CORRELATION_MATRIX_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); cor_matrix = scen_gen_results.getTable("result", matrix_row); raw_gpt_row = scen_gen_results.findInt(RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE.toInt(), PFOLIO_RESULT_TYPE.VAR_RAW_GPT_INFO_RESULT.toInt(), SEARCH_ENUM.FIRST_IN_GROUP); gpt_table = scen_gen_results.getTable("result", raw_gpt_row); var_tbl = ValueAtRisk.computeGptVaR (gpt_table, 1.0, 1.6449, cor_matrix, 0, 0.0); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataById(var_def_id); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataById(var_def_id, 0); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataByName(var_def_name); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, gpt_data; gpt_data = Table.tableNew(); var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); gpt_data = ValueAtRisk.getGptDataByName(var_def_name, 0); gpt_data.viewTable(); } gpt_data.destroy(); var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0, 0.0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx, 0, 0.0, 0); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); decomp_matrix.destroy(); decomp_matrix.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10, 0.0); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String var_def_name; int retval, num_var_defs, var_def_id; Table var_list, cor_mtx, decomp_matrix, var_gpt_data; Table shock_vector; ValueAtRisk var_def; var_list = Table.tableNew(); try { DBaseTable.execISql(var_list, "select var_def_id, var_def_name from var_def"); } catch (OException exception){ OConsole.oprint("ERROR: Unable to Load VaR Definition List.\n"); var_list.destroy(); Util.exitFail(); } num_var_defs = var_list.getNumRows(); for (int x = 1; x <= num_var_defs; x++){ var_def_id = var_list.getInt(1, x); var_def_name = var_list.getString(2, x); var_def = ValueAtRisk.loadVaRDef(var_def_id); if (var_def == Util.NULL_VAR_DEF){ OConsole.oprint("ERROR: Unable To Load VaR Definition " + var_def_name + ".\n"); continue; } cor_mtx = var_def.getCorrelationMatrix(); if (Table.isTableValid(cor_mtx) == 0){ OConsole.oprint("ERROR: Unable to Get Correlation Matrix for " + var_def_name + ".\n"); var_def.releaseVaRDef(); continue; } decomp_matrix = ValueAtRisk.decomposeCorrelationMatrix(cor_mtx); if (Table.isTableValid(decomp_matrix) == 0){ OConsole.oprint("ERROR: Unable to Decompose Correlation Matrix for " + var_def_name + ".\n"); cor_mtx.destroy(); var_def.releaseVaRDef(); continue; } var_gpt_data = var_def.getGptData(); if (Table.isTableValid(var_gpt_data) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_def.releaseVaRDef(); continue; } shock_vector = ValueAtRisk.getShockVectorForTrial(var_gpt_data, decomp_matrix, 12345.0, 10, 0.0, 0); if (Table.isTableValid(shock_vector) == 0){ OConsole.oprint("ERROR: Unable to Get VaR Data for " + var_def_name + ".\n"); cor_mtx.destroy(); decomp_matrix.destroy(); var_gpt_data.destroy(); var_def.releaseVaRDef(); continue; } cor_mtx.destroy(); var_gpt_data.destroy(); decomp_matrix.destroy(); shock_vector.destroy(); shock_vector.viewTable(); var_def.releaseVaRDef(); } var_list.destroy(); Util.exitSucceed(); } }
```

## Provenance

Embedded pages: `ValueAtRisk.html`, `ValueAtRisk_1.html`
