# Index

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Index extends OIntPtr`

This class provides functionality for handling market indexes used to structure instruments and deals.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static Index wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `getComponent`

```java
public static int getComponent(int index_id) throws OException
```

Gets the component id for the specified index. The component id can be formatted with the IDX_COMPONENT reference table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index from which to get the component id.

**Throws**
- OException

**AvsFunction:** INDEX_GetComponent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int idx_component; int index_loop; String index_name; Table proj_index; proj_index = Table.tableNew(); DBaseTable.loadFromDbWithSQL(proj_index, "distinct index_id, index_name", "idx_def", "db_status = 1 and index_status = 2"); proj_index.addCol( "idx_component", COL_TYPE_ENUM.COL_INT); for(index_loop = 1; index_loop <= proj_index.getNumRows(); index_loop++) { index_id = proj_index.getInt( "index_id", index_loop); index_name = proj_index.getString( "index_name", index_loop); // Alternatively, you can use index_name instead of index_id idx_component = Index.getComponent(index_id); // idx_component = Index.getComponent(index_name); proj_index.setInt( "idx_component", index_loop, idx_component); } proj_index.destroy(); } }

### `getComponent`

```java
public static int getComponent(java.lang.String index_name) throws OException
```

Gets the component id for the specified index. The component id can be formatted with the IDX_COMPONENT reference table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index from which to get the component id.

**Throws**
- OException

**AvsFunction:** INDEX_GetComponentByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int idx_component; int index_loop; String index_name; Table proj_index; proj_index = Table.tableNew(); proj_index.loadFromDbWithSQL("distinct index_id, index_name", "idx_def", "db_status = 1 and index_status = 2"); proj_index.addCol("idx_component", COL_TYPE_ENUM.COL_INT); for(index_loop = 1; index_loop <= proj_index.getNumRows(); index_loop++) { index_id = proj_index.getIntN("index_id", index_loop); index_name = proj_index.getStringN("index_name", index_loop); // Alternatively, you can use index_name instead of index_id idx_component = Index.getComponent(index_id); // idx_component = INDEX_GetComponent(index_name); proj_index.getIntN("idx_component", index_loop, idx_component); } proj_index.destroy(); } }

### `getContractSize`

```java
public static double getContractSize(int index_id) throws OException
```

This function gets the standard contract size for the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index from which to get the contract size.

**Throws**
- OException

**AvsFunction:** INDEX_GetContractSize

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); double contract_size = Index.getContractSize(index_id); OConsole.oprint("Standard Contract Size is " + contract_size + "\n"); Util.exitSucceed(); } }

### `getContractSize`

```java
public static double getContractSize(java.lang.String index_name) throws OException
```

This function gets the standard contract size for the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index from which to get the contract size.

**Throws**
- OException

**AvsFunction:** INDEX_GetContractSizeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); double contract_size = Index.getContractSize(index_id); OConsole.oprint("Standard Contract Size is " + contract_size + "\n"); Util.exitSucceed(); } }

### `getGroup`

```java
public static int getGroup(int index_id) throws OException
```

Gets the id of the index group associated with the specified index. The returned index group id can be formatted with the SHM_USR_TABLES_ENUM.IDX_GROUP_TABLE. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which the index group will be returned.

**Throws**
- OException

**AvsFunction:** shm_get_index_group

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table proj_idx; String deal_loop, idx_group; proj_idx = Table.tableNew(); for(deal_loop = 1; deal_loop <= output.getNumRows(); deal_loop++) { proj_idx = output.getInt( "proj_idx", deal_loop); idx_group = Index.getGroup(proj_idx); output.setInt( "commodity", deal_loop, idx_group); } } }

### `getGroup`

```java
public static int getGroup(java.lang.String index_name) throws OException
```

Gets the id of the index group associated with the specified index. The returned index group id can be formatted with the SHM_USR_TABLES_ENUM.IDX_GROUP_TABLE. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which the index group will be returned.

**Throws**
- OException

**AvsFunction:** shm_get_index_group_by_name

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table proj_idx; String deal_loop, idx_group; proj_idx = Table.tableNew(); for(deal_loop = 1; deal_loop <= output.getNumRows(); deal_loop++) { proj_idx = output.getInt( "proj_idx", deal_loop); idx_group = Index.getGroup(proj_idx); output.setInt( "commodity", deal_loop, idx_group); } } }

### `getSubgroupByName`

```java
public static int getSubgroupByName(java.lang.String index_name) throws OException
```

Gets the id of the index subgroup associated with the specified index by name. The returned index subgroup id can be formatted with the SHM_USR_TABLES_ENUM.IDX_SUBGROUP_TABLE. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which the index subgroup will be returned.

**Throws**
- OException

**AvsFunction:** INDEX_GetSubgroupByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table proj_idx, idx_subgroup; proj_inx = Table.tableNew(); for(i = 1; i <= proj_idx.getNumRows(); i++) { proj_idx = Table.getString( "proj_idx", i); idx_subgroup = Index.getSubgroupByName(proj_idx); Table.setInt( "subgroup", i, idx_subgroup); } } }

### `importIndex`

```java
public static int importIndex(int index_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(int index_id, int close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- close -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(int index_id, int close, int config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- close -
- config -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(int index_id, int close, int config, int remove_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- close -
- config -
- remove_file -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(int index_id, int close, int config, int remove_file, int closing_dataset_id) throws OException
```

This legacy function has been left in the System for backwards compatability only, use importData . Imports grid point values from a text file for the specified index and saves the data in either the Universal dataset or today's Closing dataset. The close parameter determines whether the Universal or Closing dataset is updated and determines the import file path. The import file name must match the name of the specified index and it must have a ".imp" extension. For example, if the name of the index specified by index_id is "LIBOR.USD" then the import filename must be "LIBOR.USD.imp." The config parameter controls the "active" flag on all of the grid points. The remove_file flag controls whether the import file is kept or deleted when the import is done. This function is only used with the Market Manager-->Misc-->Old Import. The function importDataFromFile should be used instead. Note for OpenJVS function users, this function should be used ONLY in versions V52R3 and below. In V5.3R1 and up, use importData (however, it IS acceptable to retain the function in legacy scripts--backward compatibility will be maintained in this case). In the event of overlapping grid points (i.e. in which the dates coincide), the importIndex will only take the value of the grid point with the highest priority, as configured in the priority level field on the respective grid points' definition screen. Note: This function has been superceded by loadAllGpts functions; consider replacing importIndex with that function, particularly in this case. The environmental variable AB_IMPORT_CLOSE (Thanks Cindy) may not have been set correctly in the v7.0 cut at Regions. This variable contains the path indicating where the import files are saved. importIndex requires that this variable exist and be populated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which input values will be imported.
- close - (optional, default=0) A flag to control whether Universal or Closing data will be updated and to control the directory path of the import file. If close=0, the import file path will be set to the value of the AB_IMPORT_INTRA environment variable and the index's Universal dataset will be updated. If close=1, the path will be set to the value of the AB_IMPORT_CLOSE environment variable and today's Closing dataset for the index will be updated.
- config - (optional, default=0) A flag to control the "active" flag on all of the grid points. If config=1, the active flag will be turned on. This is like selecting the View->Input option from an index input window and putting a check in the active column for every grid point. If config=0 the "active" flag will be turned off. Gridpoints are deactivated if there is no data for the gridpoint in the import file. This flag provides similar functionality, although allows you to globally (for the index) set the active flag independent of grid point data. Essentially, this allows you to turn on/off the active flag for all imported indexes.
- remove_file - (optional, default=1) A flag to control whether the import file is kept or deleted when the import is done. If remove_file=1, the import file will be deleted. If remove_file=0, it will be kept.
- closing_dataset_id - If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING. Added in V90R1.

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0, //remove_file? 1); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(java.lang.String index_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndexByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(java.lang.String index_name, int close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- close -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndexByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(java.lang.String index_name, int close, int config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- close -
- config -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndexByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(java.lang.String index_name, int close, int config, int remove_file) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- close -
- config -
- remove_file -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndexByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0); } // cleanup indexes.destroy(); } }

### `importIndex`

```java
public static int importIndex(java.lang.String index_name, int close, int config, int remove_file, int closing_dataset_id) throws OException
```

This function has been left in the System for backwards compatability only, please use importData (5.3R1+), instead. Imports grid point values from a text file for the specified index and saves the data in either the Universal dataset or today's Closing dataset. Specifications for the import file are described in the document MARKET_Index_Importing_Setup.x.x.doc. The close parameter determines whether the Universal or Closing dataset is updated and determines the import file path. The import file name must match the name of the specified index and it must have a ".imp" extension. For example, if index_name = "LIBOR.USD"then the import file name must be "LIBOR.USD.imp." The config parameter controls the "active" flag on all of the grid points. The remove_file flag controls whether the import file is kept or deleted when the import is done. This function is only used with the Market Manager-->Misc-->Old Import. The function importDataFromFile should be used instead. This function (ABS Only) should be used ONLY in versions V52R3 and below. In V5.3R1 and up, use importData (however, it IS acceptable to retain the function in legacy scripts--backward compatibility will be maintained in this case). The environmental variable AB_IMPORT_CLOSE (Thanks Cindy) may not have been set correctly in the v7.0 cut at Regions. This variable contains the path indicating where the import files are saved. importIndex requires that this variable exist and be populated. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which input values will be imported.
- close - (optional, default=0) A flag to control whether Universal or Closing data will be updated and to control the directory path of the import file. If close=0, the import file path will be set to the value of the AB_IMPORT_INTRA environment variable and the index's Universal dataset will be updated. If close=1, the path will be set to the value of the AB_IMPORT_CLOSE environment variable and today's Closing dataset for the index will be updated.
- config - (optional, default=0) A flag to control the "active" flag on all of the grid points. If config=1, the active flag will be turned on. This is like selecting the View->Input option from an index input window and putting a check in the active column for every grid point. If config=0 the "active" flag will be turned off. Gridpoints are deactivated if there is no data for the gridpoint in the import file. This flag provides similar functionality, although allows you to globally (for the index) set the active flag independent of grid point data. Essentially, this allows you to turn on/off the active flag for all imported indexes.
- remove_file - (optional, default=1) A flag to control whether the import file is kept or deleted when the import is done. If remove_file=1, the import file will be deleted. If remove_file=0, it will be kept. closing_dataset_id (V90R1+) - If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** INDEX_ImportIndexByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0, //remove_file? 1); } // cleanup indexes.destroy(); } }

### `refreshList`

```java
public static int refreshList( Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** refresh_index_list

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshList(t); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshList Failed." ) ); } t.destroy(); } }

### `refreshList`

```java
public static int refreshList( Table table, int force_refresh) throws OException
```

For all indexes in the "table" argument, this function refreshes the index definition and market data from the cache engine. If an index is not currently published, the definition and universal dataset will be loaded from the database. A published index is one that's already loaded and available to the session for pricing trades. A "session" is a single instance of a running Endur or Findur application. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table in memory containing the list of indexes to be refreshed. The first column must be of type COL_TYPE_ENUM.COL_INT and must contain the index id.
- force_refresh - 0 = only recalculate indexes 1 = Refresh as per the above description.

**Throws**
- OException

**AvsFunction:** refresh_index_list

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshList( t, 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshList Failed." ) ); } t.destroy(); } }

### `getDateSeqLabel`

```java
public static java.lang.String getDateSeqLabel(int index_id) throws OException
```

This function gets the date sequence from the index definition for the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index from which to get the date sequence label.

**Throws**
- OException

**AvsFunction:** INDEX_GetDateSeqLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); String date_seq_label = Index.getDateSeqLabel(index_id); OConsole.oprint("The Date Sequence Label is " + date_seq_label + "\n"); } }

### `getDateSeqLabel`

```java
public static java.lang.String getDateSeqLabel(java.lang.String index_id) throws OException
```

This function gets the date sequence from the index definition for the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -

**Throws**
- OException

**AvsFunction:** INDEX_GetDateSeqLabelByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); String date_seq_label = Index.getDateSeqLabel(index_id); OConsole.oprint("The Date Sequence Label is " + date_seq_label + "\n"); } }

### `calc`

```java
public static int calc(int index_id) throws OException
```

Calculates output values for the specified index. This function duplicates the behavior of pressing the Calc - F1 button on an index input screen. The Universal dataset for the index will be used for index input values unless steps are taken to load a different dataset. See MKTD_Load functions for details on loading datasets other than the Universal dataset for index input values. See getOutput for details on how to retrieve the output values calculated by this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which output values will be calculated.

**Throws**
- OException

**AvsFunction:** INDEX_CalcIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Re-Calculate LIBOR.USD int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); int retval = Index.calc(index_id); if (retval == 0) { OConsole.oprint("failed to calc LIBOR.USD\n"); } } }

### `calc`

```java
public static int calc(java.lang.String index_name) throws OException
```

Calculates output values for the specified index. This function duplicates the behavior of pressing the Calc - F1 button on an index input screen. The Universal dataset for the index will be used for index input values unless steps are taken to load a different dataset. See MKTD_Load functions for details on loading datasets other than the Universal data set for index input values. See getOutput for details on retrieving the output values calculated by this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which output values will be calculated.

**Throws**
- OException

**AvsFunction:** INDEX_CalcIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Re-Calculate LIBOR.USD int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); int retval = Index.calc(index_id); if (retval == 0) { OConsole.oprint("failed to calc LIBOR.USD\n"); } } }

### `tableLoadIndexGpts`

```java
public static int tableLoadIndexGpts( Table dest_table, int index_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table -
- index_id -

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts(gpts, index_id); gpts.viewTable(); } }

### `tableLoadIndexGpts`

```java
public static int tableLoadIndexGpts( Table dest_table, int index_id, Table src_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table -
- index_id -
- src_table -

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts( gpts, index_id , scr); gpts.viewTable(); } }

### `tableLoadIndexGpts`

```java
public static int tableLoadIndexGpts( Table dest_table, int index_id, Table src_table, BMO_ENUMERATION bmo) throws OException
```

Loads grid point values for the specified index into dest_table. The optional src_table may be used to specify a subset of index grid points to be loaded. The optional bmo argument may be used to control whether Bid, Mid, or Offer input values are loaded. see bmo_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table - A pointer to the table that is to be populated with grid point data. The first column must be named either "name" and be of type COL_TYPE_ENUM.COL_STRING, or "id" and be of type COL_TYPE_ENUM.COL_INT. The second column must be named "input" and be of type COL_TYPE_ENUM.COL_DOUBLE.
- index_id - The id of the market index from which grid point values are to be loaded.
- src_table - (optional, default=0) A pointer to a table containing a list of grid points to be loaded. If omitted, all grid points for the index will be loaded. If used, the first column must be of type COL_TYPE_ENUM.COL_STRING containing grid point names, or COL_TYPE_ENUM.COL_INT containing grid point ids.
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are to be loaded. If omitted, Mid values will be loaded. See bmo_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts( gpts, index_id , scr, BMO_ENUMERATION.BMO_MID); gpts.viewTable(); } }

### `tableLoadIndexGptsByIndexName`

```java
public static int tableLoadIndexGptsByIndexName( Table dest_table, java.lang.String index_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table -
- index_name -

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }

### `tableLoadIndexGptsByIndexName`

```java
public static int tableLoadIndexGptsByIndexName( Table dest_table, java.lang.String index_name, Table src_table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table -
- index_name -
- src_table -

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts, index_name); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }

### `tableLoadIndexGptsByIndexName`

```java
public static int tableLoadIndexGptsByIndexName( Table dest_table, java.lang.String index_name, Table src_table, BMO_ENUMERATION bmo) throws OException
```

Loads grid point values for the specified index into dest_table. The optional src_table may be used to specify a subset of index grid points to be loaded. The optional bmo argument may be used to control whether Bid, Mid, or Offer input values are loaded. see bmo_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- dest_table - A pointer to the table that is to be populated with grid point data. The first column must be named either "name" and be of type COL_TYPE_ENUM.COL_STRING, or "id" and be of type COL_TYPE_ENUM.COL_INT. The second column must be named "input" and be of type COL_TYPE_ENUM.COL_DOUBLE.
- index_name - The name of the market index from which grid point values are to be loaded.
- src_table - (optional, default=0) A pointer to a table containing a list of grid points to be loaded. If omitted, all grid points for the index will be loaded. If used, the first column must be of type COL_TYPE_ENUM.COL_STRING containing grid point names, or COL_TYPE_ENUM.COL_INT containing grid point ids.
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are to be loaded. If omitted, Mid values will be loaded. See bmo_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** TABLE_LoadIndexGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts, index_name , BMO_ENUMERATION.BMO_MID); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }

### `loadAllGpts`

```java
public static Table loadAllGpts(int index_id) throws OException
```

Returns a table containing grid point details from shared memory for the specified index. The name attribute of the returned table will be the name of the index. The table returned by this function has the structure and name attribute required for the gpt_table argument of the updateGpts function. See updateGpts for details on updating grid point values in memory and in the database. To avoid memory leaks, this function should not be used in conjunction with tableNew (this function creates the needed table automatically). The loadAllGpts function retrieves the universal prices. To be sure that universal prices are loaded in your session you should call the loadIndexList function first. The refreshShm function can be used to reload all of the indexes that have changed from shared memory. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which grid point details are to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_LoadAllGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "MARKET_PX.GBP"); Table tbl = Index.loadAllGpts(index_id); tbl.viewTable(); tbl.destroy(); } }

### `loadAllGpts`

```java
public static Table loadAllGpts(java.lang.String index_name) throws OException
```

Returns a table containing grid point details from shared memory for the specified index. The name attribute of the returned table will be the name of the index. The table returned by this function has the structure and name attribute required for the gpt_table argument of the updateGpts function. See updateGpts for details on updating grid point values in memory and in the database. To avoid memory leaks, this function should not be used in conjunction with tableNew (this function creates the needed table automatically). The loadAllGpts function retrieves the universal prices. To be sure that universal prices are loaded in your session you should call the loadIndexList function first. The refreshShm function can be used to reload all of the indexes that have changed from shared memory. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which grid point details are to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_LoadAllGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "MARKET_PX.GBP"); Table tbl = Index.loadAllGpts(index_id); tbl.viewTable(); tbl.destroy(); } }

### `loadAllGptsForVB`

```java
public static Table loadAllGptsForVB(int index_id, int active_only, int small_large) throws OException
```

Returns a table containing current grid point details for the specified index. Data elements stored in the database with a column type of COL_TYPE_ENUM.COL_DOUBLE, will be converted to COL_TYPE_ENUM.COL_STRING in the returned table. The active_only flag controls whether or not grid point data is returned for inactive grid points. The table_size argument controls the number of columns of data that are returned. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which grid point details will be returned. The title of the returned table will beset to the name of the market index.
- active_only - A flag to control whether only "active" grid points are returned. If active_only=0, all grid points are returned and an "active" column is include in the returned table. If active_only=1, only active grid points are returned and an "active" column is not included in the returned table.
- small_large - A flag to control whether a small or large table structure is returned. If table_size=0, a large table structure is returned. If table_size=1, a table structure with fewer columns is returned.

**Throws**
- OException

**AvsFunction:** INDEX_LoadAllGptsForVB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table loaded_Gpts; int active_only, table_size; active_only = 0; table_size = 1; loaded_Gpts = Index.loadAllGptsForVB(1020004, active_only, table_size); loaded_Gpts.viewTable(); loaded_Gpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table, BMO_ENUMERATION bmo, int save_universal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -
- save_universal -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(int index_id, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date, int closing_dataset_id) throws OException
```

Updates the grid point input values for the specified index in memory. Grid point values are given in gpt_table. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The save_universal and save_close flags control whether or not the Universal dataset and a Closing dataset are saved in the database with the given grid point input values. The spd_type (i.e. spread type) field on the grid point data is the driver for how the input values get used. The purpose of the spd_type field is to determine which of the bid, mid, offer, and spread values are binding, given that only two of these four fields are required to determine the other two. Typically, a decision is required to determine if you want the bid and offer values to: 1) behave independently or 2) be linked via the implied bid offer spread. For 1) You should set spd_type to BO. When you update the data, the bid and offer values will be used, and the BO spread will be -1, indicating that they are unlinked. For 2) You should set the spd_type to SM, and set the spread and mid values on the input table (which can be derived from the bid and offer values). When you update the data, the spread and mid values will be used, and the bid and offer values will be derived from these items. This function enables the automation of saving closing prices for standard curves. In versions 5.3+, the function (OpenJVS Function only) now enables the saving of closing prices for composite indexes. Typically, the loadAllGpts function is used to create a grid point table with the required structure for the gpt_table argument of this function. See bmo_enumerations. The function updateGpts calls FLOG_Error function to log the out of range error. The function will fail on a failed return value or the presence of error in the FLOG. The implications of this is that there is still the possibility that some gridpoints get updated while others don't, however all failures of this type will be accumulated and returned back to the user. A change to "roll back" is not desirable since other users may be using this mechanism to avoid errors. Setting Inputting values on an index that are out of range as dictated by the "Input Min" and "Input Max" settings on a Gridpoint's definition will generate an error propagated back through the return XML of the curveProcess method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which grid point input values will be updated.
- table - A table of grid point input values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts .
- bmo - (optional, default=-1) A flag to control whether Mid, or Bid and Offer input values are updated. This flag will have two possible outcomes. If omitted or BMO_ENUMERATION.BMO_MID is used, then the index mid prices will be updated from the "input.mid" field. When updating the mid price if you set the "bo_spd" field, then the bid and offer prices will be calculated based on the mid and spread. If BMO_ENUMERATION.BMO_BID or BMO_ENUMERATION.BMO_OFFER is selected then as long as the spread on the gpt id set to -1 (if the gpt is a rate this must be -0.01), the bid and offer prices will be set based on the "input.bid" and "input.offer" fields. If the spread is not -1 then whatever the "input.mid" field is set to will be used in conjunction with the spread.
- save_universal - (optional, default=0) A flag to control whether the grid point data is saved as the Universal dataset. If save_universal=1, the Universal dataset will be updated and saved. If save_universal=0, it will not.
- save_close - (optional, default=0) A flag to control whether the grid point data is saved as a Closing dataset. If save_close=1, close_date must have a valid Julian date value and the Closing dataset with that date will be updated and saved. If save_close=0, no Closing datasets will be saved.
- close_date - (optional, default=0) The Julian date that determines the Closing dataset to be saved if save_close=1. closing_dataset_id (V90R1+) - If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_id, closing_dateset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, int save_universal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -
- save_universal -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date, int closing_dataset_id) throws OException
```

Updates the grid point input values for the specified index in memory. Grid point values are given in gpt_table. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The save_universal and save_close flags control whether or not the Universal dataset and a Closing dataset are saved in the database with the given grid point values. This function enables the automation of saving closing prices for standard curves. In versions 5.3+, the function now enables the saving of closing prices for composite indexes. Typically, the loadAllGpts function is used to create a grid point table with the required structure for the gpt_table argument of this function. See bmo_enumerations. The function updateGpts calls FLOG_Error function to log the out of range error. The function will fail on a failed return value or the presence of error in the FLOG. The implications of this is that there is still the possibility that some gridpoints get updated while others don't, however all failures of this type will be accumulated and returned back to the user. A change to "roll back" is not desirable since other users may be using this mechanism to avoid errors. Setting Inputting values on an index that are out of range as dictated by the "Input Min" and "Input Max" settings on a Gridpoint's definition will generate an error propagated back through the return XML of the curveProcess method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which grid point values are to be updated.
- table - A pointer to a table of grid point input values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts .
- bmo - (optional, default=-1) A flag to control whether Mid, or Bid and Offer input values are updated. This flag will have two possible outcomes. If omitted or BMO_ENUMERATION.BMO_MID is used, then the index mid prices will be updated from the "input.mid" field. When updating the mid price if you set the "bo_spd" field, then the bid and offer prices will be calculated based on the mid and spread. If BMO_ENUMERATION.BMO_BID or BMO_ENUMERATION.BMO_OFFER is selected then as long as the spread on the gpt id set to -1 (if the gpt is a rate this must be -0.01), the bid and offer prices will be set based on the "input.bid" and "input.offer" fields. If the spread is not -1 then whatever the "input.mid" field is set to will be used in conjunction with the spread.
- save_universal - (optional, default=0) A flag to control whether the grid point data is saved as the Universal dataset. If save_universal=1, the Universal dataset will be updated and saved. If save_universal=0, it will not.
- save_close - (optional, default=0) A flag to control whether the grid point data is saved as a Closing dataset. If save_close=1, close_date must have a valid Julian date value and the Closing dataset with that date will be updated and saved. If save_close=0, no Closing datasets will be saved.
- close_date - (optional, default=0) The Julian date that determines the Closing dataset to be saved if save_close=1.
- closing_dataset_id - (V90R1+) - If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date, closing_dateset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table, BMO_ENUMERATION bmo, int save_universal) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -
- save_universal -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table, BMO_ENUMERATION bmo, int save_universal, int save_close) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -
- save_universal -
- save_close -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -
- save_universal -
- save_close -
- close_date -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updateGpts`

```java
public static int updateGpts( Table table, BMO_ENUMERATION bmo, int save_universal, int save_close, int close_date, int closing_dataset_id) throws OException
```

Updates the grid point input values for the specified index in memory. Grid point values are given in gpt_table and the title of this table is used to specify the market index to be updated. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The save_universal and save_close flags control whether or not the Universal dataset and a Closing dataset are saved with the given grid point values. This function enables the automation of saving closing prices for standard curves. In versions 5.3+ (OpenJVS Function only), the function now enables the saving of closing prices for composite indexes. Typically, the loadAllGpts function is used to create a grid point table with the structure and name attribute required for the gpt_table argument of this function. See bmo_enumerations. The function updateGpts calls FLOG_Error function to log the out of range error. The function will fail on a failed return value or the presence of error in the FLOG. The implications of this is that there is still the possibility that some gridpoints get updated while others don't, however all failures of this type will be accumulated and returned back to the user. A change to "roll back" is not desirable since other users may be using this mechanism to avoid errors. Setting Inputting values on an index that are out of range as dictated by the "Input Min" and "Input Max" settings on a Gridpoint's definition will generate an error propagated back through the return XML of the curveProcess method. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table of grid point values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts . The name attribute of the table specifies the market index for which grid point values will be updated.
- bmo - (optional, default=-1) A flag to control whether Mid, or Bid and Offer input values are updated. This flag will have two possible outcomes. If omitted or BMO_ENUMERATION.BMO_MID is used, then the index mid prices will be updated from the "input.mid" field. When updating the mid price if you set the "bo_spd" field, then the bid and offer prices will be calculated based on the mid and spread. If BMO_ENUMERATION.BMO_BID or BMO_ENUMERATION.BMO_OFFER is selected then as long as the spread on the gpt id set to -1 (if the gpt is a rate this must be -0.01), the bid and offer prices will be set based on the "input.bid" and "input.offer" fields. If the spread is not -1 then whatever the "input.mid" field is set to will be used in conjunction with the spread.
- save_universal - (optional, default=0) A flag to control whether the grid point data is saved as the Universal dataset. If save_universal=1, the Universal dataset will be updated and saved. If save_universal=0, it will not.
- save_close - (optional, default=0) A flag to control whether the grid point data is saved as a Closing dataset. If save_close=1, close_date must have a valid Julian date and the data will be saved as a Closing dataset with that date. If save_close=0, no Closing datasets will be saved.
- close_date - (optional, default=0) The Julian date to specify the date of the Closing dataset to be saved if save_close=1. closing_dataset_id (V90R1+) - If this parameter is not used it will be defaulted to the enumeration _idx_market_data_type_enum.IDX_MARKET_DATA_TYPE_CLOSING.
- closing_dataset_id -

**Throws**
- OException

**AvsFunction:** INDEX_UpdateGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date, closing_dataset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(int index_id, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(int index_id, Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(int index_id, Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- table -
- bmo -
- dataset_name -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9"); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(int index_id, Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name, int dataset_access) throws OException
```

Updates the grid point input values for the specified personal index in memory. Grid point values are given in gpt_table. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The dataset_name argument specifies the name of the personal dataset and the dataset_access argument specifies whether the dataset is public or private. Typically, the loadAllGpts function is used to create a grid point table with the required structure for the gpt_table argument of this function. The loadPersonalIndexList function can also be used to load personal index data. See bmo_enumerations and idx_market_data_access_enum. See updateGpts for details on updating non-personal grid point values in memory and in the database. Security: The following security privileges may be needed: 10 - Official Standard Index Update 20 - Official Composite Index Update 30 - Custom Standard Index Update 40 - Custom Composite Index Update 45 - Access Private Personal Dataset 46 - Save Public Personal Dataset 47 - Load Public Personal Dataset MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The name of the market index for which grid point input values will be updated.
- table - A table of grid point input values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts .
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are updated. If omitted, Mid values will be updated. See bmo_enumerations for valid choices.
- dataset_name - character string specifying the name of the personal data set being updated.
- dataset_access - A flag to specify whether the personal data set will be public (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PUBLIC) or private (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PRIVATE). Public Personal data sets can be accessed by different users. Private Personal data sets can only be accessed by the user who created it.

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(java.lang.String index_name, Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- table -
- bmo -
- dataset_name -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts(java.lang.String index_name, Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name, int dataset_access) throws OException
```

Updates the grid point input values for the specified personal index in memory. Grid point values are given in gpt_table. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The dataset_name argument specifies the name of the personal dataset and the dataset_access argument specifies whether the dataset is public or private. Typically, the loadAllGpts function is used to create a grid point table with the required structure for the gpt_table argument of this function. The loadPersonalIndexList function can also be used to load personal index data. See bmo_enumerations and idx_market_data_access_enum. See updateGpts for details on updating non-personal grid point values in memory and in the database. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: The following security privileges may be needed: 10 - Official Standard Index Update 20 - Official Composite Index Update 30 - Custom Standard Index Update 40 - Custom Composite Index Update 45 - Access Private Personal Dataset 46 - Save Public Personal Dataset 47 - Load Public Personal Dataset

**Parameters**
- index_name - The name of the market index for which grid point input values will be updated.
- table - A table of grid point input values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts .
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are updated. If omitted, Mid values will be updated. See bmo_enumerations for valid choices.
- dataset_name - character string specifying the name of the personal data set being updated.
- dataset_access - A flag to specify whether the personal data set will be public (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PUBLIC) or private (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PRIVATE). Public Personal data sets can be accessed by different users. Private Personal data sets can only be accessed by the user who created it.

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts( Table table) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts( Table table, BMO_ENUMERATION bmo) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts( Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- bmo -
- dataset_name -

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9"); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `updatePersonalGpts`

```java
public static int updatePersonalGpts( Table table, BMO_ENUMERATION bmo, java.lang.String dataset_name, int dataset_access) throws OException
```

Updates the grid point input values for the specified personal index in memory. Grid point values are given in gpt_table. The bmo argument controls whether the values are saved as Bid, Mid, or Offer inputs. The dataset_name argument specifies the name of the personal dataset and the dataset_access argument specifies whether the dataset is public or private. Typically, the loadAllGpts function is used to create a grid point table with the required structure for the gpt_table argument of this function. The loadPersonalIndexList function can also be used to load personal index data. See bmo_enumerations and idx_market_data_access_enum. See updateGpts for details on updating non-personal grid point values in memory and in the database. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security: The following security privileges may be needed: 10 - Official Standard Index Update 20 - Official Composite Index Update 30 - Custom Standard Index Update 40 - Custom Composite Index Update 45 - Access Private Personal Dataset 46 - Save Public Personal Dataset 47 - Load Public Personal Dataset

**Parameters**
- table - A table of grid point input values to be used for the updates. The required table structure is the same as the structure returned by loadAllGpts .
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are updated. If omitted, Mid values will be updated. See bmo_enumerations for valid choices.
- dataset_name - character string specifying the name of the personal data set being updated.
- dataset_access - A flag to specify whether the personal data set will be public (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PUBLIC) or private (_idx_market_data_access_enum.IDX_MARKET_DATA_ACCESS_PRIVATE). Public Personal data sets can be accessed by different users. Private Personal data sets can only be accessed by the user who created it.

**Throws**
- OException

**AvsFunction:** INDEX_UpdatePersonalGptsByTableName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }

### `getGptDefTable`

```java
public static int getGptDefTable(java.lang.String index_name, java.lang.String gpt_name, Table gptdef_table) throws OException
```

The function sets up a table that is passed in, with many of the specified gridpoint's features from the specified index. This function can be used to create a table which in turn can be passed into addGptToIndex function's third argument. The function manipulates the third argument which is a table by adding columns and assigning values into each cell in the row of that table. The function is necessary for addGptToIndex function as it formats the empty table (especially when the gpt_name argument is specified as "") that is passed into this function appropriately for the addGptToIndex function's table argument. Prerequisites: The table that is passed as the third argument must have been created with tableNew () and row(s) added with addNumRows () or addRow (). At the completion of the script the table must be destroyed with destroy (). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the index where the gridpoint resides.
- gpt_name - The details of the gridpoint name specified here will be populated in the table argument. If the gpt_name is specified as "" then the table will be populated with default values for a new gridpoint.
- gptdef_table - A newly created table with row(s) that will be filled with the specified gridpoint's features.

**Throws**
- OException

**AvsFunction:** INDEX_GetGptDefTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY, GPTDEF_COL_INTERP_FORM; int err, row, row2; row = 1; row2 = 2; // The names of these columns are present inside the gptdef_table populated by the INDEX_GetGptdefTable. GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; GPTDEF_COL_INTERP_FORM = "gpt_interp_formula"; gptdef_table = Table.tableNew(); gptdef_table.addNumRows( 2); Index.getGptDefTable("GPTTEST.AUD","", gptdef_table); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setString( GPTDEF_COL_INTERP_FORM, row2, "input;"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.viewTable(); err = Index.addGptToIndex("GPTTEST.AUD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.AUD", 1, "NewGridPoint2"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }

### `addGptToIndex`

```java
public static int addGptToIndex(java.lang.String index_name, int update_vol, Table table) throws OException
```

The function adds gridpoint(s) to the specified index. This function is useful when considering automating addition of bond gridpoints as new bond instruments are issued. The function does delete the rows of the parameter table passed. This function performs the same action as the Add button on the Index Definition screen. To address the inability to set the grid point display format programmatically in a script, the following change has been made to V7.0R1 and up: The addGptToIndex function has been modified to set the "Other Input/Display Field" formats based on the value in the gpt_input_format field. For example, if the value is zero (i.e., Decimal), then the display formats will be set to zero (Decimal) for the Other Input/Display Fields. The modified behavior will be consistent with the trigger for the Input Format field on the grid point definition screen. When the Input Format field is manually changed, the Other Input/Display fields are changed to the same setting. The addGptToIndex Function will now set the Other Input/Display formats to the Input form specified in the table. Only the following rows are affected. input, effective, bo_spd and beta. Prerequisites: In order for the param_table parameter to copy values from the table to the gridpoint definition it needs to have the following column names and values of the type specified below: gptdef_name, COL_TYPE_ENUM.COL_STRING gptdef_ins_category, COL_TYPE_ENUM.COL_INT gptdef_priority, COL_TYPE_ENUM.COL_INT gptdef_start_date, COL_TYPE_ENUM.COL_STRING gptdef_end_date, COL_TYPE_ENUM.COL_STRING gptdef_inp_form, COL_TYPE_ENUM.COL_INT gptdef_inp_format, COL_TYPE_ENUM.COL_INT gptdef_inp_label, COL_TYPE_ENUM.COL_STRING gptdef_delta_shift, COL_TYPE_ENUM.COL_DOUBLE gptdef_shift_choice, COL_TYPE_ENUM.COL_INT gptdef_feed_id, COL_TYPE_ENUM.COL_STRING gptdef_interp_formula, COL_TYPE_ENUM.COL_STRING gptdef_conv_formula, COL_TYPE_ENUM.COL_STRING gptdef_alt2inp_formula, COL_TYPE_ENUM.COL_STRING gptdef_inp2alt_formula, COL_TYPE_ENUM.COL_STRING gptdef_inp_max, COL_TYPE_ENUM.COL_DOUBLE gptdef_inp_min, COL_TYPE_ENUM.COL_DOUBLE gptdef_spread_unit, COL_TYPE_ENUM.COL_INT gptdef_date_sequence_id, COL_TYPE_ENUM.COL_INT gptdef_source_type, COL_TYPE_ENUM.COL_INT gptdef_source_id, COL_TYPE_ENUM.COL_INT gptdef_coverage_start, COL_TYPE_ENUM.COL_STRING gptdef_currency, COL_TYPE_ENUM.COL_INT gptdef_start_time, COL_TYPE_ENUM.COL_INT gptdef_end_time, COL_TYPE_ENUM.COL_INT gptdef_fmt_time, COL_TYPE_ENUM.COL_INT gptdef_trading_ins, COL_TYPE_ENUM.COL_INT gptdef_hide, COL_TYPE_ENUM.COL_INT gptdef_type, COL_TYPE_ENUM.COL_INT gptdef_epsilon, COL_TYPE_ENUM.COL_INT gptdef_shared_ins, COL_TYPE_ENUM.COL_INT gptdef_len, COL_TYPE_ENUM.COL_INT MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - name of the index to which the gridpoints are added.
- update_vol - specifies whether the volatilities are updated once the index has been saved.
- table - table consisting of values for the gridpoint(s) to be added.

**Throws**
- OException

**AvsFunction:** INDEX_AddGptToIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY; int err, row, row2; row = 1; row2 = 2; GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; gptdef_table = Table.tableNew(); gptdef_table.addCol( GPTDEF_COL_NAME, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_START_DATE, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_END_DATE, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_INP_LABEL, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_INS_CATEGORY, COL_TYPE_ENUM.COL_INT); gptdef_table.addNumRows( 2); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); err = Index.addGptToIndex("GPTTEST.USD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.USD", 1, "NewGridPoint"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }

### `removeGptFromIndex`

```java
public static int removeGptFromIndex(java.lang.String index_name, int update_vol, java.lang.String gpt_name) throws OException
```

The function removes the specified gridpoint from the specified index. The function might be useful when considering deleting outdated bond gridpoints. The function does not manipulate any of its arguments. GUI: The function performs the same action as the Delete button on the Index Definition screen. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - name of the index to which the gridpoint is deleted.
- update_vol - specifies whether the volatilities are updated once the index has been saved.
- gpt_name - name of the gridpoint to be deleted.

**Throws**
- OException

**AvsFunction:** INDEX_RemoveGptFromIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY, GPTDEF_COL_INTERP_FORM; int err, row, row2; row = 1; row2 = 2; // The names of these columns are present inside the gptdef_table populated by the INDEX_GetGptdefTable. GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; GPTDEF_COL_INTERP_FORM = "gpt_interp_formula"; gptdef_table = Table.tableNew(); gptdef_table.addNumRows( 2); err = Index.getGptDefTable("GPTTEST.AUD","", gptdef_table); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setString( GPTDEF_COL_INTERP_FORM, row2, "input;"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.viewTable(); err = Index.addGptToIndex("GPTTEST.AUD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.AUD", 1, "NewGridPoint2"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }

### `createTableForGpts`

```java
public static Table createTableForGpts(java.lang.String index_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -

**Throws**
- OException

**AvsFunction:** INDEX_CreateTableForGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }

### `createTableForGpts`

```java
public static Table createTableForGpts(java.lang.String index_name, int active_only) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- active_only -

**Throws**
- OException

**AvsFunction:** INDEX_CreateTableForGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }

### `createTableForGpts`

```java
public static Table createTableForGpts(java.lang.String index_name, int active_only, int table_size) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- active_only -
- table_size -

**Throws**
- OException

**AvsFunction:** INDEX_CreateTableForGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }

### `createTableForGpts`

```java
public static Table createTableForGpts(java.lang.String index_name, int active_only, int table_size, int column_types) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- active_only -
- table_size -
- column_types -

**Throws**
- OException

**AvsFunction:** INDEX_CreateTableForGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size, column_types); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }

### `createTableForGpts`

```java
public static Table createTableForGpts(java.lang.String index_name, int active_only, int table_size, int column_types, int curvegp_listing) throws OException
```

Returns a table with a structure suitable for capturing grid point details. The index_name parameter is used to assign a title to the table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The title to be assigned to the returned table. The table title will appear in the title bar of any table viewer that displays the returned table.
- active_only - (optional, default=0) A flag to control whether an "active" column is added to the returned table. If active_only=0,an "active" column is added. If active_only=1, it is not added.
- table_size - (optional, default=0) A flag to control whether a small or large table structure is returned. If table_size=0, a large table structure is returned. If table_size=1, a table structure with fewer columns is returned.
- column_types - (optional, default=0) A flag to control the data types of the columns in the returned table structure. If column_types=0, some of the columns will be of type COL_TYPE_ENUM.COL_DOUBLE. If column_types=1, all columns that would have otherwise been of type COL_TYPE_ENUM.COL_DOUBLE will instead be of type COL_TYPE_ENUM.COL_STRING.
- curvegp_listing - (optional, default=0) A flag to control whether the table returned is for use with the Listing Input Style in the Index Input screen.

**Throws**
- OException

**AvsFunction:** INDEX_CreateTableForGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size, column_types, curvegp_listing); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }

### `getOutput`

```java
public static Table getOutput(int index_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -

**Throws**
- OException

**AvsFunction:** INDEX_GetOutput

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `getOutput`

```java
public static Table getOutput(int index_id, java.lang.String date_seq) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- date_seq -

**Throws**
- OException

**AvsFunction:** INDEX_GetOutput

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id, date_seq); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id, date_seq); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `getOutput`

```java
public static Table getOutput(int index_id, java.lang.String date_seq, BMO_ENUMERATION bmo) throws OException
```

Returns a table of output values for the specified index. The returned table is the same as the table that appears upon selecting the View->Output option on an index input screen in the Market Manager. The granularity of the output is controlled by the date_seq parameter. A value of"1d" produces daily output. A value of "1y" produces yearly output. The bmo parameter controls whether Bid, Mid, or Offer values are used as inputs. In V50 and below, the column named Date in the returned table was a string. In V5.2R3 and above the Date Column is a ODateTime data type. In V50 and below (OpenJVS Function only), the column named Date in the returned table was a string. In V5.2R3 and above (OpenJVS Function only) the Date Column is a ODateTime data type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which an output table will be produced.
- date_seq - A symbolic date string used to control the granularity of the output values returned. For example, if date_seq="1w", weekly output values will be returned. Beginning in V52R3, if date_seq is omitted, date_seq defaults to "input" as on the Market Manager View->Output window.
- bmo - (optional) A flag to control whether Bid, Mid, or Offer input values are used. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** INDEX_GetOutput

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id, date_seq, bmo); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id, date_seq, bmo); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `getOutput`

```java
public static Table getOutput(java.lang.String index_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -

**Throws**
- OException

**AvsFunction:** INDEX_GetOutputByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `getOutput`

```java
public static Table getOutput(java.lang.String index_name, java.lang.String date_seq) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name -
- date_seq -

**Throws**
- OException

**AvsFunction:** INDEX_GetOutputByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name, date_seq); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name, date_seq); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `getOutput`

```java
public static Table getOutput(java.lang.String index_name, java.lang.String date_seq, BMO_ENUMERATION bmo) throws OException
```

Returns a table of output values for the specified index. The returned table is the same as the table that appears upon selecting the View->Output option on an index input screen in the Market Manager. The granularity of the output is controlled by the date_seq parameter. A value of"1d" produces daily output. A value of "1y" produces yearly output. The bmo parameter controls whether Bid, Mid, or Offer values are used as inputs. In V50 and below (OpenJVS Function only), the column named Date in the returned table was a string. In V5.2R3 and above (OpenJVS Function only) the Date Column is a ODateTime data type. In V50 and below (OpenJVS Function only), the column named Date in the returned table was a string. In V5.2R3 and above (OpenJVS Function only) the Date Column is a ODateTime data type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which an output table will be produced.
- date_seq - A symbolic date string used to control the granularity of the output values returned. For example, if date_seq="1w", weekly output values will be returned. Beginning in V52R3, if date_seq is omitted, date_seq defaults to "input" as on the Market Manager View->Output window.
- bmo - (optional) A flag to control whether Bid, Mid, or Offer input values are used. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** INDEX_GetOutputByIndexName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name, date_seq, bmo); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name, date_seq, bmo); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }

### `importData`

```java
public static int importData( Table file_list, Table idx_list) throws OException
```

The function provides access from scripts to functionality under Price / Rate -> Import -> Data in Market Manager. However, this function does not save closing prices. Instead, see updateGpts , to save closing prices. This function is similar to importVolCorData , except that this function does not allow for the saving of closing prices. Prerequisite: Create tables with arguments and populate them with data. Associated GUI Process: File -> Import -> Close. Notes: Activation status of gridpoints would not be changed. This function supercedes the function importIndex in V7.0R1 and above. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_list - table, at least one string-type column, list of files to import from.
- idx_list - table, at least one string-type column, list of indexes to import (invalid names will be ignored). Leaving the argument blank is considered invalid.

**Throws**
- OException

**AvsFunction:** INDEX_ImportData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx; Table fnames; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"d:\\libor.imp"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.importData(fnames, idx); } }

### `importData`

```java
public static int importData( Table file_list, Table idx_list, int activate_gpts) throws OException
```

The function provides access from scripts to functionality under Price / Rate -> Import -> Data in Market Manager. However, this function does not save closing prices. Instead, see updateGpts , to save closing prices. This function is similar to importVolCorData , except that this function does not allow for the saving of closing prices. Prerequisite: Create tables with arguments and populate them with data. Associated GUI Process: File -> Import. Notes: If activate_gpts = 1, the gridpoints for which price/rate are being imported will be activated and all other gridpoints would be deactivated. This function supercedes the function importIndex in V7.0R1 and above. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- file_list - table, at least one string-type column, list of files to import from.
- idx_list - table, at least one string-type column, list of indexes to import (invalid names will be ignored). Leaving the argument blank is considered invalid.
- activate_gpts - (optional, default=0) A flag to indicate whether to activate the gridpoints. 0=Do not activate, 1=Activate.

**Throws**
- OException

**AvsFunction:** INDEX_ImportData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx; Table fnames; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"d:\\libor.imp"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.importData(fnames, idx, 1); idx.destroy(); fnames.destroy(); } }

### `exportData`

```java
public static int exportData( Table file_list, Table idx_list) throws OException
```

The function provides access from scripts to functionality under Price / Rate -> Export-> Data in market manager. This function is similar to exportVolCorData . Pre-requisite: Create tables with arguments and populate them with data. Associated GUI Process: Price / Rate -> Export. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_list - table, at least one string-type column, name of file to export.
- idx_list - table, at least one string-type column, name of index to export (invalid names will be ignored). Leaving the argument blank is considered invalid.

**Throws**
- OException

**AvsFunction:** INDEX_ExportData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fnames; Table idx; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"c:/temp/Index_exportdata_example.csv"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.exportData(fnames, idx); } }

### `importDataForConfig`

```java
public static int importDataForConfig(java.lang.String config_name) throws OException
```

The function provides access from scripts to functionality under Price / Rate -> Import->Data in Market Manager. This function is similar to importVolCorData . Prerequisites: Create tables with arguments and populate them with data. Associated GUI Process: File -> Import -> Close Config. However, it does not save closing prices. Notes: The gridpoints for which prices/rates are imported will be activated and all other gridpoints would be de=activated in the current session. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - import configuration name.

**Throws**
- OException

**AvsFunction:** INDEX_ImportDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Index.importDataForConfig("lib.USD"); } }

### `exportDataForConfig`

```java
public static int exportDataForConfig(java.lang.String config_name) throws OException
```

The function provides access from scripts to functionality under Price / Rate -> Export->Data in Market Manager. This function is similar to exportVolCorData . Prerequisite: Create tables with arguments and populate them with data. Associated GUI Process: Price / Rate -> Export. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - import configuration name

**Throws**
- OException

**AvsFunction:** INDEX_ExportDataForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Index.exportDataForConfig("lib.USD"); } }

### `tableImportHistoricalPrices`

```java
public static int tableImportHistoricalPrices( Table imptable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- imptable -

**Throws**
- OException

**AvsFunction:** TABLE_ImportHistoricalPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendar.today(); Table importTable = Table.tableNew("idx_historical"); Table errorLog = Table.tableNew(); importTable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); importTable.addCol( "date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "start_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "end_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); importTable.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); importTable.addCol( "index_location", COL_TYPE_ENUM.COL_INT); importTable.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); importTable.addRow(); importTable.setInt( "index_id", 1, 1020014); importTable.setInt( "date", 1, today); importTable.setInt( "start_date", 1, today); importTable.setInt( "end_date", 1, 37241); importTable.setInt( "yield_basis", 1, 2); importTable.setInt( "ref_source", 1, 22); importTable.setInt( "index_location", 1, 1008); importTable.setDouble( "price", 1, 2.1); importTable.viewTable(); Index.tableImportHistoricalPrices(importTable); importTable.destroy(); } }

### `tableImportHistoricalPrices`

```java
public static int tableImportHistoricalPrices( Table imptable, Table errorLog) throws OException
```

Takes a table in memory containing historical market prices and saves the data in the idx_historical_prices database table. The index for which the historical prices are to be saved must be loaded in memory. Prerequisite: The index for which the historical prices are to be saved must be loaded in memory. In V6.1 and above, this function int tableImportHistoricalPrices ( Table imptable, Table errorLog=0) accepts an optional table argument which would hold the records that were not saved due to errors. The function requires security privilege # 141 - MODIFY_HISTORICAL_PRICES_FROM_SCRIPT. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- imptable - A pointer to the table containing the historical market index prices to be imported. The table must have the following columns: index_id (COL_TYPE_ENUM.COL_INT or or COL_TYPE_ENUM.COL_STRING) date (COL_TYPE_ENUM.COL_INT) start_date (COL_TYPE_ENUM.COL_INT), end_date (COL_TYPE_ENUM.COL_INT) yield_basis (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_STRING) ref_source (COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_STRING) index_location (COL_TYPE_ENUM.COL_INT) price(COL_TYPE_ENUM.COL_DOUBLE) The date column must be set to a date before or on the start_date. The end_date column must be set to a date after the start_date. The date columns may also be defined as type COL_TYPE_ENUM.COL_DATE_TIME or COL_TYPE_ENUM.COL_STRING. If the COL_TYPE_ENUM.COL_DATE_TIME type is used, the dtNew function is used to create the necessary ODateTime structures and the setDate and setTime functions are used to set the date and time of the ODateTime structure.
- errorLog - adds an optional table argument. This table holds the identifying columns of all the unsaved (unsaved due to errors) records. The behavior is not changed and the return codes are not changed either. The table should be a brand new table with no cols/rows.

**Throws**
- OException

**AvsFunction:** TABLE_ImportHistoricalPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendar.today(); Table importTable = Table.tableNew("idx_historical"); Table errorLog = Table.tableNew(); importTable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); importTable.addCol( "date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "start_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "end_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); importTable.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); importTable.addCol( "index_location", COL_TYPE_ENUM.COL_INT); importTable.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); importTable.addRow(); importTable.setInt( "index_id", 1, 1020014); importTable.setInt( "date", 1, today); importTable.setInt( "start_date", 1, today); importTable.setInt( "end_date", 1, 37241); importTable.setInt( "yield_basis", 1, 2); importTable.setInt( "ref_source", 1, 22); importTable.setInt( "index_location", 1, 1008); importTable.setDouble( "price", 1, 2.1); importTable.viewTable(); Index.tableImportHistoricalPrices(importTable, errorLog); importTable.destroy(); } }

### `tableImportHistoricalPricesAndFixDeals`

```java
public static int tableImportHistoricalPricesAndFixDeals( Table imptable) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- imptable -

**Throws**
- OException

**AvsFunction:** TABLE_ImportHistoricalPricesAndFixDeals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table; Table errorLog; int retval; import_table = Table.tableNew ("import_hist_prices"); import_table.addCol( "index_id", COL_TYPE_ENUM.COL_INT); import_table.addCol( "date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "start_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "end_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); import_table.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); import_table.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); import_table.addRow(); // ... Get Historical Price Info into table here retval = Index.tableImportHistoricalPricesAndFixDeals (import_table); if (retval > 0) { OConsole.oprint ("Imported historical prices successfully.\n"); OConsole.oprint ("Check console for errors during deal updates\n"); } else { OConsole.oprint ("Could not import historical prices.\n"); OConsole.oprint ("No deals have been updated.\n"); } import_table.destroy(); } }

### `tableImportHistoricalPricesAndFixDeals`

```java
public static int tableImportHistoricalPricesAndFixDeals( Table imptable, Table errorLog) throws OException
```

Similar to the function tableImportHistoricalPrices . This function takes a table in memory containing historical market prices and saves the data in the idx_historical_prices database table. This function goes one step further by updating deals that are affected by the imported historical pricing information. This function allows the user to import new historical prices and fix the affected deals. Note: however, the fixing portion of this function only applies to Commodity toolset deals. This function is dependent upon a query that loads the appropriate index into Market Manager. This return value from this function does not reflect errors that may occur in the deal update process. The system console should be inspected for any errors that may occur. GUI Equivalent: Market Manager, Historical Price Window This function has the following prototype for V6.1 and above. int tableImportHistoricalPricesAndFixDeals ( Table imptable, Table errorLog=0 ); Changes : 1. We now accept an optional table argument which would hold the records that were not saved due to errors 2. We now require security privilege 141 MODIFY_HISTORICAL_PRICES_FROM_SCRIPT MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- imptable -
- errorLog - TablePTR , scripts can now pass an optional table argument. This should be created by tableNew () with no cols/rows. This gets populated with the identifiers of records that did not get saved(due to errors). (This was added in V6.0R2 and above.

**Throws**
- OException

**AvsFunction:** TABLE_ImportHistoricalPricesAndFixDeals

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table; Table errorLog; int retval; import_table = Table.tableNew ("import_hist_prices"); import_table.addCol( "index_id", COL_TYPE_ENUM.COL_INT); import_table.addCol( "date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "start_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "end_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); import_table.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); import_table.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); import_table.addRow(); // ... Get Historical Price Info into table here retval = Index.tableImportHistoricalPricesAndFixDeals (import_table, errorLog); if (retval > 0) { OConsole.oprint ("Imported historical prices successfully.\n"); OConsole.oprint ("Check console for errors during deal updates\n"); } else { OConsole.oprint ("Could not import historical prices.\n"); OConsole.oprint ("No deals have been updated.\n"); } import_table.destroy(); } }

### `tableImportHourlyHistoricalPrices`

```java
public static int tableImportHourlyHistoricalPrices( Table t) throws OException
```

Takes a table in memory containing historical hourly market prices and saves the data in the idx_hourly_history database table. If either reference source or index location is included, then reference source and index location must BOTH be included. If either column is not included, data will be inserted into the historical price table without a reference source or index location value. There are no restrictions on column names. Multiple rows can be generated for the same date, but they have to have different reference sources. Note: It is not necessary to use ODateTime structures to set values in the COL_TYPE_ENUM.COL_DATE_TIME argument table column, because the function setDateTimeByParts would usually be used. In V6.1 and above this function now requires security privilege 141 MODIFY_HISTORICAL_PRICES_FROM_SCRIPT. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- t - A table in memory containing the historical hourly market prices to be imported. Argument table columns: col , index name (COL_TYPE_ENUM.COL_STRING) col , date (COL_TYPE_ENUM.COL_STRING, COL_TYPE_ENUM.COL_INT, or COL_TYPE_ENUM.COL_DATE_TIME) col 3 (optional in V52 and up) reference source (COL_TYPE_ENUM.COL_STRING) col 4 (optional in V52 and up) index location (COL_TYPE_ENUM.COL_STRING) additional columns for prices (can be either COL_TYPE_ENUM.COL_DOUBLE or COL_TYPE_ENUM.COL_STRING) 24 columns (for hourly prices) or 48 columns (for 30-minute increment prices) or 96 columns (for 15-minute increment prices) In version V53R4 and up, we also allow for importing an additional price (or prices) for the 25th hour on days where the clocks are set back for daylight savings time, causing duplicate times within that day. For this case, the price columns would be: - 25 columns (for 24 hourly prices + 1 daylight savings time price) - or 50 columns (for 48 30-minute increment prices + 2 daylight savings time prices) - or 100 columns (for 96 15-minute increment prices + 4 daylight savings time prices) The duplicate hour price(s) is always put in the last price column(s). If there are 24, 48, or 96 price columns, then the input price for the first occurrence of the duplicate hour on a daylight savings time shift day is also used for the second occurrence of that hour on that day.

**Throws**
- OException

**AvsFunction:** idx_hourly_historical_price_import_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int j; int retval; int failure; int num_indexes; int index_id; String index_name; String errmsg; Table t; Table index_list; // FIRST, DO THE HOURLY CURVES index_list = Table.tableNew("index_list"); retval = DBaseTable.loadFromDbWithSQL( index_list, "index_name, index_id", "idx_def", "db_status=1 and class = 1"); if (retval != 1) { errmsg = "Loading of index names failed"; OConsole.oprint(errmsg + "\n"); Util.exitFail(); } t = Table.tableNew("hourly prices"); t.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); t.addCol( "date", COL_TYPE_ENUM.COL_INT); t.addCol( "ref_source", COL_TYPE_ENUM.COL_STRING); t.addCol( "index_location", COL_TYPE_ENUM.COL_STRING); for (i=1; i<=24; i++) { t.addCol( "Hour " + Str.intToStr(i), COL_TYPE_ENUM.COL_DOUBLE); } t.addNumRows( 3); for (i=1; i<=24; i++) { t.setDouble( i+4, 1, 10.0 + 0.1*i); t.setDouble( i+4, 2, 20.0 + 0.1*i); t.setDouble( i+4, 3, 30.0 + 0.1*i); } t.setColValInt( 2, OCalendar.today() ); t.setString( 3, 1, "POWER"); t.setString( 3, 2, "NGI"); t.setString( 3, 3, "RBCM"); num_indexes = index_list.getNumRows(); failure = 0; if (num_indexes > 1) num_indexes = 1; for (j=1; j<=num_indexes; j++) { index_name = index_list.getString( 1, j); index_id = index_list.getInt( 2, j); t.setColValString( 1, index_name); retval = Index.tableImportHourlyHistoricalPrices(t); if (retval == 1) { errmsg = "Hourly price import suceeded for index " + index_name; } else { errmsg = "Hourly price import failed for index " + index_name; failure = 1; } OConsole.oprint(errmsg + "\n"); } } }

### `tranGetTranListFromIndexEx`

```java
public static Table tranGetTranListFromIndexEx(int index_id, int ref_source, ODateTime reset_date, double price) throws OException
```

This function returns: tran_num,ins_num, index_id,ref_source, reset_date, start_date of all current transactions for validated deals in the commodity toolset whose instrument contains a floating side with resets that reset against a specified index_id arg. The index must be from a specified ref_source arg (NYNEX ...) and the reset rate must not equal price arg. Can be executed manually. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - id of an index.
- ref_source - what market data source is used in the determination of data points for the index.
- reset_date - not used.
- price - is the rate, the equality to which serves to disqualify an index point from appearing in the returned result set.

**Throws**
- OException

**AvsFunction:** TRAN_GetTranListFromIndexEx

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); Table t; int index_id, ref_source; double rate; ODateTime ignored; OConsole.oprint("-----------start-------\n"); index_id=1020029; ref_source=20002; ignored= ODateTime.dtNew(); ODateTime.setDateTime(ignored, OCalendar.today(), 0); rate=300; t=Table.tableNew(); t=Index.tranGetTranListFromIndexEx (index_id, ref_source, ignored, rate); t.viewTable(); OConsole.oprint("-----------end-------\n"); } }

### `tableColSetDeltaShift`

```java
public static void tableColSetDeltaShift( Table table, int index_col, int shift_col) throws OException
```

Takes a list of index ids given in index_delta_shift_tbl and returns the delta shift value associated with each. This function should not be used directly on Super (Composite) indexes due to the fact that those indexes don't have gridpoints associated with them. Accordingly, this function should be used on the indexes that serve as the parent indexes for the composite index being targeted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the delta shift value associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned delta shift values (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing the list of market index ids.
- shift_col - The number of the column to receive the returned delta shift values.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetDeltaShift

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(delta_shift)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeltaShift(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetDeltaShift`

```java
public static void tableColSetDeltaShift( Table table, java.lang.String index_col, java.lang.String shift_col) throws OException
```

Takes a list of index ids given in index_delta_shift_tbl and returns the delta shift value associated with each. This function should not be used directly on Super (Composite) indexes due to the fact that those indexes don't have gridpoints associated with them. Accordingly, this function should be used on the indexes that serve as the parent indexes for the composite index being targeted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the delta shift value associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned delta shift values (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The name of the column containing the list of market index ids.
- shift_col - The name of the column to receive the returned delta shift values.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetDeltaShiftN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(delta_shift)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeltaShift(idx_list,"index_id","delta_shift"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetContractSize`

```java
public static void tableColSetContractSize( Table table, int index_col, int size_col) throws OException
```

Takes a list of index ids given in index_contract_size_tbl and returns the contract size associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the contract size associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned contract sizes (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing the list of market index ids.
- size_col - The number of the column to receive the returned contract sizes.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetContractSize

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(contract_size)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetContractSize(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetContractSize`

```java
public static void tableColSetContractSize( Table table, java.lang.String index_col, java.lang.String size_col) throws OException
```

Takes a list of index ids given in index_contract_size_tbl and returns the contract size associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the contract size associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned contract sizes (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The name of the column containing the list of market index ids.
- size_col - The name of the column to receive the returned contract sizes.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetContractSizeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(contract_size)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetContractSize(idx_list,"index_id","contract_size"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetDeliveryType`

```java
public static void tableColSetDeliveryType( Table table, int index_col, int delivery_type_col) throws OException
```

Takes a list of index ids given in index_delivery_type_tbl and returns the id of the delivery type associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the delivery type id associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned delivery type ids (COL_TYPE_ENUM.COL_INT).
- index_col - The number of the column containing the list of market index ids.
- delivery_type_col - The number of the column to receive the returned delivery type ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetDeliveryType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(delivery_type)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeliveryType(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetDeliveryType`

```java
public static void tableColSetDeliveryType( Table table, java.lang.String index_col, java.lang.String delivery_type_col) throws OException
```

Takes a list of index ids given in index_delivery_type_tbl and returns the id of the delivery type associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the delivery type id associated with each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned delivery type ids (COL_TYPE_ENUM.COL_INT).
- index_col - The name of the column containing the list of market index ids.
- delivery_type_col - The name of the column to receive the returned delivery type ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetDeliveryTypeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(delivery_type)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeliveryType(idx_list,"index_id","delivery_type"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetIndexRefSource`

```java
public static void tableColSetIndexRefSource( Table table, int index_col, int ref_source_col) throws OException
```

Takes a list of index ids given in index_ref_source_tbl and returns the reference source associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the reference source of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned reference sources(COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_STRING). If the reference source column is of type COL_TYPE_ENUM.COL_INT,the reference source id is returned. If it is of type COL_TYPE_ENUM.COL_STRING, the reference source name is returned.
- index_col - The number of the column containing the list of market index ids.
- ref_source_col - The number of the column to receive the returned reference sources.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetIndexRefSource

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(ref_src_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexRefSource(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetIndexRefSource`

```java
public static void tableColSetIndexRefSource( Table table, java.lang.String index_col, java.lang.String ref_source_col) throws OException
```

Takes a list of index ids given in index_ref_source_tbl and returns the reference source associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the reference source of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned reference sources(COL_TYPE_ENUM.COL_INT or COL_TYPE_ENUM.COL_STRING). If the reference source column is of type COL_TYPE_ENUM.COL_INT,the reference source id is returned. If it is of type COL_TYPE_ENUM.COL_STRING, the reference source name is returned.
- index_col - The name of the column containing the list of market index ids.
- ref_source_col - The name of the column to receive the returned reference sources.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetIndexRefSourceN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(ref_src_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexRefSource(idx_list,"index_id", "ref_src_label"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetIndexLabel`

```java
public static void tableColSetIndexLabel( Table table, int index_col, int label_col) throws OException
```

Takes a list of index ids given in index_label_tbl and returns the index label associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the index label of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids(COL_TYPE_ENUM.COL_INT), and one to hold the returned index labels (COL_TYPE_ENUM.COL_STRING).
- index_col - The number of the column containing the list of market index ids.
- label_col - The number of the column to receive the returned index labels.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetIndexLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(idx_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexLabel(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColSetIndexLabel`

```java
public static void tableColSetIndexLabel( Table table, java.lang.String index_col, java.lang.String label_col) throws OException
```

Takes a list of index ids given in index_label_tbl and returns the index label associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the index label of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids(COL_TYPE_ENUM.COL_INT), and one to hold the returned index labels (COL_TYPE_ENUM.COL_STRING).
- index_col - The name of the column containing the list of market index ids.
- label_col - The name of the column to receive the returned index labels.

**Throws**
- OException

**AvsFunction:** TABLE_ColSetIndexLabelN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(idx_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexLabel(idx_list,"index_id", "idx_label"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `tableColConvertGptNameToJd`

```java
public static int tableColConvertGptNameToJd( Table table, int index, java.lang.String gpt_name_col, java.lang.String jd_col) throws OException
```

For a given index_id, takes a list of grid point names given in gridpoint_tbl and for each returns the Julian date that represents the contract expiration date of the nearby contract referenced by the grid point. For example, if the grid point name given is " 2corn" and the nearby contact for that grid point in the given index is the Dec-99 corn futures contract, the function will return the Julian date representation of November 22nd, 1999, the expiration date of the Dec-99 corn futures contract. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. The id of the market index for which contract expiration dates are to be returned. The name of the column to receive the returned contract expiration dates. The name of the column containing grid point names. A table with at least two (2)columns, one for the given grid point names (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian dates representing the expiration dates of the nearby contracts referenced by the grid points (COL_TYPE_ENUM.COL_INT). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index -
- gpt_name_col -
- jd_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertGptNameToJdN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double three_m_rate; int x; int y; int z; int gpt_id; int index_id; int irr_end; int irr_start; int num_pfolios; int num_rows_report; int pfolio_id; int three_m_point; int today; String file_name; String gpt_name; String index_name; String info_str; String pfolio_name; Table full_report; Table gen_results; Table irr_results; Table pfolio_list; Table report; Table sim_results; today = OCalendar.today(); pfolio_list = Table.tableNew(); Ref.loadFromRef(pfolio_list, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); report = Table.tableNew(); report.addCols( "I(gpt_id), S(gpt_name), I(gpt_date), F(index_rate), F(three_m_rate), F(offset), S(index_name), S(pfolio_name)"); report.setColFormatAsDate( "gpt_date"); full_report = report.cloneTable(); num_pfolios = pfolio_list.getNumRows(); for(x=1;x<=num_pfolios;x++) { pfolio_id = pfolio_list.getInt(1,x); pfolio_name = pfolio_list.getString(2,x); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); if (Table.isTableValid(sim_results) == 0) { OConsole.oprint("Portfolio " + pfolio_name + " does not have EOD results saved!\n"); continue; } gen_results = SimResult.getGenResults(sim_results,1); irr_start = gen_results.findInt( RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE, PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT, SEARCH_ENUM.FIRST_IN_GROUP); irr_end = gen_results.findInt( RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE, PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT, SEARCH_ENUM.LAST_IN_GROUP); if (irr_start <= 0) continue; for(y=irr_start;y<=irr_end;y++) { index_id = gen_results.getInt( RESULT_GEN_COL_ENUM.GEN_DISC_IDX, y); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); irr_results = gen_results.getTable( RESULT_GEN_COL_ENUM.GEN_RESULT_TABLE, y); report.fillClear(); report.fillSetSourceTable( irr_results); report.fillAddMatchInt( 0, "id", MATCH_CMP_ENUM.MATCH_GE); report.fillAddData( "gpt_id", "id"); report.fillAddData( "gpt_name", "label"); report.fillAddData( "index_rate", "result"); report.fill(); Index.tableColConvertGptNameToJd(report, index_id, "gpt_name", "gpt_date"); num_rows_report = report.getNumRows(); three_m_point = 0; for(z=1;z<=num_rows_report;z++) { gpt_name = Str.pureString(report.getString( "gpt_name",z)); if (Str.iEqual(gpt_name, "3m") == 1) { three_m_point = z; break; } if (Str.containsSubString(gpt_name, "3m") == 1) { three_m_point = z; break; } } if (three_m_point > 0) { gpt_id = report.getInt( "gpt_id", three_m_point); three_m_rate = report.getDouble( "index_rate", three_m_point); info_str = "Three 3m point is Gpt. Id " + Str.intToStr(gpt_id) + " with a Rate of " + Str.doubleToStr(three_m_rate) + " for Index " + index_name + "\n"; OConsole.oprint(info_str); } else { three_m_rate = 0.0; info_str = "No 3m point for Index " + index_name + "\n"; OConsole.oprint(info_str); } report.setColValString( "index_name", index_name); report.setColValString( "pfolio_name", pfolio_name); report.setColValDouble( "three_m_rate", three_m_rate); report.mathSubCol( "three_m_rate", "index_rate", "offset"); file_name = "index_eff_rates." + index_name + "." + pfolio_name + ".txt"; report.hideTitles(); report.hideTitleBreaks(); report.colAllHide(); report.colShow( 2); report.colShow( 6); report.commaSep(); report.printTableToFile( file_name); report.copyRowAddAll( full_report); report.clearRows(); } sim_results.destroy(); } file_name = "all_data.txt"; full_report.printTableDumpToFile( file_name); full_report.destroy(); pfolio_list.destroy(); report.destroy(); Util.exitSucceed(); } }

### `tableColConvertGptNameToJd`

```java
public static int tableColConvertGptNameToJd( Table table, int index, int gpt_name_col, int jd_col) throws OException
```

For a given index_id, takes a list of grid point names given in gridpoint_tbl and for each returns the Julian date that represents the contract expiration date of the nearby contract referenced by the grid point. For example, if the grid point name given is " 2corn" and the nearby contact for that grid point in the given index is the Dec-99 corn futures contract, the function will return the Julian date representation of November 22nd, 1999, the expiration date of the Dec-99 corn futures contract. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. The id of the market index for which contract expiration dates are to be returned. The number of the column to receive the returned contract expiration dates. The number of the column containing grid point names. A table with at least two (2)columns, one for the given grid point names (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian dates representing the expiration dates of the nearby contracts referenced by the grid points (COL_TYPE_ENUM.COL_INT). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index -
- gpt_name_col -
- jd_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertGptNameToJd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColConvertGptNameToJd. This function converts a column of grid point names to julian dates. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "julian dates of gridpoints", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // 1020001 is the index_id for LIBOR.USD Index.tableColConvertGptNameToJd(index_table, 1020001, 2, 3); //The line below shows how to use Index.tableColConvertGptNameToJd() //Index.tableColConvertGptNameToJd(index_table, 1020001, "gpt_name", "julian dates of gridpoints"); index_table.viewTable(); index_table.destroy(); } }

### `tableColIndexDateToDF`

```java
public static int tableColIndexDateToDF( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String df_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- df_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToDFN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToDF`

```java
public static int tableColIndexDateToDF( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String df_col, BMO_ENUMERATION bmo) throws OException
```

Takes data from the index id and date columns of the corresponding index and uses this data to determine the discount factor. The optional argument BMO specifies the input type, Bid, Mid, or Offer. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), and one for the returned discount factors (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The name of the column containing the market index ids.
- date_col - The name of the column containing the Julian dates.
- df_col - The name of the column to receive the returned discount.
- bmo - Specifies input type Bid, Middle, Offer (optional)

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToDFN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToDF`

```java
public static int tableColIndexDateToDF( Table table, int index_col, int date_col, int df_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- df_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToDF

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToDF`

```java
public static int tableColIndexDateToDF( Table table, int index_col, int date_col, int df_col, BMO_ENUMERATION bmo) throws OException
```

Takes a list of indexes and Julian dates given in indexdate_tbl and for each index/date pair returns the discount factor applicable to that date for that index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), and one for the returned discount factors (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing the market index ids.
- date_col - The number of the column containing the Julian dates.
- df_col - The number of the column to receive the returned discount factors.
- bmo -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToDF

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToAnnZr`

```java
public static int tableColIndexDateToAnnZr( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String df_col, java.lang.String daycnt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- df_col -
- daycnt -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToAnnZrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, "proj_index", "exp_date", "annualized_rates"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToAnnZr`

```java
public static int tableColIndexDateToAnnZr( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String df_col, java.lang.String daycnt, BMO_ENUMERATION bmo) throws OException
```

For a given yield basis, takes a list of indexes and Julian dates given in indexdate_tbl and for each index/date pair returns the annualized zero rate. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), and one for the returned annualized zero rates (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The name of the column containing the market index ids.
- date_col - The name of the column containing the Julian dates.
- df_col -
- daycnt - The name of the yield basis to be used in calculating annualized zero rates. Refer to the yield_basis database table for valid yield basis names.
- bmo -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToAnnZrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, "proj_index", "exp_date", "annualized_rates", "daycount"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToAnnZr`

```java
public static int tableColIndexDateToAnnZr( Table table, int index_col, int date_col, int df_col, java.lang.String daycnt) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- df_col -
- daycnt -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToAnnZr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; int proj_index; int exp_date; int annualized_rates; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, proj_index, exp_date, annualized_rates); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToAnnZr`

```java
public static int tableColIndexDateToAnnZr( Table table, int index_col, int date_col, int df_col, java.lang.String daycnt, BMO_ENUMERATION bmo) throws OException
```

For a given yield basis, takes a list of indexes and Julian dates given in indexdate_tbl and for each index/date pair returns the annualized zero rate. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), and one for the returned annualized zero rates (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing the market index ids.
- date_col - The number of the column containing the Julian dates.
- df_col - The number of the column to receive the returned annualized zero rates.
- daycnt - The name of the yield basis to be used in calculating annualized zero rates. Refer to the yield_basis database table for valid yield basis names.
- bmo -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToAnnZr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, "proj_index", "exp_date", "annualized_rates", "daycount"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToEff`

```java
public static int tableColIndexDateToEff( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String inpform_col, java.lang.String eff_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- inpform_col -
- eff_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToEffN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToEff`

```java
public static int tableColIndexDateToEff( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String inpform_col, java.lang.String eff_col, BMO_ENUMERATION bmo) throws OException
```

Takes a list of indexes, Julian dates, and grid point categories given in idx_date_cat_table and for each index/date/category combination, returns the effective rate. Values in the grid point category column are usually set to -1. See bmo_enumerations MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table with at least four(4) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), one for the given grid point category ids (COL_TYPE_ENUM.COL_INT), and one for the returned effective rates (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing market index ids.
- date_col - The name of the column containing Julian dates.
- inpform_col - The number of the column containing grid point categories.
- eff_col - The name of the column to receive the returned effective rates.
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are used in calculating the effective rates. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToEffN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToEff`

```java
public static int tableColIndexDateToEff( Table table, int index_col, int date_col, int inpform_col, int eff_col) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- index_col -
- date_col -
- inpform_col -
- eff_col -

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColIndexDateToEff`

```java
public static int tableColIndexDateToEff( Table table, int index_col, int date_col, int inpform_col, int eff_col, BMO_ENUMERATION bmo) throws OException
```

Takes a list of indexes, Julian dates, and grid point categories given in idx_date_cat_table and for each index/date/category combination, returns the effective rate. Values in the grid point category column are usually set to -1. See bmo_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table with at least four(4) columns, one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), one for the given grid point category ids (COL_TYPE_ENUM.COL_INT), and one for the returned effective rates (COL_TYPE_ENUM.COL_DOUBLE).
- index_col - The number of the column containing market index ids.
- date_col - The number of the column containing Julian dates.
- inpform_col - The number of the column containing grid point categories.
- eff_col - The number of the column to receive the returned effective rates.
- bmo - (optional, default=-1) A flag to control whether Bid, Mid, or Offer input values are used in calculating the effective rates. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** TABLE_ColIndexDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }

### `tableColConvertIndexToCurrency`

```java
public static int tableColConvertIndexToCurrency( Table table, int index_col, int currency_col) throws OException
```

Takes a list of index ids given in index_tbl and returns the id of the currency associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given index ids (COL_TYPE_ENUM.COL_INT) and one for the returned currency ids (COL_TYPE_ENUM.COL_INT).
- index_col - The number of the column containing market index ids.
- currency_col - The number of the column to receive the returned currency ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertIndexToCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Description: Show how Index.tableColConvertIndexToCurrency. This function places the currency for the index id in the specified column. String what; String from; String where; Table index_table; what = "index_id"; from = "idx_def"; where = "db_status = 1"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "index_currency", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // Column 1 holds the index ids. By calling the function, the currency // for the indices will be put into column 2. Index.tableColConvertIndexToCurrency(index_table, 1, 2); //The line below shows how to use Index.tableColConvertIndexToCurrency() //Index.tableColConvertIndexToCurrency(index_table, "index_id", "index_currency"); index_table.viewTable(); index_table.destroy(); } }

### `tableColConvertIndexToCurrency`

```java
public static int tableColConvertIndexToCurrency( Table table, java.lang.String index_col, java.lang.String currency_col) throws OException
```

Takes a list of index ids given in index_tbl and returns the id of the currency associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least two (2)columns, one for the given index ids (COL_TYPE_ENUM.COL_INT) and one for the returned currency ids (COL_TYPE_ENUM.COL_INT).
- index_col - The name of the column containing market index ids.
- currency_col - The name of the column to receive the returned currency ids.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertIndexToCurrencyN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Description: Show how Index.tableColConvertIndexToCurrency. This function places the currency for the index id in the specified column. String what; String from; String where; Table index_table; what = "index_id"; from = "idx_def"; where = "db_status = 1"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "index_currency", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // Column 1 holds the index ids. By calling the function, the currency // for the indices will be put into column 2. Index.tableColConvertIndexToCurrency(index_table, 1, 2); //The line below shows how to use Index.tableColConvertIndexToCurrency() //Index.tableColConvertIndexToCurrency(index_table, "index_id", "index_currency"); index_table.viewTable(); index_table.destroy(); } }

### `tableLoadGptNameFromId`

```java
public static int tableLoadGptNameFromId( Table table, int gpt_id_col, int gpt_name_tod_col, int gpt_name_yest_col, int sort_col, int index, int lgbd) throws OException
```

Places the name of the grid point today and lgbd in the columns specified by gpt_name_tod_col and gpt_name_yIest_col for each grid point in the column gpt_id. The function uses the information from the curve index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - the table containing the column to convert.
- gpt_id_col - the number of the column containing the grid point id's.
- gpt_name_tod_col - the number of the column to store the grid point name.
- gpt_name_yest_col - the number of the column to store the name of the grid point for yesterday.
- sort_col - the number of the column which contains the grid point sort order.
- index - the index id.
- lgbd - the Julian Date of the last good business day.

**Throws**
- OException

**AvsFunction:** TABLE_LoadGptNameFromId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Delta Table tDelta; String tSingleRes, tSimRes, tResult; String iDelta, iDeltaLoop, iIndex; tDelta = Table.tableNew(); tResult = SimResult.getGenResults(tSimRes); iDelta = tResult.findInt( "result_type", 200, 0); if (iDelta > 0) { tSingleRes = SimResult.getGenResultTables(tResult,PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_SIDE_RESULT); tDelta = tSingleRes.getTable("results",1); // add start and end date columns to hold the julian dates tDelta.addCol( "gpt_name", COL_TYPE_ENUM.COL_STRING); tDelta.addCol( "yest_gpt_name", COL_TYPE_ENUM.COL_STRING); tDelta.addCol( "start_date", COL_TYPE_ENUM.COL_INT); tDelta.addCol( "end_date", COL_TYPE_ENUM.COL_INT); //get the index used // do this per trade!! // have 2 tables, an interim table and an output table //PL - Only Need to Get the SPOT Delta Results and match them with each trade and leg Index.tableLoadGptNameFromId(tDelta, 3, 7, 8, 3, iIndex, OCalendar.getLgbd(OCalendar.today())); for (iDeltaLoop = tDelta.getNumRows(); iDeltaLoop > 0 ; iDeltaLoop--) { iIndex = tDelta.getInt("index",iDeltaLoop); if (iIndex != Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "SPOT.PRICE")) { tDelta.delRow( iDeltaLoop); continue; } } } } }

### `tableColNotnlToNumContracts`

```java
public static int tableColNotnlToNumContracts( Table table, java.lang.String index, java.lang.String notnl, java.lang.String contracts) throws OException
```

Converts a list of notional amounts to the equivalent number of contracts for the specified index. For example, if the standard contract size for an index is 10, then a notional amount of 500 represents 50 standard contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table having the list of notional amounts to be converted.
- index - The name of the column having the list of index ids.
- notnl - The name of the column having the list of notional amounts to be converted.
- contracts - The name of the column to receive the number of contracts.

**Throws**
- OException

**AvsFunction:** TABLE_ColNotnlToNumContractsN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColNotnlToNumContracts. This function converts the notional amount to number of contracts. int index_id; String what; String from; String where; Table table; what = "proj_index, notnl"; from = "parameter"; where = "proj_index = 1020001"; // index_id for LIBOR.USD table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, what, from, where); table.addCol( "number of contracts", COL_TYPE_ENUM.COL_DOUBLE); table.viewTable(); // Column 1 holds the index ids. This function converts // the notional amount in column 2 to the number of contracts // and puts it into column 3. Index.tableColNotnlToNumContracts(table, 1, 2, 3); //The line below shows how to use //Index.tableColNotnlToNumContracts(table, "proj_index", "notnl", "number of contracts"); table.viewTable(); table.destroy(); } }

### `tableColNotnlToNumContracts`

```java
public static int tableColNotnlToNumContracts( Table table, int index_col, int notnl_col, int contracts_col) throws OException
```

Converts a list of notional amounts to the equivalent number of contracts for the specified index. For example, if the standard contract size for an index is 10, then a notional amount of 500 represents 50 standard contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table having the list of notional amounts to be converted.
- index_col - The number of the column having the list of index ids.
- notnl_col - The number of the column having the list of notional amounts to be converted.
- contracts_col - The number of the column to receive the number of contracts.

**Throws**
- OException

**AvsFunction:** TABLE_ColNotnlToNumContracts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColNotnlToNumContracts. This function converts the notional amount to number of contracts. int index_id; String what; String from; String where; Table table; what = "proj_index, notnl"; from = "parameter"; where = "proj_index = 1020001"; // index_id for LIBOR.USD table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, what, from, where); table.addCol( "number of contracts", COL_TYPE_ENUM.COL_DOUBLE); table.viewTable(); // Column 1 holds the index ids. This function converts // the notional amount in column 2 to the number of contracts // and puts it into column 3. Index.tableColNotnlToNumContracts(table, 1, 2, 3); //The line below shows how to use //Index.tableColNotnlToNumContracts(table, "proj_index", "notnl", "number of contracts"); table.viewTable(); table.destroy(); } }

### `tableLoadParentIndexes`

```java
public static int tableLoadParentIndexes( Table parent_table, int index_id) throws OException
```

Loads parent_table with the index ids of the market indexes that are parents of the specified index.

**Parameters**
- parent_table - The table to receive the returned parent index ids. The table will be returned with a new column named parent_idx.
- index_id - The id of the market index for which parent index ids will be returned.

**Throws**
- OException

**AvsFunction:** TABLE_LoadParentIndexes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int x; int curr_idx; Table index_list2; Table param_table; Table parent_tbl; Table tmp_idx_list; index_list2 = Table.tableNew(); index_list2.addCol( "index_id", COL_TYPE_ENUM.COL_INT); tmp_idx_list = Table.tableNew(); tmp_idx_list.select(param_table, "DISTINCT, proj_index(index_id)", "param_seq_num GT - 1"); for(x=1;x<=tmp_idx_list.getNumRows();x++) { curr_idx = tmp_idx_list.getInt(1,x); parent_tbl = Table.tableNew(); Index.tableLoadParentIndexes(parent_tbl, curr_idx); parent_tbl.copyColAppend(1,index_list2,1); parent_tbl.destroy(); } } }

### `tableLoadParentIndexes`

```java
public static int tableLoadParentIndexes( Table parent_table, int index_id, int inheritance) throws OException
```

Loads parent_table with the index ids of the market indexes that are parents of the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- parent_table - The table to receive the returned parent index ids. The table will be returned with a new column named parent_idx.
- index_id - The id of the market index for which parent index ids will be returned.
- inheritance - (optional, default=0) When set to 0 will always get the index's parents. When set to 1 it will only get index's parents when the index definition inheritance field is set to Yes.

**Throws**
- OException

**AvsFunction:** TABLE_LoadParentIndexes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int x; int curr_idx; Table index_list2; Table param_table; Table parent_tbl; Table tmp_idx_list; index_list2 = Table.tableNew(); index_list2.addCol( "index_id", COL_TYPE_ENUM.COL_INT); tmp_idx_list = Table.tableNew(); tmp_idx_list.select(param_table, "DISTINCT, proj_index(index_id)", "param_seq_num GT - 1"); for(x=1;x<=tmp_idx_list.getNumRows();x++) { curr_idx = tmp_idx_list.getInt(1,x); parent_tbl = Table.tableNew(); Index.tableLoadParentIndexes(parent_tbl, curr_idx, 1); parent_tbl.copyColAppend(1,index_list2,1); parent_tbl.destroy(); } } }

### `tableLoadChildIndexes`

```java
public static int tableLoadChildIndexes( Table parent_table, int index_id) throws OException
```

For the specified parent index, returns a table containing a list of its children. This only works if the children indexes are already loaded in the script. Use listDirectChildren () otherwise. Use listDirectChildren () otherwise. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- parent_table - The table to receive the list of indexes that are children of the index specified by parent_index_id. The table should be given with no rows or columns. It will be returned with a column named "child_idx" containing the ids of the child indexes.
- index_id - The id of the index for which child indexes will be returned.

**Throws**
- OException

**AvsFunction:** TABLE_LoadChildIndexes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // EXAMPLE 1 int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); Table child_list = Table.tableNew(); Index.tableLoadChildIndexes(child_list, index_id); child_list.viewTable(); child_list.destroy(); } // EXAMPLE 2 void main() { int testbool; int index_id; String outputname; String what_str; String from_str; String where_str; String index_name; Table output; Table index_list; // Set index name you want to bring children in for below index_name = "POST_Chev_MidSun"; output = Table.tableNew(); index_list = Table.tableNew(); //Get index_list what_str = "index_id"; from_str = "idx_def"; where_str = "db_status = 1" ; DBaseTable.loadFromDbWithSQL(index_list, what_str, from_str, where_str); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); // Loading all indexes Sim.loadIndexList(index_list,1); testbool = Index.tableLoadChildIndexes(output, index_id); //Set Table Titles outputname = "Child Indexes of "+ index_name; output.setTableTitle( outputname); //View Tables output.viewTable(); //Destructors output.destroy(); index_list.destroy(); } }

### `tableGetSharedInsFromGpts`

```java
public static int tableGetSharedInsFromGpts( Table table, int index, int gpt_col, int ins_num_col) throws OException
```

For the specified index, takes a list of grid point IDs given in gpt_ins_num_tbl and returns the ins_num of the shared holding instrument associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of grid point for which the associated ins_num of each will be returned. The table must have at least two (2) columns, one to hold the list of grid point IDs (COL_TYPE_ENUM.COL_INT), and one to hold the returned ins_nums (COL_TYPE_ENUM.COL_INT).
- index - The id of the market index to which the table of grid points pertains.
- gpt_col - The number of the column containing the list of grid point IDs.
- ins_num_col - The number of the column to receive the returned shared ins_nums.

**Throws**
- OException

**AvsFunction:** TABLE_GetSharedInsFromGpts

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; String what_str; String from_str; String where_str; Table idx_table; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Load the Indexes Gridpoints from the DB what_str = "idx_gpt_def.gpt_id"; from_str = "idx_def, idx_gpt_def"; where_str = "idx_def.index_id = " + index_id + " and idx_def.db_status = 1 " + " and idx_gpt_def.index_version_id = idx_def.index_version_id"; idx_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(idx_table, what_str, from_str, where_str); idx_table.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); // Get the shared instruments Index.tableGetSharedInsFromGpts(idx_table,index_id, 1,2); idx_table.viewTable(); idx_table.destroy(); } }

### `tableGetSharedInsFromGpts`

```java
public static int tableGetSharedInsFromGpts( Table table, int index, java.lang.String gpt_col, java.lang.String ins_num_col) throws OException
```

For the specified index, takes a list of grid point IDs given in gpt_ins_num_tbl and returns the ins_num of the shared holding instrument associated with each. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of grid point for which the associated ins_num of each will be returned. The table must have at least two (2) columns, one to hold the list of grid point IDs (COL_TYPE_ENUM.COL_INT), and one to hold the returned ins_nums (COL_TYPE_ENUM.COL_INT).
- index - The id of the market index to which the table of grid points pertains.
- gpt_col - The name of the column containing the list of grid point IDs.
- ins_num_col - The name of the column to receive the returned shared ins_nums.

**Throws**
- OException

**AvsFunction:** TABLE_GetSharedInsFromGptsN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; String what_str; String from_str; String where_str; Table idx_table; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Load the Indexes Gridpoints from the DB what_str = "idx_gpt_def.gpt_id"; from_str = "idx_def, idx_gpt_def"; where_str = "idx_def.index_id = " + index_id + " and idx_def.db_status = 1 " + " and idx_gpt_def.index_version_id = idx_def.index_version_id"; idx_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(idx_table, what_str, from_str, where_str); idx_table.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); // Get the shared instruments Index.tableGetSharedInsFromGpts(idx_table, index_id, "gpt_id", "ins_num"); idx_table.viewTable(); idx_table.destroy(); } }

### `indexDateToEff`

```java
public static double indexDateToEff(int index_id, int jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- jd -

**Throws**
- OException

**AvsFunction:** IndexDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. // rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }

### `indexDateToEff`

```java
public static double indexDateToEff(int index_id, int jd, int inp_form) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- jd -
- inp_form -

**Throws**
- OException

**AvsFunction:** IndexDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. // rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }

### `indexDateToEff`

```java
public static double indexDateToEff(int index_id, int jd, int inp_form, BMO_ENUMERATION bmo) throws OException
```

Returns the effective input value for the given index and date. None. See bmo_enumerations. See gridpoint_input_form_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which an effective input value is to be returned.
- jd - The Julian date for which an effective input value is to be returned.
- inp_form - (optional, default=-1) A flag to control the format of the returned effective input value. See gridpoint_input_form_enumerations for valid values and their meaning. If omitted or input_form=-1, the default input_form for the grid point will be returned.
- bmo - (optional, default=-1) A flag to control whether the Bid, Mid,or Offer effective input values is returned. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** IndexDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1,-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }

### `indexDelayedDateToEff`

```java
public static double indexDelayedDateToEff(int index_id, int jd) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- jd -

**Throws**
- OException

**AvsFunction:** IndexDelayedDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }

### `indexDelayedDateToEff`

```java
public static double indexDelayedDateToEff(int index_id, int jd, int inp_form) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id -
- jd -
- inp_form -

**Throws**
- OException

**AvsFunction:** IndexDelayedDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }

### `indexDelayedDateToEff`

```java
public static double indexDelayedDateToEff(int index_id, int jd, int inp_form, BMO_ENUMERATION bmo) throws OException
```

Returns the effective input value for the given index and modified date. The date is modified by the "days delayed" for the index. None. See bmo_enumerations. See gridpoint_input_form_enumerations. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which an effective input value is to be returned.
- jd - The Julian date for which an effective input value is to be returned a after the date is modified by the "days delayed" for the index.
- inp_form - (optional, default=-1) A flag to control the format of the returned effective input value. See gridpoint_input_form_enumerations for valid values and their meaning. If omitted or input_form=-1, the default input_form for the grid point will be returned.
- bmo - (optional, default=-1) A flag to control whether the Bid, Mid,or Offer effective input values is returned. See bmo_enumerations for valid values and their meaning.

**Throws**
- OException

**AvsFunction:** IndexDelayedDateToEff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }

### `loadAllDefs`

```java
public static Table loadAllDefs() throws OException
```

Returns a table containing current index definition details for all market indexes in the system. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** create_idx_def_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_table = Index.loadAllDefs(); idx_table.viewTable(); idx_table.destroy(); } }

### `listAllIndexes`

```java
public static Table listAllIndexes() throws OException
```

This function returns a table containing data about all of the valid indexes in the system. In this context, a valid index means an index that has not been set to a status of "amended" or "deleted." MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INDEX_ListAllIndexes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_info = Index.listAllIndexes(); index_info.viewTable(); Util.exitSucceed(); } }

### `listDirectParents`

```java
public static Table listDirectParents(int index_id) throws OException
```

This function gets a list of all of an indexes parents. It does not recurse up all of the parents to get their parents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which a list of its direct parent indexes is to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_ListDirectParents

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC"); Table parent_list = Index.listDirectParents(index_id); parent_list.viewTable(); parent_list.destroy(); } }

### `listDirectParents`

```java
public static Table listDirectParents(java.lang.String index_name) throws OException
```

This function gets a list of all of an indexes parents. It does not recurse up all of the parents to get their parents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which a list of its direct parent indexes is to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_ListDirectParentsByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC"); Table parent_list = Index.listDirectParents(index_id); parent_list.viewTable(); parent_list.destroy(); } }

### `listDirectChildren`

```java
public static Table listDirectChildren(int index_id) throws OException
```

This function gets a list of all of an indexes children. It does not recurse down to all of the children to get their children. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index for which a list of its direct child indexes is to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_ListDirectChildren

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); Table child_list = Index.listDirectChildren(index_id); child_list.viewTable(); child_list.destroy(); } }

### `listDirectChildren`

```java
public static Table listDirectChildren(java.lang.String index_name) throws OException
```

This function gets a list of all of an index's children. It does not recurse down to all of the children to get to their children. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - The name of the market index for which a list of its direct child indexes is to be returned.

**Throws**
- OException

**AvsFunction:** INDEX_ListDirectChildrenByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); Table child_list = Index.listDirectChildren(index_id); child_list.viewTable(); child_list.destroy(); } }

### `importDefs`

```java
public static int importDefs( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** INDEX_ImportDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); retval = Index.importDefs(tblFile); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }

### `importDefs`

```java
public static int importDefs( Table file_names, Table idx_list) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- idx_list -

**Throws**
- OException

**AvsFunction:** INDEX_ImportDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); retval = Index.importDefs(tblFile, Util.NULL_TABLE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }

### `importDefs`

```java
public static int importDefs( Table file_names, Table idx_list, int replace_existing) throws OException
```

Imports market index definitions from one or more text files. This function can be used to import index definitions from text files that were created using exportDefs . See exportDefs for details on exporting index definitions to a text file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names - A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING).
- idx_list - (optional, default=0) A pointer to a table. The structure and contents are ignored.
- replace_existing - (optional, default=0) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** INDEX_ImportDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int replace, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); replace = 0; retval = Index.importDefs(tblFile, Util.NULL_TABLE, replace); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }

### `exportDefs`

```java
public static int exportDefs( Table file_name, Table idx_list) throws OException
```

Exports market index definitions to a text file. This function can be used to export index definitions from one system database to a text file that can then be used with importDefs for importing into another database. See importDefs for details on importing index definitions from a text file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - A pointer to a table that contains the full path and filename of the file to be exported to. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING). The file given in the first row of the table will be the export file. Any additional rows in the table will be ignored.
- idx_list - A pointer to a table with a list of index definitions to be exported. The table must have two columns: "index id" (COL_TYPE_ENUM.COL_INT) and "index name" (COL_TYPE_ENUM.COL_STRING).

**Throws**
- OException

**AvsFunction:** INDEX_ExportDefs

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile, tblIndex; int index, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); //Setup idx tblIndex = Table.tableNew(); index = 1020001; tblIndex.addCol("index id", COL_TYPE_ENUM.COL_INT); tblIndex.addCol("index name", COL_TYPE_ENUM.COL_STRING); tblIndex.addRow(); tblIndex.setInt(1, 1, index); tblIndex.setString(2, 1, Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index)); retval = Index.exportDefs(tblFile, tblIndex); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful export"); } else { OConsole.oprint("\nFailed export"); } tblFile.destroy(); tblIndex.destroy(); } }

### `importDefs`

```java
public static int importDefs(java.lang.String config_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** INDEX_ImportDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int replace, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); replace = 0; retval = Index.importDefs(tblFile, Util.NULL_TABLE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }

### `importDefs`

```java
public static int importDefs(java.lang.String config_name, int replace_existing) throws OException
```

Imports market index definitions from one or more text files. This function can be used to import index definitions from text files that were created using exportDefs . See exportDefs for details on exporting index definitions to a text file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name - A pointer to a table that contains the full path and filename of the import text files. The table must have one column named, "file name" of type (COL_TYPE_ENUM.COL_STRING).
- replace_existing - (optional, default=0) A flag to indicate whether or not to replace definitions that already exist in the database with any matching definitions being imported. 0=Do not replace, 1=Replace.

**Throws**
- OException

**AvsFunction:** INDEX_ImportDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int replace, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); replace = 0; retval = Index.importDefs(tblFile, Util.NULL_TABLE, replace); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }

### `exportDefs`

```java
public static int exportDefs(java.lang.String config_name) throws OException
```

Exports market index definitions to a text file. This function can be used to export index definitions from one system database to a text file that can then be used with importDefs for importing into another database. See importDefs for details on importing index definitions from a text file. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config_name -

**Throws**
- OException

**AvsFunction:** INDEX_ExportDefsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile, tblIndex; int index, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); //Setup idx tblIndex = Table.tableNew(); index = 1020001; tblIndex.addCol("index id", COL_TYPE_ENUM.COL_INT); tblIndex.addCol("index name", COL_TYPE_ENUM.COL_STRING); tblIndex.addRow(); tblIndex.setInt(1, 1, index); tblIndex.setString(2, 1, Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index)); retval = Index.exportDefs(tblFile, tblIndex); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful export"); } else { OConsole.oprint("\nFailed export"); } tblFile.destroy(); tblIndex.destroy(); } }

### `replaceThisInGptFormula`

```java
public static int replaceThisInGptFormula() throws OException
```

Function not supported. Intended for Open Link use only. This function is used to change the grid point formula for all grid points that have the keyword "this" in the formula to current. This replacement is not a direct replacement. The "current" keyword behaves differently than the "this" keyword. Here are all the changes that can occur. original: new: -------- ----- this-11 current-12 this+1 current this<space> (current-1) this+ (current-1) this- (current-1) this, (current-1) this) (current-1) MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INDEX_ReplaceThisInGptFormula

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.replaceThisInGptFormula(); if (retval < 0) { OConsole.oprint("Gpt Formula Update Failed\n"); } else { OConsole.oprint("Gpt Formula Update Successful\n"); } } }

### `renameByName`

```java
public static int renameByName(java.lang.String indexName, java.lang.String newName) throws OException
```

This function renames the index whose id/name is passed as parameter with the new name passed as the second parameter. The functions check all existing index formulas to ensure that the Index is not referred to in any of the formulas. If it is, then the function returns failure. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- indexName - The name of the index to be renamed
- newName - The new name to rename the index with

**Throws**
- OException

**AvsFunction:** INDEX_RenameByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = Index.renameByName("OldName.USD", "NewName.USD"); //retVal = Index.renameById(1020444, "NewName.USD"); OConsole.oprint("Retval is " + retVal); } }

### `renameById`

```java
public static int renameById(int indexId, java.lang.String newName) throws OException
```

This function renames the index whose id/name is passed as parameter with the new name passed as the second parameter. The functions check all existing index formulas to ensure that the Index is not referred to in any of the formulas. If it is, then the function returns failure. None MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- indexId - The id of the index to be renamed?
- newName - The new name to rename the index with

**Throws**
- OException

**AvsFunction:** INDEX_RenameById

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = Index.renameByName("OldName.USD", "NewName.USD"); //retVal = Index.renameById(1020444, "NewName.USD"); OConsole.oprint("Retval is " + retVal); } }

### `setCurveLabel`

```java
public static int setCurveLabel(java.lang.String indexName, java.lang.String newLabel) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- indexName -
- newLabel -

**Throws**
- OException

**AvsFunction:** INDEX_SetCurveLabel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = Index.setCurveLabel ("Surv_MyCurve.USD", "I changed the label"); if( retVal != OLF_RETURN_SUCCEED ) { OConsole.oprint( DBase.retrieveErrorInfo(retVal, "Index.setCurveLabel Failed."); } } }

### `refreshShm`

```java
public static int refreshShm(int force_refresh) throws OException
```

For all published indexes, this function refreshes the index definition and market data from the cache engine. A published index is one that's already loaded and available to the session for pricing trades. A "session" is a single instance of a running Endur or Findur application. This function reloads all of the indexes that have changed from shared memory. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- force_refresh - 0 = only recalculate indexes 1 = Refresh as per the above description.

**Throws**
- OException

**AvsFunction:** INDEX_RefreshShm

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.refreshShm( 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshShm Failed." ) ); } } }

### `refreshDb`

```java
public static int refreshDb(int force_refresh) throws OException
```

For all currently published indexes, this function refreshes the index's market rates or prices from the Universal datasets stored in the database. The index definition will be refreshed only if the universal dataset requires a different version of the index. A published index is one that's already loaded and available to the session for pricing trades. A "session" is a single instance of a running Endur or Findur application. In versions V50R4 and V52 and above, any volatility and correlationdatasets currently published will also be refreshed. Functionality is enhanced in V50R4 and V52 and above. See description for details. The refreshDb () call was inefficient, making individual database calls to check the version for each index loaded. INDEX_RefreshDB() has been modified to go to the database once for the index version information. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- force_refresh - 0 = Refresh a dataset only if a new Universal dataset has been saved in the database since the last time the index was published. 1 = Refresh unconditionally.

**Throws**
- OException

**AvsFunction:** INDEX_RefreshDb

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.refreshDb( 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshDb Failed." ) ); } } }

### `refreshDbList`

```java
public static int refreshDbList( Table table, int force_refresh) throws OException
```

For all indexes in the "table" argument, this function refreshes the index's market rates or prices from the Universal datasets stored in the database. The index definition will be refreshed only if the universal dataset requires a different version of the index or if the index is not currently published. A published index is one that's already loaded and available to the session for pricing trades. A "session" is a single instance of a running Endur or Findur application. Any volatility and correlation datasets currently published will also be refreshed. This function refreshes index market rates/ prices in Script Engine memory from the Universal datasets stored in the database for all indexes listed in the given table. If an index in the table is not already loaded in Script Engine memory, it will get loaded. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table in memory containing the list of indexes to be refreshed. The first column must be of type COL_TYPE_ENUM.COL_INT and must contain the index id.
- force_refresh - 0 = Refresh a dataset only if a new Universal dataset has been saved in the database since the last time the index was published. 1 = Refresh unconditionally.

**Throws**
- OException

**AvsFunction:** INDEX_RefreshDbList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshDbList( t, 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshDbList Failed." ) ); } t.destroy(); } }

### `tableCflowsToDiscCflows`

```java
public static int tableCflowsToDiscCflows( Table table, int index_id, BMO_ENUMERATION bmo) throws OException
```

Given a table of cash flow amounts, this function calculates the discounted amounts based on the given discounting index and bid, mid, or offer indicator. The table containing the cash flow amounts must contain at least two columns: cflow_date and cflow. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to a table in memory containing the list of cash flow amounts to be discounted. The table must have at least these two columns: cflow_date (COL_TYPE_ENUM.COL_INT) and cflow (COL_TYPE_ENUM.COL_DOUBLE).
- index_id - The id of a market index having the discount factors to be used.
- bmo - An integer code to indicate which discount factors are to be used, bid, mid, or offer. See bmo_enumerations for valid choices.

**Throws**
- OException

**AvsFunction:** TABLE_CflowsToDiscCflows

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table TblCashFlow; int retval; TblCashFlow = Table.tableNew(); TblCashFlow.addCol( "cflow_date", COL_TYPE_ENUM.COL_INT); TblCashFlow.addCol( "cflow", COL_TYPE_ENUM.COL_DOUBLE); TblCashFlow.addNumRows( 5); TblCashFlow.setInt( 1, 1, 37500); TblCashFlow.setInt( 1, 2, 37600); TblCashFlow.setInt( 1, 3, 37700); TblCashFlow.setInt( 1, 4, 37800); TblCashFlow.setInt( 1, 5, 37900); TblCashFlow.setDouble( 2, 1, 100); TblCashFlow.setDouble( 2, 2, 100); TblCashFlow.setDouble( 2, 3, 100); TblCashFlow.setDouble( 2, 4, 100); TblCashFlow.setDouble( 2, 5, 100); TblCashFlow.viewTable(); // Use an index ID from the db (in this case, LIBOR.USD, as determined in idx_def retval = Index.tableCflowsToDiscCflows (TblCashFlow, 1020004, BMO_ENUMERATION.BMO_MID); TblCashFlow.viewTable(); OConsole.oprint ("\n" + retval); TblCashFlow.destroy(); } }

### `shmgetIndexCurrency`

```java
public static int shmgetIndexCurrency(int index_id) throws OException
```

Returns the currency id of the currency associated with the given index as it is defined in shared memory. This could be different than the index definition stored in the database. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index for which the associated currency id is to be returned.

**Throws**
- OException

**AvsFunction:** shm_get_index_currency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.GBP"); int ccy_id = Index.shmgetIndexCurrency(index_id); String ccy_name = Table.formatRefInt(ccy_id, SHM_USR_TABLES_ENUM.CURRENCY_TABLE); OConsole.oprint("The currency for LIBOR.BGP is " + ccy_name + "\n"); } }

### `importMdoTicker`

```java
public static void importMdoTicker( Table import_tbl) throws OException
```

Updates the MDO ID (or Feed ID) of the list of grid points given in gpt_mdo_id_tbl. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- import_tbl - A table containing the list of grid points for which MDO IDs will be updated. The table must have three columns, index_id (COL_TYPE_ENUM.COL_INT), gridpoint_name (COL_TYPE_ENUM.COL_STRING), and ticker(COL_TYPE_ENUM.COL_STRING). The grid point's MDO ID will be updated to the value in the ticker column.

**Throws**
- OException

**AvsFunction:** INDEX_ImportMdoTicker

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row; Table mdotable; // create the table mdotable = Table.tableNew(); mdotable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); mdotable.addCol( "gridpoint_name", COL_TYPE_ENUM.COL_STRING); mdotable.addCol( "ticker", COL_TYPE_ENUM.COL_STRING); // rename a ticker in LIBOR.USD index row = mdotable.addRow(); mdotable.setInt( "index_id", row, 1020001); mdotable.setString( "gridpoint_name", row, "2m"); mdotable.setString( "ticker", row, "/CLQ8"); // rename a ticker in SCENARIO_TARGET_TYPE.SPOT_FX index row = mdotable.addRow(); mdotable.setInt( "index_id", row, 1020029); mdotable.setString( "gridpoint_name", row, "DEM"); mdotable.setString( "ticker", row, "DEM="); // update the tickers Index.importMdoTicker(mdotable); } }

### `getInfoDoubleValue`

```java
public static double getInfoDoubleValue(int index_id, java.lang.String type_name) throws OException
```

Gets a double value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. These functions can either return an actual double value, or if an item requested is actually of type integer, then the conversion is done automatically. Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index id of the index to containing the info field.
- type_name - the name of the index info fields containing the desired double

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDoubleValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d; d = Index.getInfoDoubleValue (1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + d); Util.exitSucceed(); } }

### `getInfoDoubleValue`

```java
public static double getInfoDoubleValue(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a double value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. These functions can either return an actual double value, or if an item requested is actually of type integer, then the conversion is done automatically. Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index to containing the info field.
- type_name - the name of the index info fields containing the desired double

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDoubleValueN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d; d = Index.getInfoDoubleValue (1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + d); Util.exitSucceed(); } }

### `getInfoIntValue`

```java
public static int getInfoIntValue(int index_id, java.lang.String type_name) throws OException
```

Gets a integer value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index id of the index to containing the info field.
- type_name - the name of the index info field containing the desired integer.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoIntValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ival; ival = Index.getInfoIntValue(1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + ival); Util.exitSucceed(); } }

### `getInfoIntValue`

```java
public static int getInfoIntValue(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a integer value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index containing the info field.
- type_name - the name of the index info field containing the desired integer.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoIntValueN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ival; ival = Index.getInfoIntValue(1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + ival); Util.exitSucceed(); } }

### `getInfoStringValue`

```java
public static java.lang.String getInfoStringValue(int index_id, java.lang.String type_name) throws OException
```

Gets a string value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. GUI: Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index_id that contains the instance of the index_info structure desired.
- type_name - the name of the index info field containing the desired string.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoStringValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String s; s = Index.getInfoStringValue (1000001, "Cust Name"); OConsole.oprint ("IndexInfo item Cust Name for LIBOR.USD = " + s); Util.exitSucceed(); } }

### `getInfoStringValue`

```java
public static java.lang.String getInfoStringValue(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a string value from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. GUI: Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index that contains the instance of the index_info structure desired.
- type_name - the name of the index info field containing the desired string.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoStringValueN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String s; s = Index.getInfoStringValue (1000001, "Cust Name"); OConsole.oprint ("IndexInfo item Cust Name for LIBOR.USD = " + s); Util.exitSucceed(); } }

### `getInfoDate`

```java
public static int getInfoDate(int index_id, java.lang.String type_name) throws OException
```

Gets a julian date value as an integer from the index's index_info structure. The index_info structure provides extra information that is associated with the index. The date value can be returned from an index_info item that is either of type date or date_time. GUI: Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - int , the index_id that contains the instance of the index_info structure desired.
- type_name - the name of the particular date value desired.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDate (1000001, "Aux Start Date"); OConsole.oprint ("IndexInfo item Aux Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getInfoDate`

```java
public static int getInfoDate(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a julian date value as an integer from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The date value can be returned from an index_info item that is either of type date or date_time. GUI: Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index that contains the instance of the index_info structure desired.
- type_name - the name of index info field that contains the desired date.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDateN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDate (1000001, "Aux Start Date"); OConsole.oprint ("IndexInfo item Aux Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getInfoTime`

```java
public static int getInfoTime(int index_id, java.lang.String type_name) throws OException
```

Gets a julian time value (seconds since midnight) as an integer from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The time value can be returned from an index_info item that is either of type time or date_time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index_id that contains the instance of the index_info structure desired.
- type_name - the name of the index info field containing the desired time.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int time; time = Index.getInfoTime("LIBOR.USD", "Aux Start time"); OConsole.oprint ("IndexInfo item Aux Start Time for LIBOR.USD = " + time); Util.exitSucceed(); } }

### `getInfoTime`

```java
public static int getInfoTime(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a julian time value (seconds since midnight) as an integer from the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The time value can be returned from an index_info item that is either of type time or date_time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index that contains the instance of the index_info structure desired.
- type_name - the name of the index info field containing the desired time.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoTimeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int time; time = Index.getInfoTime("LIBOR.USD", "Aux Start time"); OConsole.oprint ("IndexInfo item Aux Start Time for LIBOR.USD = " + time); Util.exitSucceed(); } }

### `getInfoDateTimeDate`

```java
public static int getInfoDateTimeDate(int index_id, java.lang.String type_name) throws OException
```

Gets a julian date value as an integer from a ODateTime object in the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The date value can be returned from an index_info item that is either of type date or date_time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index_id that contains the instance of the index_info structure desired.
- type_name - the name of the index info fields containing the desired date.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDateTimeDate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDateTimeDate ("LIBOR.USD", "Sch Start Date"); OConsole.oprint ("IndexInfo item Sch Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getInfoDateTimeDate`

```java
public static int getInfoDateTimeDate(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a julian date value as an integer from a ODateTime object in the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The date value can be returned from an index_info item that is either of type date or date_time. GUI: Market Manager -> index definition | View | Index Info This is a menu traversal to a small window with a blotter showing all the index's index_info values. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index that contains the instance of the index_info structure desired.
- type_name - the name of the index info fields containing the desired date.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDateTimeDateN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDateTimeDate ("LIBOR.USD", "Sch Start Date"); OConsole.oprint ("IndexInfo item Sch Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getInfoDateTimeTime`

```java
public static int getInfoDateTimeTime(int index_id, java.lang.String type_name) throws OException
```

Gets a julian time value as an integer from a ODateTime object in the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. The date value can be returned from an index_info item that is of type date_time. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - the index_id that contains the instance of the index_info structure desired.
- type_name - the name of the index info fields containing the desired time.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDateTimeTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDateTimeDate ("LIBOR.USD", "Sch Start Date"); OConsole.oprint ("IndexInfo item Sch Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getInfoDateTimeTime`

```java
public static int getInfoDateTimeTime(java.lang.String index_name, java.lang.String type_name) throws OException
```

Gets a julian time value as an integer from a ODateTime object in the index's index_info structure. The index_info structure is optional, extra information that is associated with the index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - the name of the index that contains the instance of the index_info structure desired.
- type_name - the name of the index info fields containing the desired time.

**Throws**
- OException

**AvsFunction:** INDEX_GetInfoDateTimeTimeN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDateTimeDate ("LIBOR.USD", "Sch Start Date"); OConsole.oprint ("IndexInfo item Sch Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }

### `getAdjustedPricesForSuperIndex`

```java
public static Table getAdjustedPricesForSuperIndex( Table inputT) throws OException
```

This function retrieves the adjusted prices for any Super Index, displaying the output in tables similar to the Adjusted Prices panel. This function will return historical prices only if the column ref_source is set. Note: To access the Adjusted Prices panel, Launch Available Services, enter 'Adjusted Prices' in the Filter Services entry box, and then click on the 'Adjusted Prices' entry. This method returns a table 'Super Index Adj Prices'. This is a parent table which contains one row consisting of two columns, each holding one child table: The first column ('matrix_view') will hold the child table named 'idx_adj_price_viewer_table'. This table's layout is the same as the 'Adjusted Price Viewer' display. This table will display a series of rows, one row per day, with each row having columns for Date, Day Of Week, Holiday (Yes/No), and one column for each period of the day (size of this period being equal to the selected price adjustment increment size), with one or more columns for Daylight Saving Time periods at the end. The second column ('plot_friendly_view') will hold the child table named 'Plot Friendly Prices'. This table's layout is the same as the viewer launched by the 'Plot Friendly' button on the 'Adjusted Price Viewer'. This table will display a series of rows, one row per period (time increment), with each row having the following columns in order: Local Start (time), Local End (time), Price, Price Band, Adjustment (amount), GMT Start (time), GMT End (time). MINIMUM_SYSTEM_VERSION: V19 SECURITY: Security privilege 155 is required

**Parameters**
- inputT - The Input table needs to be created using createInputTableForAdjustedPrices with a corresponding structure. The Input Table MUST have: "super_index" - COL_TYPE_ENUM.COL_INT "start_date" - COL_TYPE_ENUM.COL_INT "end_date" - COL_TYPE_ENUM.COL_INT It MAY have "normalize" - COL_TYPE_ENUM.COL_INT (defaults to 0) "adjustment_matrix" - COL_TYPE_ENUM.COL_INT(defaults to matrix in pwr_pricing_config table) "ref_source" - COL_TYPE_ENUM.COL_INT

**Throws**
- OException

**AvsFunction:** INDEX_GetAdjustedPricesForSuperIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table T; t = Index.createInputTableForAdjustedPrices(); t.setInt("super_index",1,1021020); t.setInt("start_date",1,36738); t.setInt("end_date",1,36740); t.setInt("normalize",1,1); t.setInt("adjustment_matrix",1,2001); t.setInt("ref_source",1,37455); T = Index.getAdjustedPricesForSuperIndex(t); T.viewTable(); } }

### `createInputTableForAdjustedPrices`

```java
public static Table createInputTableForAdjustedPrices() throws OException
```

This function creates the input table for the getAdjustedPricesForSuperIndex . MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** INDEX_CreateInputTableForAdjustedPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table T; t = Index.createInputTableForAdjustedPrices(); t.setInt("super_index",1,1021020); t.setInt("start_date",1,36738); t.setInt("end_date",1,36740); t.setInt("normalize",1,1); t.setInt("adjustment_matrix",1,2001); t.setInt("ref_source",1,10023); t.setInt("index_location",1,108901); T = Index.getAdjustedPricesForSuperIndex(t); T.viewTable(); } }

### `mddRetrieveData`

```java
public static Table mddRetrieveData() throws OException
```

Queries MDD module for a table containing several Market Data Objects (i.e. tickers) with its corresponding internal mdo field ids and values. Prerequisites: the MDD module should be up and running. GUI: In System Monitor, select menu item "View", sub-item "View MDD ticker data". In addition, in Admin Manager--> MDO Setup screen, select menu item "Misc", sub-item "View raw MDD data". retrieve table containing data for tickers specified in the table provided as a parameter. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** MDD_RetrieveData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD; tblMDD = Index.mddRetrieveData(); if (Table.isTableValid(tblMDD) == 1) { tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }

### `mddRetrieveData`

```java
public static Table mddRetrieveData( Table ticker_list) throws OException
```

Queries MDD module for a table containing a single Market Data Object (i.e. ticker) with its corresponding internal mdo field ids and values. Prerequisites: the MDD module should be up and running. GUI: In System Monitor, select menu item "View", sub-item "View MDD ticker data". In addition, in Admin Manager, in MDO Setup screen, select menu item "Misc", sub-item "View raw MDD data". retrieves a table containing data for a single ticker. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ticker_list -

**Throws**
- OException

**AvsFunction:** MDD_RetrieveDataByTickerList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD, tblTickers; tblTickers = Table.tableNew(); tblTickers.addCol("ticker_id", COL_TYPE_ENUM.COL_INT); tblTickers.addRowsWithValues("20001, 20002"); tblMDD = Index.mddRetrieveData(tblTickers); if (Table.isTableValid(tblMDD) == 1){ tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }

### `mddRetrieveData`

```java
public static Table mddRetrieveData(int ticker_id) throws OException
```

Queries MDD module for a table containing all Market Data Objects (i.e. tickers) with their corresponding internal mdo field ids and values. Prerequisites: the MDD module should be up and running. GUI: In System Monitor, select menu item "View", sub-item "View MDD ticker data". In addition, in Admin Manager, in MDO Setup screen, select menu item "Misc", sub-item "View raw MDD data" MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ticker_id -

**Throws**
- OException

**AvsFunction:** MDD_RetrieveDataByTicker

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD; tblMDD = Index.mddRetrieveData(20001); if (Table.isTableValid(tblMDD) == 1) { tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }

### `refixingGetListOfModifiedHistPrices`

```java
public static int refixingGetListOfModifiedHistPrices( Table listT) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- listT -

**Throws**
- OException

**AvsFunction:** REFIXING_GetListOfModifiedHistPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices (); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of modified prices"); Util.exitFail(); } } }

### `refixingGetListOfModifiedHistPrices`

```java
public static int refixingGetListOfModifiedHistPrices( Table listT, Table indexT) throws OException
```

This function gets the list of Historical Prices (daily and hourly) that have been modified and have not been processed yet. It is done by keeping track of changes to historical prices in history tables (one for daily historical price table and one for hourly) and flagging their processed statuses. The processed status is set to 0 on an insert/update/delete in the history table. (Deletes are handled by the Historical Price GUIs ). The 3 functions: 1. refixingGetListOfModifiedHistPrices 2. refixingInsertTransAffectedByPriceChanges 3. refixingRefixTransAffectedByPriceChanges are meant to work together to accomplish the ultimate objective - to automatically refix those instruments whose prices have been fixed with historical prices and now need to be fixed again because of a change in the historical price records. They are split into 3 functions to give the user more control over the process by being able to selectively choose the price records and the instruments. Hence the above 3 functions need to be in the same sequence as above and the structure of the tables returned should not be altered. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- listT - This table should be empty i.e. no cols or rows.
- indexT - Optional, This table filters the list to specific indexes.

**Throws**
- OException

**AvsFunction:** REFIXING_GetListOfModifiedHistPrices

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of modified prices"); Util.exitFail(); } } }

### `refixingInsertTransAffectedByPriceChanges`

```java
public static int refixingInsertTransAffectedByPriceChanges( Table listT) throws OException
```

This function looks at all the historical price records (both daily and hourly) that have been passed in as input and identifies those instruments who have been previously fixed with these price records and now need to be refixed because the price has been changed. A. The 3 functions: 1. refixingGetListOfModifiedHistPrices , 2. refixingInsertTransAffectedByPriceChanges , 3. refixingRefixTransAffectedByPriceChanges are meant to work together to accomplish the ultimate objective - to automatically refix those instruments whose prices have been fixed with historical prices and now need to be fixed again because of a change in the historical price records. They are split into 3 functions to give the user more control over the process by being able to selectively choose the price records and the instruments. Hence the above 3 functions need to be in the same sequence as above and the structure of the tables returned should not be altered. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- listT - This table contains the historical price records that have been selected to be processed.It needs to have a very specific structure. Please see the comment below.

**Throws**
- OException

**AvsFunction:** REFIXING_InsertTransAffectedByPriceChanges

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of trades affected by modified prices"); Util.exitFail(); } } }

### `refixingRefixTransAffectedByPriceChanges`

```java
public static int refixingRefixTransAffectedByPriceChanges( Table listT) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- listT -

**Throws**
- OException

**AvsFunction:** REFIXING_RefixTransAffectedByPriceChanges

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); retval = Index.refixingRefixTransAffectedByPriceChanges (); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to refix trades affected by modified prices.Please look at the output report "); Util.exitFail(); } } }

### `refixingRefixTransAffectedByPriceChanges`

```java
public static int refixingRefixTransAffectedByPriceChanges( Table listT, int fixing_service_id) throws OException
```

This function does two things. 1. First it reprices the instruments in the input table and fixes them and incrementally saves them. 2. Next it updates the process status of the modified historical price record (both daily and hourly ) to 1. Each price record and its associated trans are treated as one database transaction. The following table lists supported toolsets, and their respective exceptions, if any: Toolsets--..Instruments Exceptions Swaps--IAS --IRS-CANCEL Options--None DigOpt--.None LoanDep--.None MetalSwap--.None MetalOp--..None ComSwap--..METAL-SWAP-CANCEL --..ENGY-SWAP-CANCEL ComOPt--..None OTC Paper--.None BondOpt--None Power--None Commodity--None Only unique instruments are processed by this function. In addition, the following exclusions apply - Energy LTP, Energy TS, instruments of type ABS, instruments with floating notional exchanges, Commodity instruments with nearby not equal to zero (when using averaging reset method), Commodity instruments with reset date equal to current date. Floating cash flows will not be repriced with the new rate by this function. A. The 3 functions: 1. refixingGetListOfModifiedHistPrices , 2. refixingInsertTransAffectedByPriceChanges , 3. refixingRefixTransAffectedByPriceChanges are meant to work together to accomplish the ultimate objective - to automatically refix those instruments whose prices have been fixed with historical prices and now need to be fixed again because of a change in the historical price records. They are split into 3 functions to give the user more control over the process by being able to selectively choose the price records and the instruments. Hence the above 3 functions need to be in the same sequence as above and the structure of the tables returned should not be altered. B. Security privilege 841 and 1518 are required. Depending on the configuration various PPA related privileges may be required (Please see OLF User Guides for a detailed description of PPA and its privileges). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- listT - This table contains the historical price records and their associated trans that have been selected to be processed.It needs to have a very specific structure. Please see the comment below.
- fixing_service_id -

**Throws**
- OException

**AvsFunction:** REFIXING_RefixTransAffectedByPriceChanges

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); retval = Index.refixingRefixTransAffectedByPriceChanges (listT); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to refix trades affected by modified prices.Please look at the output report "); Util.exitFail(); } } }

### `saveHistoricalPrices`

```java
public static void saveHistoricalPrices( Table index_list) throws OException
```

This function saves the historical price based on the historical price configuration for the list of indexes. It is the equivalent of selecting File->Save Historical from the index input window for each index in the list. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_list - Table , A table with one column of type COL_TYPE_ENUM.COL_INT. Each row contains an index id.

**Throws**
- OException

**AvsFunction:** INDEX_SaveHistoricalPricesByIndexList

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str; int retval; sql_str = "select index_id from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { index_list.destroy(); Util.exitFail(); } Index.saveHistoricalPrices(index_list); index_list.destroy(); Util.exitSucceed(); } }

### `saveHistoricalPrices`

```java
public static int saveHistoricalPrices(int index_id) throws OException
```

This function saves the historical price based on the historical price configuration specified index. It is the equivalent of selecting File->Save Historical on the index input window the for index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - int , > The unique id of the index

**Throws**
- OException

**AvsFunction:** INDEX_SaveHistoricalPricesById

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str, index_name; int retval, x, num_rows; int OLF_RETURN_SUCCEED = 0; sql_str = "select index_id, index_name from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_SUCCEED) { index_list.destroy(); Util.exitFail(); } num_rows = index_list.getNumRows(); for(x=1;x<=num_rows;x++) { index_name = index_list.getString(2, x); retval = Index.saveHistoricalPrices(index_name); if (retval != OLF_RETURN_SUCCEED) { OConsole.oprint("ERROR: Could not save Historical Prices for " + index_name + "\n"); continue; } } index_list.destroy(); Util.exitSucceed(); } }

### `saveHistoricalPrices`

```java
public static int saveHistoricalPrices(java.lang.String index_name) throws OException
```

This function saves the historical price based on the historical price configuration specified index. It is the equivalent of selecting File->Save Historical on the index input window the for index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_name - string , > The name of the index to save.

**Throws**
- OException

**AvsFunction:** INDEX_SaveHistoricalPricesByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str, index_name; int retval, x, num_rows; sql_str = "select index_id, index_name from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { index_list.destroy(); Util.exitFail(); } num_rows = index_list.getNumRows(); for(x=1;x<=num_rows;x++) { index_name = index_list.getString( 2, x); retval = Index.saveHistoricalPrices(index_name); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("ERROR: Could not save Historical Prices for " + index_name + "\n"); continue; } } index_list.destroy(); Util.exitSucceed(); } }

### `importCurveAdjustmentFile`

```java
public static int importCurveAdjustmentFile(java.lang.String filename) throws OException
```

This function imports Curve Adjustment Definition data into the system. The function does the same as selecting Market Manager -> View -> Hourly Curve Adjustments -> File -> Import Adjustments. Users can import data into the system from the screen and from OpenJVS function. The format of the import file must be ... adjustment_name, loc_start_dt_time, loc_end_dt_time, matrix_name, adjustment_type, value, normalize_adjustment example: "TestImportAdjust","01/01/1998","05/31/2001","TestImportMatrix","Ratio","Mon,Tue,Wed,Thu,Fri,Sat,Sun,HSun",0 Security: Security Privilege 150 (Modify Curve Shaping Prices) is required to run importCurveAdjustmentFile GUI: Market Manager -> View -> Hourly Curve Adjustments -> File -> Import Adjustments MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the name of the import file

**Throws**
- OException

**AvsFunction:** INDEX_ImportCurveAdjustmentFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:/ImportFiles/Old Imports for Curve Adjustment/import_definition01.txt"; int retval = Index.importCurveAdjustmentFile (filename); } }

### `importCurveMatrixFile`

```java
public static int importCurveMatrixFile(java.lang.String filename) throws OException
```

This function imports Curve Matrix Definition data into the system. The function does the same as selecting Market Manager -> View -> Hourly Curve Adjustments -> File -> Import Matrices. Uses can import data into the system from the screen and from OpenJVS function. The format of import file must be: matrix_name, increment_name, adjustment, hour_encode, minute_encode example: "TestImportMatrix","30 Minutes",0.7,"3-5,10-12","1-2" Security: Security Privilege 150 (Modify Curve Shaping Prices) is required to run importCurveMatrixFile GUI: Market Manager -> View -> Hourly Curve Adjustments -> File -> Import Matrices MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - the name of the import file

**Throws**
- OException

**AvsFunction:** INDEX_ImportCurveMatrixFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:/ImportFiles/Old Imports for Curve Adjustment/import_matrices01.txt"; int retval = Index.importCurveMatrixFile (filename); } }

### `saveHistoricalFxRates`

```java
public static int saveHistoricalFxRates( Table historical_fx_rates) throws OException
```

This function saves the passed in data to the idx_historical_fx_rates database table. This function is meant to be used in conjunction with the function retrieveHistoricalFxRatesByCurrency . @param historical_fx_rates - saves the passed in data to the idx_historical_fx_rates database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- historical_fx_rates -

**Throws**
- OException

**AvsFunction:** save_historical_fx_rates_given_table

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // create table Table historical_fx_rates; historical_fx_rates = Table.tableNew("Hist Fx Rates"); // add columns historical_fx_rates.addCols( "I(fx_rate_date) I(currency_id) I(reference_currency_id) F(fx_rate_bid) F(fx_rate_mid) F(fx_rate_offer) I(data_set_type) I(currency_convention)"); // add row historical_fx_rates.addRowsWithValues( "39761, 0, 0, 3.1, 3.2, 3.3, 1, 0"); // add row historical_fx_rates.addRowsWithValues( "39761, 52, 0, 4.1, 4.2, 4.3, 1, 0"); // save data to database Index.saveHistoricalFxRates(historical_fx_rates); } }

### `retrieveHistoricalFxRatesByCurrency`

```java
public static Table retrieveHistoricalFxRatesByCurrency(int currency_id, int start_date, int end_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- currency_id -
- start_date -
- end_date -

**Throws**
- OException

**AvsFunction:** INDEX_RetrieveHistoricalFxRatesByCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // create table Table historical_fx_rates; historical_fx_rates = Table.tableNew("Hist Fx Rates"); // add columns historical_fx_rates.addCols (argt, "I(fx_rate_date) I(currency_id) I(reference_currency_id) F(fx_rate_bid) F(fx_rate_mid) F(fx_rate_offer) I(data_set_type) I(currency_convention)"); // add row historical_fx_rates.addRowsWithValues(argt, "39761, 0, 0, 3.1, 3.2, 3.3, 1, 0"); // add row historical_fx_rates.addRowsWithValues(argt, "39761, 52, 0, 4.1, 4.2, 4.3, 1, 0"); // save data to database Index.saveHistoricalFxRates(historical_fx_rates); } }

### `colSpotFX`

```java
public static int colSpotFX( Table table, int currency_col, int fx_col) throws OException
```

Loads FX bid rates from shared memory into the given table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table that is to receive the returned FX rates. The table must have at least two (2) columns, one of type COL_TYPE_ENUM.COL_INT to hold the ids for the list of currencies for which FXrates are to be loaded, and one of type COL_TYPE_ENUM.COL_DOUBLE to hold the rates that get returned.
- currency_col - The number of the column that contains the list of currency ids.
- fx_col - The number of the column to receive the returned FX rates.

**Throws**
- OException

**AvsFunction:** TABLE_ColSpotFX

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fx_portfolio; String what, from, where; fx_portfolio = Table.tableNew(); what = "pfolio"; from = "sim_header"; where = "run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and " + "run_time = '" + today_string + "'"; DBaseTable.loadFromDbWithSQL(fx_portfolio, what, from, where); base_currency = Ref.getLocalCurrency(); base_currency_string = Table.formatRefInt(base_currency, SHM_USR_TABLES_ENUM.CURRENCY_TABLE); // ******************* Make sure there are some portfolios ********************** if (fx_portfolio.getNumRows() == 0) { warning_string = "\nNo EOD results found for any portfolios for " + today_string + "\nUsing currently loaded Spot FX rates instead of EOD values"; OConsole.oprint(warning_string); fx_results = Table.tableNew(); fx_results.addCol( "id", COL_TYPE_ENUM.COL_INT); fx_results.addCol( "result", COL_TYPE_ENUM.COL_DOUBLE); fx_results.addNumRows( 1); fx_results.setInt( "id", 1, base_currency); Index.colSpotFX(fx_results, "id", "result"); // or you can use // Index.colSpotFX(fx_results, 1, 2); } else { fx_portfolio.group( "pfolio"); for(i = 1; i <= fx_portfolio.getNumRows(); i++) { pfolio = fx_portfolio.getInt( 1, i); pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\n--->Loading EOD FX Result from Portfolio: "); OConsole.oprint(pfolio_name); sim_today = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); gen_results = SimResult.getGenResults(sim_today); fx_rates = SimResult.findGenResultTable(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT, 0, 0, 0); fx_results = fx_rates.copyTable(); if(fx_results.getNumRows() > 0) break; sim_today.destroy(); } } } }

### `colSpotFXForCurrency`

```java
public static int colSpotFXForCurrency( Table table, int currency_col, int fx_col, java.lang.String ccy) throws OException
```

This function takes a table of "from" currencies and a "currency" and fills a column with the conversion rates for the "from" currency to the "to" currency. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data.
- currency_col - The column number of a column type COL_TYPE_ENUM.COL_INT that contains the "from" currencies.
- fx_col - The column number of a column type COL_TYPE_ENUM.COL_DOUBLE to hold the conversion rates.
- ccy - The name of the "to" currency

**Throws**
- OException

**AvsFunction:** TABLE_ColSpotFXForCurrency

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Load All of the Currencies..Avoid metals String what_str = "id_number"; String from_str = "currency"; String where_str = "id_number >= 0 and base_unit = 0"; Table ccy_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ccy_list, what_str, from_str, where_str); // Convert All of the rates to be DEM rates instead of the system currency rates ccy_list.addCol( "fx_rates", COL_TYPE_ENUM.COL_DOUBLE); Index.colSpotFXForCurrency(ccy_list, 1,2, "DEM"); ccy_list.viewTable(); ccy_list.destroy(); } }

### `colSpotFXForCurrency`

```java
public static int colSpotFXForCurrency( Table table, java.lang.String cur, java.lang.String fx, java.lang.String ccy) throws OException
```

This function takes a table of "from" currencies and a "currency" and fills a column with the conversion rates for the "from" currency to the "to" currency. The FX rate source is the Bid rate from the Spot FX Curve defined in the currency table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data.
- cur - The column name of a column type COL_TYPE_ENUM.COL_INT that contains the "from" currencies.
- fx - The column name of a column type COL_TYPE_ENUM.COL_DOUBLE to hold the conversion rates.
- ccy - The name of the "to" currency.

**Throws**
- OException

**AvsFunction:** TABLE_ColSpotFXForCurrencyN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Load All of the Currencies..Avoid metals String what_str = "id_number"; String from_str = "currency"; String where_str = "id_number >= 0 and base_unit = 0"; Table ccy_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ccy_list, what_str, from_str, where_str); // Convert All of the rates to be DEM rates instead of the system currency rates ccy_list.addCol( "fx_rates", COL_TYPE_ENUM.COL_DOUBLE); ccy_list.setColValDouble( "fx_rates", 1.0); //hard-code Index.colSpotFXForCurrency(ccy_list, "id_number", "fx_rates", "CAD"); ccy_list.viewTable(); ccy_list.destroy(); } }

### `colSpotFX`

```java
public static int colSpotFX( Table table, java.lang.String currency_col, java.lang.String fx_col) throws OException
```

Loads FX bid rates from shared memory into the given table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table that is to receive the returned FX rates. The table must have at least two (2) columns, one of type COL_TYPE_ENUM.COL_INT to hold the ids for the list of currencies for which FXrates are to be loaded, and one of type COL_TYPE_ENUM.COL_DOUBLE to hold the rates that get returned.
- currency_col - The name of the column that contains the list of currency ids.
- fx_col - The name of the column to receive the returned FX rates.

**Throws**
- OException

**AvsFunction:** TABLE_ColSpotFXN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fx_portfolio; String what, from, where; fx_portfolio = Table.tableNew(); what = "pfolio"; from = "sim_header"; where = "run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and " + "run_time = '" + today_string + "'"; DBaseTable.loadFromDbWithSQL(fx_portfolio, what, from, where); base_currency = Ref.getLocalCurrency(); base_currency_string = Table.formatRefInt(base_currency, SHM_USR_TABLES_ENUM.CURRENCY_TABLE); // ******************* Make sure there are some portfolios ********************** if (fx_portfolio.getNumRows() == 0) { warning_string = "\nNo EOD results found for any portfolios for " + today_string + "\nUsing currently loaded Spot FX rates instead of EOD values"; OConsole.oprint(warning_string); fx_results = Table.tableNew(); fx_results.addCol( "id", COL_TYPE_ENUM.COL_INT); fx_results.addCol( "result", COL_TYPE_ENUM.COL_DOUBLE); fx_results.addNumRows( 1); fx_results.setInt( "id", 1, base_currency); Index.colSpotFX(fx_results, "id", "result"); // or you can use // Index.colSpotFX(fx_results, 1, 2); } else { fx_portfolio.group( "pfolio"); for(i = 1; i <= fx_portfolio.getNumRows(); i++) { pfolio = fx_portfolio.getInt( 1, i); pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\n--->Loading EOD FX Result from Portfolio: "); OConsole.oprint(pfolio_name); sim_today = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); gen_results = SimResult.getGenResults(sim_today); fx_rates = SimResult.findGenResultTable(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT, 0, 0, 0); fx_results = fx_rates.copyTable(); if(fx_results.getNumRows() > 0) break; sim_today.destroy(); } } } }

### `getGptIdFor3m`

```java
public static int getGptIdFor3m(int index_id) throws OException
```

This function attempts to find the equivalent of the 3 month point on the index specified. The function considers the 3 month point to be a gridpoint with any of the following names 3m, 3lm, 3m or 3lm. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index to find the 3 month point.

**Throws**
- OException

**AvsFunction:** get_gptid_for_3m

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); int three_m_pt = Index.getGptIdFor3m(index_id); if (three_m_pt == -1) { OConsole.oprint("No 3m point on LIBOR.USD\n"); } else { OConsole.oprint("The 3m point is Gpt Id " + three_m_pt + " on curve LIBOR.USD\n"); } Util.exitSucceed(); } }

### `colConvertFXRates`

```java
public static int colConvertFXRates( Table table, int currency_col, int fx_src_col, int fx_dest_col, int convert_fx) throws OException
```

Takes a list of FX rates relative to one currency (typically the system's base currency) and converts them to rates that are relative to the specified currency. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table containing the list of currencies and the FX rates to be converted.
- currency_col - The number of the column having the list of currency ids.
- fx_src_col - The number of the column having the list of rates to be converted.
- fx_dest_col - The number of the column that is to receive the converted rates.
- convert_fx - The id of the currency that the converted rates are to be relative to. This currency id must appear as one of the currencies in the list to be converted.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertFXRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Table.tableNew(); Table tran_nums = Table.tableNew(); Table tran_info = Table.tableNew(); tran_nums.select( output, "DISTINCT, tran_num", "tran_num GT 0"); DBaseTable.loadFromDbWithWhatWhere(tran_info, "ab_tran", tran_nums, "tran_num, price, currency, toolset", "tran_num > 0"); tran_info.addCol( "price_conversion", COL_TYPE_ENUM.COL_DOUBLE); tran_info.setColValDouble( "price_conversion", 1); Index.colConvertFXRates(tran_info, 3, 2, 5, Ref.getValue( SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); tran_nums.destroy(); tran_info.destroy(); } }

### `colConvertFXRates`

```java
public static int colConvertFXRates( Table table, java.lang.String currency_col, java.lang.String fx_src_col, java.lang.String fx_dest_col, int convert_fx) throws OException
```

Takes a list of FX rates relative to one currency (typically the system's base currency) and converts them to rates that are relative to the specified currency. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A pointer to the table containing the list of currencies and the FX rates to be converted.
- currency_col - The number of the column having the list of currency ids.
- fx_src_col - The number of the column having the list of rates to be converted.
- fx_dest_col - The number of the column that is to receive the converted rates.
- convert_fx - The id of the currency that the converted rates are to be relative to. This currency id must appear as one of the currencies in the list to be converted.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertFXRatesN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Table.tableNew(); Table tran_nums = Table.tableNew(); Table tran_info = Table.tableNew(); tran_nums.select( output, "DISTINCT, tran_num", "tran_num GT 0"); DBaseTable.loadFromDbWithWhatWhere(tran_info, "ab_tran", tran_nums, "tran_num, price, currency, toolset", "tran_num > 0"); tran_info.addCol( "price_conversion", COL_TYPE_ENUM.COL_DOUBLE); tran_info.setColValDouble( "price_conversion", 1); Index.colConvertFXRates(tran_info, 3, 2, 5, Ref.getValue( SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); tran_nums.destroy(); tran_info.destroy(); } }

### `colConvertGptNameToContract`

```java
public static int colConvertGptNameToContract( Table table, int index, java.lang.String gpt_name_col, java.lang.String contract_col, java.lang.String jd_col) throws OException
```

For the given index_id, takes a list of grid point names given in gridpoint_tbl and for each returns the label of the nearby contract and the Julian date representation of the first day of the contract month. For example, if the grid point name given is " 2corn" and the nearby contact for that grid point in the given index is the Dec-99 corn futures contract, the function will return a contract label of"Dec-99" and the Julian date representation of December 1st, 1999.Even if the Dec-99 contract expires in November, the date returned will be the first of the month of December, the contract month. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given grid point names (COL_TYPE_ENUM.COL_STRING), one for the returned contract labels (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian dates representing the first day of the contract month (COL_TYPE_ENUM.COL_INT).
- index - The id of the market index for which contract labels are to be returned.
- gpt_name_col - The name of the column containing grid point names.
- contract_col - The name of the column to receive the returned contract labels.
- jd_col - The name of the column to receive the returned first-of-month.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertGptNameToContractN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertGptNameToContract(N). This function converts a column of grid point names to contract month labels. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); index_table.addCol( "jd_col", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // ******************************************************************* // 1020001 is the index_id for LIBOR.USD . // The contract month labels in put into column 3 (ie 'column_col') // Not sure what column 4 (ie 'jd_col') means at this stage. // ********************************************************************** Index.colConvertGptNameToContract(index_table, 1020001, 2, 3, 4); //The line below shows how to use Index.colConvertGptNameToContract() //Index.colConvertGptNameToContract(index_table, 1020001, "gpt_name", "contract_col", "jd_col"); index_table.viewTable(); index_table.destroy(); } }

### `colConvertGptNameToContract`

```java
public static int colConvertGptNameToContract( Table table, int index, int gpt_name_col, int contract_col, int jd_col) throws OException
```

For the given index_id, takes a list of grid point names given in gridpoint_tbl and for each returns the label of the nearby contract and the Julian date representation of the first day of the contract month. For example, if the grid point name given is " 2corn" and the nearby contact for that grid point in the given index is the Dec-99 corn futures contract, the function will return a contract label of"Dec-99" and the Julian date representation of December 1st, 1999.Even if the Dec-99 contract expires in November, the date returned will be the first of the month of December, the contract month. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least three(3) columns, one for the given grid point names (COL_TYPE_ENUM.COL_STRING), one for the returned contract labels (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian dates representing the first day of the contract month (COL_TYPE_ENUM.COL_INT).
- index - The id of the market index for which contract labels are to be returned.
- gpt_name_col - The number of the column containing grid point names.
- contract_col - The number of the column to receive the returned contract labels.
- jd_col - The number of the column to receive the returned first-of-month Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertGptNameToContract

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertGptNameToContract(N). This function converts a column of grid point names to contract month labels. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); index_table.addCol( "jd_col", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // ******************************************************************* // 1020001 is the index_id for LIBOR.USD . // The contract month labels in put into column 3 (ie 'column_col') // Not sure what column 4 (ie 'jd_col') means at this stage. // ***************************************************************** Index.colConvertGptNameToContract(index_table, 1020001, 2, 3, 4); //The line below shows how to use Index.colConvertGptNameToContract() //Index.colConvertGptNameToContract(index_table, 1020001, "gpt_name", "contract_col", "jd_col"); index_table.viewTable(); index_table.destroy(); } }

### `colConvertDateToContract`

```java
public static int colConvertDateToContract( Table table, java.lang.String index_col, java.lang.String date_col, java.lang.String contract_col, java.lang.String jd_col) throws OException
```

Takes a list of indexes and Julian dates given in table and returns the label of the nearby contract and the Julian date representation of the first day of the contract month for each index/date pair. For example, if the Julian date given represents October 5th, 1999 and the nearby contact for the given index on that date is the Dec-99 contract, the function will return a contract label of "Dec-99" and the Julian date representation of December 1st, 1999. Even if the Dec-99 contract expires in November, the date returned will be the first of the month of December, the contract month. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the data.
- index_col - The name of the column containing the index_id.
- date_col - The name of the column containing the dates to convert.
- contract_col - The name of the column to hold the contract label.
- jd_col - The name of the column to hold the Julian date of the contract.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertDateToContractN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table contract_dates; contract_dates = Table.tableNew(); contract_dates.addCols( "I(index_id), I(date), S(contract_label), I(contract_date)"); contract_dates.addNumRows( 30); contract_dates.setColIncrementInt( "date", OCalendar.today(), 1); contract_dates.setColValInt( "index_id", Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.colConvertDateToContract(contract_dates, "index_id", "date", "contract_label", "contract_date"); contract_dates.printTable(); contract_dates.destroy(); Util.exitSucceed(); } }

### `colConvertDateToContract`

```java
public static int colConvertDateToContract( Table table, int index_col, int date_col, int contract_col, int jd_col) throws OException
```

Takes a list of indexes and Julian dates given in contract_tbl and returns the label of the nearby contract and the Julian date representation of the first day of the contract month for each index/date pair. For example, if the Julian date given represents October 5th, 1999 and the nearby contact for the given index on that date is the Dec-99 contract, the function will return a contract label of "Dec-99" and the Julian date representation of December 1st, 1999. Even if the Dec-99 contract expires in November, the date returned will be the first of the month of December, the contract month. Used primarily for commodities. Results may be meaningless if the grid points of the index do not reference futures contracts. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table with at least four(4) columns; one for the given index ids (COL_TYPE_ENUM.COL_INT), one for the given Julian dates (COL_TYPE_ENUM.COL_INT), one for the returned contract labels (COL_TYPE_ENUM.COL_STRING), and one for the returned Julian dates representing the first day of the contract month (COL_TYPE_ENUM.COL_INT).
- index_col - The number of the column containing market index ids.
- date_col - The number of the column containing Julian dates.
- contract_col - The number of the column to receive the returned contract labels.
- jd_col - The number of the column to receive the returned first-of-month Julian dates.

**Throws**
- OException

**AvsFunction:** TABLE_ColConvertDateToContract

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertDateToContract(N). This function takes columns of indices and of julian dates, and returns columns of contract labels and the first date of the contract month. (not sure about the first date of contract month) //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 contract_col //7 som_col int index_id; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table = Table.tableNew(); what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ******************************************************************* // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ******************************************************************* OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); contract_table.addCol( "som_col", COL_TYPE_ENUM.COL_INT); contract_table.setColValInt( 5, index_id); Index.colConvertDateToContract(contract_table, 5, 3, 6, 7); //The line below shows how to use Index.colConvertDateToContract() //Index.colConvertDateToContract(contract_table, "proj_index", "exp_date", "contract_col", "som_col"); contract_table.viewTable(); contract_table.destroy(); } }

### `getHighestLevelParent`

```java
public static void getHighestLevelParent( Table table, int index_col, int parent_col) throws OException
```

Takes a list of index ids given in index_parent_tbl and returns the id of the highest level parent index of each. Results may be unexpected if there are multiple parent indexes at the same level. See tableLoadParentIndexes for details on getting the index ids of immediate parents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table containing the list of market indexes for which the id of the highest level parent index of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned parent index ids(COL_TYPE_ENUM.COL_INT).
- index_col - The number of the column containing the list of market index ids.
- parent_col - The number of the column to receive the returned parent index ids.

**Throws**
- OException

**AvsFunction:** TABLE_GetHighestLevelParent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(parent_idx)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC")); Index.getHighestLevelParent(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `getHighestLevelParent`

```java
public static void getHighestLevelParent( Table table, java.lang.String index_col, java.lang.String parent_col) throws OException
```

Takes a list of index ids given in index_parent_tbl and returns the id of the highest level parent index of each. Results may be unexpected if there are multiple parent indexes at the same level. See tableLoadParentIndexes for details on getting the index ids of immediate parents. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table containing the list of market indexes for which the id of the highest level parent index of each will be returned. The table must have at least two (2) columns, one to hold the list of market index ids (COL_TYPE_ENUM.COL_INT), and one to hold the returned parent index ids (COL_TYPE_ENUM.COL_INT).
- index_col - The name of the column containing the list of market index ids.
- parent_col - The name of the column to receive the returned parent index ids.

**Throws**
- OException

**AvsFunction:** TABLE_GetHighestLevelParentN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(parent_idx)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC")); Index.getHighestLevelParent(idx_list,"index_id","parent_id"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }

### `getDaysDelayedForIndex`

```java
public static int getDaysDelayedForIndex(int index_id) throws OException
```

Gets the number of days delayed associated with the specified index. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index from which to get the number of days delayed.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetDaysDelayedForIndex

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************ // This example returns the "Days Delayed" for an // index with an ID number of 102004 (these numbers can // be displayed using the Index.listAllIndexes function). // ************************************************ int ddelay = Index.getDaysDelayedForIndex(102004); OConsole.oprint (ddelay); } }

### `getDaysDelayedForIndexAndRefSource`

```java
public static int getDaysDelayedForIndexAndRefSource(int index_id, int refSrc) throws OException
```

This function retrieves the days delayed integer value for the specified index_id and refSrc. Each index can now have multiple reference sources and each reference source can have it's own days delayed value. There is still a index default ref source/ays delayed value which will be returned if the refSrc parameter is set to -1 This function is useful to any user who wishes to retrieve the days delayed for a specific index and specific reference source combination. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - int , the integer id of the index that for which the user wants to retrieve the days delayed.
- refSrc - int , the integer id of the reference source for which the user wants to retrieve the days delayed.

**Throws**
- OException

**AvsFunction:** SCRIPT_DATE_GetDaysDelayedForIndexAndRefSource

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table idx_def is a useful reference int index_id, refSrc, ddelay; String index, refSource; index_id = 1020386; refSrc = 1; index = Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_id); refSource = Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, refSrc); ddelay = Index.getDaysDelayedForIndexAndRefSource(index_id, refSrc); if (ddelay != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nIndex: " + index); OConsole.oprint("\nReference Source: " + refSource); OConsole.oprint("\nDays Delayed: " + ddelay + "\n"); } else { OConsole.oprint("\nError Retrieving Days Delayed\n"); } } }

### `isCommodityIndex`

```java
public static int isCommodityIndex(int index_id) throws OException
```

This function determines if an index is in the market of commodities. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the market index that will be evaluated.

**Throws**
- OException

**AvsFunction:** is_commodity_index

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); if (Index.isCommodityIndex(index_id) == 1) { OConsole.oprint("LIBOR.USD is a commodity index.\n"); } else { OConsole.oprint("LIBOR.USD is not a commodity index.\n"); } Util.exitSucceed(); } }

### `createIndexGroupCategoryTable`

```java
public static void createIndexGroupCategoryTable( Table pTblIndexGroupCategories) throws OException
```

This function adds necessary columns to the passed in Index Group Categories table needed for saving, updating and retrieving a given Index Group Category. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: no

**Parameters**
- pTblIndexGroupCategories - A newly allocated empty table to store the Index Group categories information.

**Throws**
- OException - An OException is thrown, if an invalid table is passed.

**AvsFunction:** script_create_index_group_categroy_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `addIndexGroupCategory`

```java
public static int addIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name) throws OException
```

This function adds new Index Group category inside the passed in Index Group Category Table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the new Index Group Category

**Returns:** Returns the row number of the newly added index group category

**Throws**
- OException - An OException is thrown, if an invalid Index Group Category table is passed.

**AvsFunction:** script_add_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `addIndexGroupCategory`

```java
public static int addIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description) throws OException
```

This function adds new Index Group category inside the passed in Index Group Category Table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the new Index Group Category
- category_description - Description of the new Index Group Category

**Returns:** Returns the row number of the newly added index group category

**Throws**
- OException - An OException is thrown, if an invalid Index Group Category table is passed.

**AvsFunction:** script_add_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `addIndexGroupCategory`

```java
public static int addIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description, IDX_GROUP_ENUM idxGroup) throws OException
```

This function adds new Index Group category inside the passed in Index Group Category Table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the new Index Group Category
- category_description - Description of the new Index Group Category
- idxGroup - Index Group associated with this new Index Group Category

**Returns:** Returns the row number of the newly added index group category

**Throws**
- OException - An OException is thrown, if an invalid Index Group Category table is passed.

**AvsFunction:** script_add_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `addIndexGroupCategory`

```java
public static int addIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description, IDX_GROUP_ENUM idxGroup, int activeFlag) throws OException
```

This function adds new Index Group category inside the passed in Index Group Category Table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the new Index Group Category
- category_description - Description of the new Index Group Category
- idxGroup - Index Group associated with this new Index Group Category
- activeFlag - Active Flag for this new Index Group Category

**Returns:** Returns the row number of the newly added index group category

**Throws**
- OException - An OException is thrown, if an invalid Index Group Category table is passed.

**AvsFunction:** script_add_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `findIndexGroupCategory`

```java
public static int findIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name) throws OException
```

This function searches a given Index Group category name inside the passed the Index Group categories table. If found, its returns the row number associated to it. If not found, it throws an exception PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the index group category to be searched

**Returns:** If success, this function return the row number ( > 0 ) for the Index group category. If failure, this function return ( < 0 )

**Throws**
- OException - An OException is thrown, if an invalid index group category table is passed in.

**AvsFunction:** script_find_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `updateIndexGroupCategory`

```java
public static void updateIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description) throws OException
```

This function updates an existing Index group category entry in the passed in Index Group Categories Table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group Categories
- category_name - Name of the Index Group Category
- category_description - Description for Index Group Category

**Throws**
- OException - If an invalid table is passed or if the index group category name is not found, this function throws an OException.

**AvsFunction:** script_update_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `updateIndexGroupCategory`

```java
public static void updateIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description, IDX_GROUP_ENUM idxGroup) throws OException
```

This function updates an existing Index group category entry in the passed in Index Group Categories Table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: no MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group Categories
- category_name - Name of the Index Group Category
- category_description - Description for Index Group Category
- idxGroup - Index Group for current Index Group Category

**Throws**
- OException - If an invalid table is passed or if the index group category name is not found, this function throws an OException.

**AvsFunction:** script_update_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `updateIndexGroupCategory`

```java
public static void updateIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name, java.lang.String category_description, IDX_GROUP_ENUM idxGroup, int activeFlag) throws OException
```

This function updates an existing Index group category entry in the passed in Index Group Categories Table. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group Categories
- category_name - Name of the Index Group Category
- category_description - Description for Index Group Category
- idxGroup - Index Group for current Index Group Category
- activeFlag - Active Flag for current Index Group Category

**Throws**
- OException - If an invalid table is passed or if the index group category name is not found, this function throws an OException.

**AvsFunction:** script_update_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `saveIndexGroupCategory`

```java
public static void saveIndexGroupCategory( Table pTblIndexGroupCategories) throws OException
```

This method saves and updates existing index group categories information in database. Any hidden row in the passed Index group category table is treated as a record to be deleted from the database. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The Index Group Categories table obtained by calling 'createIndexGroupCategoryTable' function

**Throws**
- OException - If user tries to save a duplicate entry for Index Group category, an OException will be thrown. If an invalid Index Group category table is passed, an OException wil be thrown.

**AvsFunction:** script_save_index_group_category

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `retrieveIndexGroupCategory`

```java
public static void retrieveIndexGroupCategory( Table pTblIndexGroupCategories) throws OException
```

This method retrieves the existing index group categories from database into the passed in table. PREREQUISITES: no ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - A newly allocated table to store the Index Group categories

**Throws**
- OException - If there is a Database error or parameter table is invalid than an OException wil be thrown.

**AvsFunction:** script_retrieve_index_group_category

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `removeIndexGroupCategory`

```java
public static void removeIndexGroupCategory( Table pTblIndexGroupCategories, java.lang.String category_name) throws OException
```

This function removes the specified Index Group category from within the passed in Index Group Category Table. To delete the specified Index Group category from the Data Base, the saveIndexGroupCategory method should be called after this method. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexGroupCategories - The table containing different Index Group categories
- category_name - Name of the index group category to be searched

**Throws**
- OException - An OException is thrown, if an invalid index group category table is passed in.

**AvsFunction:** script_remove_index_group_categroy

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); // Remove the Index Group Category table entry. idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If found, remove the record from the table and DB if(idxGrpCatRow > 0) { // Remove the record from the Index Group Category table Index.removeIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); // Remove the record from the DB by saving this Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }

### `createIndexSubGroupTable`

```java
public static void createIndexSubGroupTable( Table pTblIndexSubGroup) throws OException
```

This function adds specific columns to the passed table which are needed for saving, updating and retrieving Index subgroups. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - A newly allocated empty table to store Index Subgroup details

**Throws**
- OException - An OException is thrown, if an invalid table is passed.

**AvsFunction:** script_create_index_subgroup_table

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `retrieveIndexSubgroup`

```java
public static void retrieveIndexSubgroup( Table pTblIndexSubGroup) throws OException
```

This method retrieves the existing index sub group information from database into the passed in table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - A newly allocated table to store the Index Subgroup information

**Throws**
- OException - If there is a Database error or parameter table is invalid than an OException wil be thrown.

**AvsFunction:** script_retrieve_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `saveIndexSubGroup`

```java
public static void saveIndexSubGroup( Table pTblIndexSubGroup) throws OException
```

This method saves and updates existing index subgroup table in database. Any hidden row in the passed Index subgroup table is treated as a record to be deleted from the database. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - The Index Subgroup table obtained by calling 'createIndexSubGroupTable' function

**Throws**
- OException - If user tries to save a duplicate entry of Index Subgroup and Index Group Category combination, then an OException will be thrown. Iif an invalid Index Subgroup table is passed, an OException wil be thrown.

**AvsFunction:** script_save_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory) throws OException
```

No description documented.

**Throws**
- OException

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup
- info4 - Info4 of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup
- info4 - Info4 of the new Index Sugroup
- activeFlag - Active flag of the new Index Sugroup

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup
- info4 - Info4 of the new Index Sugroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate if this Index Subgroup is a measure group or not

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup, int measureGroupId) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup
- info4 - Info4 of the new Index Sugroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate if this Index Subgroup is a measure group or not
- measureGroupId - Measure Group id to which this index subgroup belong

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `addIndexSubGroup`

```java
public static int addIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup, int measureGroupId, int astmCommodityGroupId) throws OException
```

This function adds an entry into Index Subgroup table with the information passed into its parameters PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index Sub groups
- subgroup_name - Name of the new Index Subgroup to be added
- subgroup_description - Description of the new Index Sugroup
- idxGroupCategory - Index Group Category id to which this new Index subgrou belongs
- idxGroup - Index group id to which this new Index sugroup belongs
- code - Code of the new Index Sugroup
- info1 - Info1 of the new Index Sugroup
- info2 - Info2 of the new Index Sugroup
- info3 - Info3 of the new Index Sugroup
- info4 - Info4 of the new Index Sugroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate if this Index Subgroup is a measure group or not
- measureGroupId - Measure Group id to which this index subgroup belong
- astmCommodityGroupId - ASTM Commodity Group id to which this index subgroup belong

**Returns:** On Success, this function returns the row number of the recently added Index Subgroup

**Throws**
- OException - An OException will be thrown if an invalid table is passed.

**AvsFunction:** script_add_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup
- info4 - Info4 for the current Index subgroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup
- info4 - Info4 for the current Index subgroup
- activeFlag - Active flag of the new Index Sugroup

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup
- info4 - Info4 for the current Index subgroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate whether current index subgroup is a measure group

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup, int measureGroupId) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup
- info4 - Info4 for the current Index subgroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate whether current index subgroup is a measure group
- measureGroupId - Measure group id to which this index subroup belongs

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `updateIndexSubGroup`

```java
public static void updateIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name, java.lang.String subgroup_description, int idxGroupCategory, IDX_GROUP_ENUM idxGroup, java.lang.String code, java.lang.String info1, java.lang.String info2, java.lang.String info3, java.lang.String info4, int activeFlag, int subGroupIsMeasureGroup, int measureGroupId, int astmCommodityGroupId) throws OException
```

This function updates an existing Index Subgroup entry in the passed in Index Subgroup table. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index Subgroups
- subgroup_name - Name of the index subgroup to be updated
- subgroup_description - Updated description of the index subgroup
- idxGroupCategory - Index Group category for the current Index subgroup
- idxGroup - Index Group for the current Index subgroup
- code - Code for the current Index subgroup
- info1 - Info1 for the current Index subgroup
- info2 - Info2 for the current Index subgroup
- info3 - Info3 for the current Index subgroup
- info4 - Info4 for the current Index subgroup
- activeFlag - Active flag of the new Index Sugroup
- subGroupIsMeasureGroup - Flag to indicate whether current index subgroup is a measure group
- measureGroupId - Measure group id to which this index subroup belongs
- astmCommodityGroupId - ASTM Commodity group id to which this index subroup belongs

**Throws**
- OException - An OException is thrown, if an invalid Index Subgroup table is passed or a given index subgroup is not found inside the Index Subgroup table

**AvsFunction:** script_update_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `findIndexSubGroup`

```java
public static int findIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name) throws OException
```

This function finds a given index subgroup inside the Index Subgroup Table PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index subgroups
- subgroup_name - Name of the Index subgroup to be searched.

**Returns:** Returns the row number inside the Index subgroup table for the passed in index subgroup name. If not found, this function returns <0 value

**Throws**
- OException - An OException is thrown, if an invalid Index SubGroup table is passed

**AvsFunction:** script_find_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `removeIndexSubGroup`

```java
public static void removeIndexSubGroup( Table pTblIndexSubGroup, java.lang.String subgroup_name) throws OException
```

This function removes the specified Index subgroup from within the passed in Index Subgroup Table. To delete the specified Index subgroup from the Data Base, the saveIndexSubGroup method should be called after this method. PREREQUISITES: No ASSOCIATED_GUI_PROCESS: No MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: No

**Parameters**
- pTblIndexSubGroup - Table containing different Index subgroups
- subgroup_name - Name of the Index subgroup to be searched.

**Throws**
- OException - An OException is thrown, if an invalid Index SubGroup table is passed

**AvsFunction:** script_remove_index_subgroup

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); // Remove the Index Subgroup entry. idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If found, remove the record from the table and DB if(idxSubGroupRow > 0) { // Remove the record from the Index Subgroup table Index.removeIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // Remove the record from the DB by saving this Index Subgroup table Index.saveIndexSubGroup(pTblIdxSubGroup); } } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }

### `setInfoValue`

```java
public static int setInfoValue(int index_id, java.lang.String type_name, java.lang.String value) throws OException
```

This method sets the value for an Index info field for the specified index.This method operates on indexes in the cache engine. If the index is not loaded into the cache, it will do that for the user. The index info fields are part of the definition and are saved by saving the definition. The following info types have basic validity checks. Time Date Time Date User Pick List Personnel List The other types just accept user input ASSOCIATED_GUI_PROCESS: This is the same as inputting an Index Info field from the Index definition window. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- index_id - The unique id of the curve.
- type_name - The name of the Index Info field to set.
- value - The new value for the index Info field.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - An OException is throw if any of the inputs are invalid.

**AvsFunction:** INDEX_SetInfoValue

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set an Index Info field for each type Index.setInfoValue(indexId, "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue(indexId, "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Double", "100.02"); Index.setInfoValue(indexId, "Idx Info Integer", "1234"); Index.setInfoValue(indexId, "Idx Info Personel List", "administrator"); Index.setInfoValue(indexId, "Idx Info PickList", "No"); Index.setInfoValue(indexId, "Idx Info String", "Hello World!"); Index.setInfoValue(indexId, "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Unsigned Int", "1234567"); Index.saveDefinition(indexId); return; } }

### `setInfoValue`

```java
public static int setInfoValue(java.lang.String index_name, java.lang.String type_name, java.lang.String value) throws OException
```

This method sets the value for an Index info field for the specified index.This method operates on indexes in the cache engine. If the index is not loaded into the cache, it will do that for the user. The index info fields are part of the definition and are saved by saving the definition. The following info types have basic validity checks. Time Date Time Date User Pick List Personnel List The other types just accept user input ASSOCIATED_GUI_PROCESS: This is the same as inputting an Index Info field from the Index definition window. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- index_name - The name of the curve.
- type_name - The name of the Index Info field to set.
- value - The new value for the index Info field.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on failure

**Throws**
- OException - An OException is throw if any of the inputs are invalid.

**AvsFunction:** INDEX_SetInfoValueN

**Example:** package com.customer; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Set an Index Info field for each type Index.setInfoValue("LIBOR.USD", "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue("LIBOR.USD", "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Double", "100.02"); Index.setInfoValue("LIBOR.USD", "Idx Info Integer", "1234"); Index.setInfoValue("LIBOR.USD", "Idx Info Personel List", "administrator"); Index.setInfoValue("LIBOR.USD", "Idx Info PickList", "No"); Index.setInfoValue("LIBOR.USD", "Idx Info String", "Hello World!"); Index.setInfoValue("LIBOR.USD", "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Unsigned Int", "1234567"); Index.saveDefinition("LIBOR.USD"); return; } }

### `saveDefinition`

```java
public static int saveDefinition(java.lang.String index_name) throws OException
```

This method saves the index definition to the database. This method operates on indexes in the cache engine. If the index is not loaded into the cache, it will do that for the user. ASSOCIATED_GUI_PROCESS: This is the same as saving an index from the Index Defintion window. MINIMUM_SYSTEM_VERSION: V15 SECURITY: You must have all of the same security priviliges as those required to save an Index via the GUI.

**Parameters**
- index_name - The name of the index to save.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** INDEX_SaveDefinitionN

**Example:** package com.customer; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Set an Index Info field for each type Index.setInfoValue("LIBOR.USD", "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue("LIBOR.USD", "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Double", "100.02"); Index.setInfoValue("LIBOR.USD", "Idx Info Integer", "1234"); Index.setInfoValue("LIBOR.USD", "Idx Info Personel List", "administrator"); Index.setInfoValue("LIBOR.USD", "Idx Info PickList", "No"); Index.setInfoValue("LIBOR.USD", "Idx Info String", "Hello World!"); Index.setInfoValue("LIBOR.USD", "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Unsigned Int", "1234567"); Index.saveDefinition("LIBOR.USD"); return; } }

### `saveDefinition`

```java
public static int saveDefinition(int index_id) throws OException
```

This method saves the index definition to the database. This method operates on indexes in the cache engine. If the index is not loaded into the cache, it will do that for the user. ASSOCIATED_GUI_PROCESS: This is the same as saving an index from the Index Defintion window. MINIMUM_SYSTEM_VERSION: V15 SECURITY: You must have all of the same security priviliges as those required to save an Index via the GUI.

**Parameters**
- index_id - The unique id of the index to save.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** INDEX_SaveDefinition

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set an Index Info field for each type Index.setInfoValue(indexId, "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue(indexId, "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Double", "100.02"); Index.setInfoValue(indexId, "Idx Info Integer", "1234"); Index.setInfoValue(indexId, "Idx Info Personel List", "administrator"); Index.setInfoValue(indexId, "Idx Info PickList", "No"); Index.setInfoValue(indexId, "Idx Info String", "Hello World!"); Index.setInfoValue(indexId, "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Unsigned Int", "1234567"); Index.saveDefinition(indexId); return; } }

### `suspendIndex`

```java
public static int suspendIndex(int index_id) throws OException
```

This method suspends the index so it cannot be used within configuration screens or referenced by new transactions. Existing configurations and transactions that reference this index will continue to function as expected. ASSOCIATED_GUI_PROCESS: This is the same as suspending an index from the Market Manager. MINIMUM_SYSTEM_VERSION: V19 SECURITY: You must have security privilege INDEX_STATUS_SAVE_INDEX_AS_SUSPENDED.

**Parameters**
- index_id - The unique id of the index to suspend.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** mark_index_id_as_suspended_by_id

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set the index as suspended Index.suspendIndex(indexId); } }

### `suspendIndex`

```java
public static int suspendIndex(java.lang.String index_name) throws OException
```

This method suspends the index so it cannot be used within configuration screens or referenced by new transactions. Existing configurations and transactions that reference this index will continue to function as expected. ASSOCIATED_GUI_PROCESS: This is the same as suspending an index from the Market Manager. MINIMUM_SYSTEM_VERSION: V19 SECURITY: You must have security privilege INDEX_STATUS_SAVE_INDEX_AS_SUSPENDED.

**Parameters**
- index_name - The unique name of the index to suspend.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** mark_index_id_as_suspended_by_name

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName = "LIBOR.USD"; // Set the index as suspended Index.suspendIndex(indexName); } }

### `unsuspendIndex`

```java
public static int unsuspendIndex(int index_id) throws OException
```

This method unsuspends the index so it can be used within configuration screens and referenced by new transactions. ASSOCIATED_GUI_PROCESS: This is the same as unsuspending an index from the Market Manager. MINIMUM_SYSTEM_VERSION: V19 SECURITY: You must have security privilege INDEX_STATUS_SAVE_INDEX_AS_SUSPENDED.

**Parameters**
- index_id - The unique id of the index to unsuspend.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** mark_index_id_as_unsuspended_by_id

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set the index as unsuspended Index.unsuspendIndex(indexId); } }

### `unsuspendIndex`

```java
public static int unsuspendIndex(java.lang.String index_name) throws OException
```

This method unsuspends the index so it can be used within configuration screens and referenced by new transactions. ASSOCIATED_GUI_PROCESS: This is the same as unsuspending an index from the Market Manager. MINIMUM_SYSTEM_VERSION: V19 SECURITY: You must have security privilege INDEX_STATUS_SAVE_INDEX_AS_SUSPENDED.

**Parameters**
- index_name - The unique name of the index to unsuspend.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE on error.

**Throws**
- OException - This method throws an OException on any error or if invalid parameters are passed into the method.

**AvsFunction:** mark_index_id_as_unsuspended_by_name

**Example:** package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName = "LIBOR.USD"; // Set the index as unsuspended Index.unsuspendIndex(indexName); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int idx_component; int index_loop; String index_name; Table proj_index; proj_index = Table.tableNew(); DBaseTable.loadFromDbWithSQL(proj_index, "distinct index_id, index_name", "idx_def", "db_status = 1 and index_status = 2"); proj_index.addCol( "idx_component", COL_TYPE_ENUM.COL_INT); for(index_loop = 1; index_loop <= proj_index.getNumRows(); index_loop++) { index_id = proj_index.getInt( "index_id", index_loop); index_name = proj_index.getString( "index_name", index_loop); // Alternatively, you can use index_name instead of index_id idx_component = Index.getComponent(index_id); // idx_component = Index.getComponent(index_name); proj_index.setInt( "idx_component", index_loop, idx_component); } proj_index.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int idx_component; int index_loop; String index_name; Table proj_index; proj_index = Table.tableNew(); proj_index.loadFromDbWithSQL("distinct index_id, index_name", "idx_def", "db_status = 1 and index_status = 2"); proj_index.addCol("idx_component", COL_TYPE_ENUM.COL_INT); for(index_loop = 1; index_loop <= proj_index.getNumRows(); index_loop++) { index_id = proj_index.getIntN("index_id", index_loop); index_name = proj_index.getStringN("index_name", index_loop); // Alternatively, you can use index_name instead of index_id idx_component = Index.getComponent(index_id); // idx_component = INDEX_GetComponent(index_name); proj_index.getIntN("idx_component", index_loop, idx_component); } proj_index.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); double contract_size = Index.getContractSize(index_id); OConsole.oprint("Standard Contract Size is " + contract_size + "\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table proj_idx; String deal_loop, idx_group; proj_idx = Table.tableNew(); for(deal_loop = 1; deal_loop <= output.getNumRows(); deal_loop++) { proj_idx = output.getInt( "proj_idx", deal_loop); idx_group = Index.getGroup(proj_idx); output.setInt( "commodity", deal_loop, idx_group); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table proj_idx, idx_subgroup; proj_inx = Table.tableNew(); for(i = 1; i <= proj_idx.getNumRows(); i++) { proj_idx = Table.getString( "proj_idx", i); idx_subgroup = Index.getSubgroupByName(proj_idx); Table.setInt( "subgroup", i, idx_subgroup); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(); } // cleanup indexes.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id); } // cleanup indexes.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0); } // cleanup indexes.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0); } // cleanup indexes.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int val; int index_id; String index_name; Table indexes; // create table of indexes to be imported indexes = Table.tableNew(); indexes.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); indexes.addNumRows( 2); indexes.setString( 1, 1, "LIBOR.USD"); indexes.setString( 1, 2, "LIBOR.DEM"); // look for the file for each index for(i = 1; i <= indexes.getNumRows(); i++) { index_name = indexes.getString( "index_name", i); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); val = Index.importIndex(index_id, //close? 0, //config? 0, //remove_file? 1); } // cleanup indexes.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshList(t); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshList Failed." ) ); } t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshList( t, 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshList Failed." ) ); } t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); String date_seq_label = Index.getDateSeqLabel(index_id); OConsole.oprint("The Date Sequence Label is " + date_seq_label + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Re-Calculate LIBOR.USD int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); int retval = Index.calc(index_id); if (retval == 0) { OConsole.oprint("failed to calc LIBOR.USD\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts(gpts, index_id); gpts.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts( gpts, index_id , scr); gpts.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int res; int index_id; Table scr; Table gpts; // Get only the first gpt from the index scr = Table.tableNew(); scr.addCol("id",COL_TYPE_ENUM.COL_INT); scr.addRow(); scr.setInt( "id", 1, 1); gpts = Table.tableNew(); gpts.addCol("name",COL_TYPE_ENUM.COL_STRING); gpts.addCol("input",COL_TYPE_ENUM.COL_DOUBLE); // the names are hardcoded in index_id = 1020019; res = Index.tableLoadIndexGpts( gpts, index_id , scr, BMO_ENUMERATION.BMO_MID); gpts.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts, index_name); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_loop; int return_status; String index_name; Table gpts; Table index_list; for ( index_loop =1; index_loop <= index_list.getNumRows(); index_loop ++) { gpts = Table.tableNew(); gpts.addCol( "name", COL_TYPE_ENUM.COL_STRING); gpts.addCol( "input", COL_TYPE_ENUM.COL_DOUBLE); index_name = index_list.getString( "index_name", index_loop); return_status = Index.tableLoadIndexGptsByIndexName(gpts, index_name , BMO_ENUMERATION.BMO_MID); if (return_status == 0) { OConsole.oprint ("Prices not found for " + index_name + "\n" ); continue ; } index_list.setTable( "result", index_loop, gpts); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "MARKET_PX.GBP"); Table tbl = Index.loadAllGpts(index_id); tbl.viewTable(); tbl.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table loaded_Gpts; int active_only, table_size; active_only = 0; table_size = 1; loaded_Gpts = Index.loadAllGptsForVB(1020004, active_only, table_size); loaded_Gpts.viewTable(); loaded_Gpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (index_id, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_id, closing_dateset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dateset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (idnex_name, table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date, closing_dateset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; BMO_ENUMERATION bmo; int save_universal; int save_close; int close_date; int closing_dataset_id; // Load current grid points and reset values on first grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setDouble( "input.bid", 1, 0.012); tGpts.setDouble( "input.mid", 1, 0.0); tGpts.setDouble( "input.offer", 1, 0.030); tGpts.setDouble( "bo_spd", 1, -0.01); tGpts.setTableName( "Grid Point Udate - input data"); tGpts.viewTable(); // Update the BID and OFFER Prices on first grid point iIndex = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, sIndexName); OConsole.oprint ("\nINDEX_UpdateGpts returns a value of " + Str.intToStr (Index.updateGpts (table, BMO_ENUMERATION.BMO_BID, save_universal, save_close, close_date, closing_dataset_id))); tGpts.destroy(); // View updated grid point tGpts = Index.loadAllGpts (sIndexName); tGpts.setTableName( "Grid Point Udate - updated data"); tGpts.viewTable(); tGpts.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9"); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t2; Table t; Table tblUniversalDataTable; int retval; tblUniversalDataTable = Table.tableNew(); tblUniversalDataTable.addCol( "number", COL_TYPE_ENUM.COL_INT); tblUniversalDataTable.addRow(); tblUniversalDataTable.setInt( "number", 1, 1020001); // Load Personal Data Set 'personal88' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal88", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal88) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); // Modify Pricing Info (grid points) for personal88 t2.setDouble( "input.bid", 9, 99.999); t2.setString( "spd_type", 9, "BO"); // Save updates to database as 'personal99.9' retval = Index.updatePersonalGpts(t2, -1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error updating Personal index list"); // Load 'personal99.9' retval = Sim.loadPersonalIndexList(tblUniversalDataTable, 1, "personal99.9", IDX_MARKET_DATA_ACCESS_ENUM.IDX_MARKET_DATA_ACCESS_PUBLIC); if(retval == 0) OConsole.oprint("Error loading Personal index list"); // Load and view grid points for currently loaded index (personal99.9) t2 = Index.loadAllGpts("LIBOR.USD"); t2.viewTable(); tblUniversalDataTable.destroy(); t2.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY, GPTDEF_COL_INTERP_FORM; int err, row, row2; row = 1; row2 = 2; // The names of these columns are present inside the gptdef_table populated by the INDEX_GetGptdefTable. GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; GPTDEF_COL_INTERP_FORM = "gpt_interp_formula"; gptdef_table = Table.tableNew(); gptdef_table.addNumRows( 2); Index.getGptDefTable("GPTTEST.AUD","", gptdef_table); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setString( GPTDEF_COL_INTERP_FORM, row2, "input;"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.viewTable(); err = Index.addGptToIndex("GPTTEST.AUD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.AUD", 1, "NewGridPoint2"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY; int err, row, row2; row = 1; row2 = 2; GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; gptdef_table = Table.tableNew(); gptdef_table.addCol( GPTDEF_COL_NAME, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_START_DATE, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_END_DATE, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_INP_LABEL, COL_TYPE_ENUM.COL_STRING); gptdef_table.addCol( GPTDEF_COL_INS_CATEGORY, COL_TYPE_ENUM.COL_INT); gptdef_table.addNumRows( 2); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); err = Index.addGptToIndex("GPTTEST.USD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.USD", 1, "NewGridPoint"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gptdef_table; String GPTDEF_COL_END_DATE, GPTDEF_COL_START_DATE, GPTDEF_COL_NAME, GPTDEF_COL_INP_LABEL, GPTDEF_COL_INS_CATEGORY, GPTDEF_COL_INTERP_FORM; int err, row, row2; row = 1; row2 = 2; // The names of these columns are present inside the gptdef_table populated by the INDEX_GetGptdefTable. GPTDEF_COL_NAME = "gpt_name"; GPTDEF_COL_START_DATE = "gpt_start_date"; GPTDEF_COL_END_DATE = "gpt_end_date"; GPTDEF_COL_INP_LABEL = "gpt_inp_label"; GPTDEF_COL_INS_CATEGORY = "gpt_ins_category"; GPTDEF_COL_INTERP_FORM = "gpt_interp_formula"; gptdef_table = Table.tableNew(); gptdef_table.addNumRows( 2); err = Index.getGptDefTable("GPTTEST.AUD","", gptdef_table); gptdef_table.setString( GPTDEF_COL_NAME, row, "NewGridPoint"); gptdef_table.setString( GPTDEF_COL_START_DATE, row, "1/1/2"); gptdef_table.setString( GPTDEF_COL_END_DATE, row, "2/1/2"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row, "Yield"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.setString( GPTDEF_COL_NAME, row2, "NewGridPoint2"); gptdef_table.setString( GPTDEF_COL_START_DATE, row2, "1/1/3"); gptdef_table.setString( GPTDEF_COL_END_DATE, row2, "2/1/3"); gptdef_table.setString( GPTDEF_COL_INP_LABEL, row2, "Yield"); gptdef_table.setString( GPTDEF_COL_INTERP_FORM, row2, "input;"); gptdef_table.setInt( GPTDEF_COL_INS_CATEGORY, row2, GPT_INS_CAT_ENUM.GPT_INS_CAT_CASH_RATE); gptdef_table.viewTable(); err = Index.addGptToIndex("GPTTEST.AUD", 1, gptdef_table); err = Index.removeGptFromIndex("GPTTEST.AUD", 1, "NewGridPoint2"); OConsole.oprint("The error is: "+ err); gptdef_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size, column_types); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String index_name; int active_only; int table_size; int column_types; int curvegp_listing; Table gridpoint_table = Index.createTableForGpts(index_name, active_only, table_size, column_types, curvegp_listing); Index.tableLoadIndexGptsByIndexName(gridpoint_table, "LIBOR.USD"); gridpoint_table.viewTable(); gridpoint_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id, date_seq); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id, date_seq); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_id, date_seq, bmo); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_id, date_seq, bmo); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name, date_seq); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name, date_seq); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; int index_id2; String index_name; String date_seq; BMO_ENUMERATION bmo; Table libor_output; Table ng_output; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); libor_output = Index.getOutput(index_name, date_seq, bmo); index_id2 = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); ng_output = Index.getOutput(index_name, date_seq, bmo); libor_output.printTable(); ng_output.printTable(); libor_output.destroy(); ng_output.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx; Table fnames; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"d:\\libor.imp"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.importData(fnames, idx); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx; Table fnames; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"d:\\libor.imp"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.importData(fnames, idx, 1); idx.destroy(); fnames.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fnames; Table idx; fnames = Table.tableNew(); fnames.addCol( "file_name", COL_TYPE_ENUM.COL_STRING); fnames.addNumRows(1); fnames.setString(1,1,"c:/temp/Index_exportdata_example.csv"); idx = Table.tableNew(); idx.addCol( " name",COL_TYPE_ENUM.COL_STRING); idx.addNumRows(1); idx.setString(1,1,"LIBOR.USD"); Index.exportData(fnames, idx); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Index.importDataForConfig("lib.USD"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Index.exportDataForConfig("lib.USD"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendar.today(); Table importTable = Table.tableNew("idx_historical"); Table errorLog = Table.tableNew(); importTable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); importTable.addCol( "date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "start_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "end_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); importTable.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); importTable.addCol( "index_location", COL_TYPE_ENUM.COL_INT); importTable.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); importTable.addRow(); importTable.setInt( "index_id", 1, 1020014); importTable.setInt( "date", 1, today); importTable.setInt( "start_date", 1, today); importTable.setInt( "end_date", 1, 37241); importTable.setInt( "yield_basis", 1, 2); importTable.setInt( "ref_source", 1, 22); importTable.setInt( "index_location", 1, 1008); importTable.setDouble( "price", 1, 2.1); importTable.viewTable(); Index.tableImportHistoricalPrices(importTable); importTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int today = OCalendar.today(); Table importTable = Table.tableNew("idx_historical"); Table errorLog = Table.tableNew(); importTable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); importTable.addCol( "date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "start_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "end_date", COL_TYPE_ENUM.COL_INT); importTable.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); importTable.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); importTable.addCol( "index_location", COL_TYPE_ENUM.COL_INT); importTable.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); importTable.addRow(); importTable.setInt( "index_id", 1, 1020014); importTable.setInt( "date", 1, today); importTable.setInt( "start_date", 1, today); importTable.setInt( "end_date", 1, 37241); importTable.setInt( "yield_basis", 1, 2); importTable.setInt( "ref_source", 1, 22); importTable.setInt( "index_location", 1, 1008); importTable.setDouble( "price", 1, 2.1); importTable.viewTable(); Index.tableImportHistoricalPrices(importTable, errorLog); importTable.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table; Table errorLog; int retval; import_table = Table.tableNew ("import_hist_prices"); import_table.addCol( "index_id", COL_TYPE_ENUM.COL_INT); import_table.addCol( "date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "start_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "end_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); import_table.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); import_table.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); import_table.addRow(); // ... Get Historical Price Info into table here retval = Index.tableImportHistoricalPricesAndFixDeals (import_table); if (retval > 0) { OConsole.oprint ("Imported historical prices successfully.\n"); OConsole.oprint ("Check console for errors during deal updates\n"); } else { OConsole.oprint ("Could not import historical prices.\n"); OConsole.oprint ("No deals have been updated.\n"); } import_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table; Table errorLog; int retval; import_table = Table.tableNew ("import_hist_prices"); import_table.addCol( "index_id", COL_TYPE_ENUM.COL_INT); import_table.addCol( "date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "start_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "end_date", COL_TYPE_ENUM.COL_INT); import_table.addCol( "yield_basis", COL_TYPE_ENUM.COL_INT); import_table.addCol( "ref_source", COL_TYPE_ENUM.COL_INT); import_table.addCol( "price", COL_TYPE_ENUM.COL_DOUBLE); import_table.addRow(); // ... Get Historical Price Info into table here retval = Index.tableImportHistoricalPricesAndFixDeals (import_table, errorLog); if (retval > 0) { OConsole.oprint ("Imported historical prices successfully.\n"); OConsole.oprint ("Check console for errors during deal updates\n"); } else { OConsole.oprint ("Could not import historical prices.\n"); OConsole.oprint ("No deals have been updated.\n"); } import_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int i; int j; int retval; int failure; int num_indexes; int index_id; String index_name; String errmsg; Table t; Table index_list; // FIRST, DO THE HOURLY CURVES index_list = Table.tableNew("index_list"); retval = DBaseTable.loadFromDbWithSQL( index_list, "index_name, index_id", "idx_def", "db_status=1 and class = 1"); if (retval != 1) { errmsg = "Loading of index names failed"; OConsole.oprint(errmsg + "\n"); Util.exitFail(); } t = Table.tableNew("hourly prices"); t.addCol( "index_name", COL_TYPE_ENUM.COL_STRING); t.addCol( "date", COL_TYPE_ENUM.COL_INT); t.addCol( "ref_source", COL_TYPE_ENUM.COL_STRING); t.addCol( "index_location", COL_TYPE_ENUM.COL_STRING); for (i=1; i<=24; i++) { t.addCol( "Hour " + Str.intToStr(i), COL_TYPE_ENUM.COL_DOUBLE); } t.addNumRows( 3); for (i=1; i<=24; i++) { t.setDouble( i+4, 1, 10.0 + 0.1*i); t.setDouble( i+4, 2, 20.0 + 0.1*i); t.setDouble( i+4, 3, 30.0 + 0.1*i); } t.setColValInt( 2, OCalendar.today() ); t.setString( 3, 1, "POWER"); t.setString( 3, 2, "NGI"); t.setString( 3, 3, "RBCM"); num_indexes = index_list.getNumRows(); failure = 0; if (num_indexes > 1) num_indexes = 1; for (j=1; j<=num_indexes; j++) { index_name = index_list.getString( 1, j); index_id = index_list.getInt( 2, j); t.setColValString( 1, index_name); retval = Index.tableImportHourlyHistoricalPrices(t); if (retval == 1) { errmsg = "Hourly price import suceeded for index " + index_name; } else { errmsg = "Hourly price import failed for index " + index_name; failure = 1; } OConsole.oprint(errmsg + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); Table returnt = context.getReturnTable(); Table t; int index_id, ref_source; double rate; ODateTime ignored; OConsole.oprint("-----------start-------\n"); index_id=1020029; ref_source=20002; ignored= ODateTime.dtNew(); ODateTime.setDateTime(ignored, OCalendar.today(), 0); rate=300; t=Table.tableNew(); t=Index.tranGetTranListFromIndexEx (index_id, ref_source, ignored, rate); t.viewTable(); OConsole.oprint("-----------end-------\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(delta_shift)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeltaShift(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(delta_shift)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeltaShift(idx_list,"index_id","delta_shift"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(contract_size)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetContractSize(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),F(contract_size)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetContractSize(idx_list,"index_id","contract_size"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(delivery_type)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeliveryType(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(delivery_type)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetDeliveryType(idx_list,"index_id","delivery_type"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(ref_src_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexRefSource(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(ref_src_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexRefSource(idx_list,"index_id", "ref_src_label"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(idx_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexLabel(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),S(idx_label)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.tableColSetIndexLabel(idx_list,"index_id", "idx_label"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double three_m_rate; int x; int y; int z; int gpt_id; int index_id; int irr_end; int irr_start; int num_pfolios; int num_rows_report; int pfolio_id; int three_m_point; int today; String file_name; String gpt_name; String index_name; String info_str; String pfolio_name; Table full_report; Table gen_results; Table irr_results; Table pfolio_list; Table report; Table sim_results; today = OCalendar.today(); pfolio_list = Table.tableNew(); Ref.loadFromRef(pfolio_list, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); report = Table.tableNew(); report.addCols( "I(gpt_id), S(gpt_name), I(gpt_date), F(index_rate), F(three_m_rate), F(offset), S(index_name), S(pfolio_name)"); report.setColFormatAsDate( "gpt_date"); full_report = report.cloneTable(); num_pfolios = pfolio_list.getNumRows(); for(x=1;x<=num_pfolios;x++) { pfolio_id = pfolio_list.getInt(1,x); pfolio_name = pfolio_list.getString(2,x); sim_results = SimResult.tableLoadSrun(pfolio_id, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); if (Table.isTableValid(sim_results) == 0) { OConsole.oprint("Portfolio " + pfolio_name + " does not have EOD results saved!\n"); continue; } gen_results = SimResult.getGenResults(sim_results,1); irr_start = gen_results.findInt( RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE, PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT, SEARCH_ENUM.FIRST_IN_GROUP); irr_end = gen_results.findInt( RESULT_GEN_COL_ENUM.GEN_RESULT_TYPE, PFOLIO_RESULT_TYPE.INDEX_EFF_RATE_RESULT, SEARCH_ENUM.LAST_IN_GROUP); if (irr_start <= 0) continue; for(y=irr_start;y<=irr_end;y++) { index_id = gen_results.getInt( RESULT_GEN_COL_ENUM.GEN_DISC_IDX, y); index_name = Table.formatRefInt(index_id, SHM_USR_TABLES_ENUM.INDEX_TABLE); irr_results = gen_results.getTable( RESULT_GEN_COL_ENUM.GEN_RESULT_TABLE, y); report.fillClear(); report.fillSetSourceTable( irr_results); report.fillAddMatchInt( 0, "id", MATCH_CMP_ENUM.MATCH_GE); report.fillAddData( "gpt_id", "id"); report.fillAddData( "gpt_name", "label"); report.fillAddData( "index_rate", "result"); report.fill(); Index.tableColConvertGptNameToJd(report, index_id, "gpt_name", "gpt_date"); num_rows_report = report.getNumRows(); three_m_point = 0; for(z=1;z<=num_rows_report;z++) { gpt_name = Str.pureString(report.getString( "gpt_name",z)); if (Str.iEqual(gpt_name, "3m") == 1) { three_m_point = z; break; } if (Str.containsSubString(gpt_name, "3m") == 1) { three_m_point = z; break; } } if (three_m_point > 0) { gpt_id = report.getInt( "gpt_id", three_m_point); three_m_rate = report.getDouble( "index_rate", three_m_point); info_str = "Three 3m point is Gpt. Id " + Str.intToStr(gpt_id) + " with a Rate of " + Str.doubleToStr(three_m_rate) + " for Index " + index_name + "\n"; OConsole.oprint(info_str); } else { three_m_rate = 0.0; info_str = "No 3m point for Index " + index_name + "\n"; OConsole.oprint(info_str); } report.setColValString( "index_name", index_name); report.setColValString( "pfolio_name", pfolio_name); report.setColValDouble( "three_m_rate", three_m_rate); report.mathSubCol( "three_m_rate", "index_rate", "offset"); file_name = "index_eff_rates." + index_name + "." + pfolio_name + ".txt"; report.hideTitles(); report.hideTitleBreaks(); report.colAllHide(); report.colShow( 2); report.colShow( 6); report.commaSep(); report.printTableToFile( file_name); report.copyRowAddAll( full_report); report.clearRows(); } sim_results.destroy(); } file_name = "all_data.txt"; full_report.printTableDumpToFile( file_name); full_report.destroy(); pfolio_list.destroy(); report.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColConvertGptNameToJd. This function converts a column of grid point names to julian dates. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "julian dates of gridpoints", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // 1020001 is the index_id for LIBOR.USD Index.tableColConvertGptNameToJd(index_table, 1020001, 2, 3); //The line below shows how to use Index.tableColConvertGptNameToJd() //Index.tableColConvertGptNameToJd(index_table, 1020001, "gpt_name", "julian dates of gridpoints"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3, 6); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, "proj_index", "exp_date", "annualized_rates"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, "proj_index", "exp_date", "annualized_rates", "daycount"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToAnnZr. This function retrieves the annualized zero rate values from the specificied curve, date and daycount. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 ins_category //4 exp_date //5 exp_date_str //6 proj_index //7 effective_rates int index_id; int daycount; int proj_index; int exp_date; int annualized_rates; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . daycount = 2; // Act/365Fixed contract_table = Table.tableNew(); what = "index_version_id, gpt_name, ins_category"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ************************************************************** // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ************************************************************** OCalendar.parseSymbolicDates(contract_table, "gpt_name", "exp_date_str", "exp_date"); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "daycount", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "effective_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.addCol( "annualized_rates", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); contract_table.setColValInt( "daycount", daycount); Index.tableColIndexDateToEff(contract_table, "proj_index", "exp_date", "ins_category", "effective_rates"); contract_table.viewTable(); Index.tableColIndexDateToAnnZr(contract_table, proj_index, exp_date, annualized_rates); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor. //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColIndexDateToDF. This function converts a column of index dates to their corresponding discount factor //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 discount_factor int index_id; String what; String from; String where; Table contract_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD contract_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "discount_factor", COL_TYPE_ENUM.COL_DOUBLE); contract_table.setColValInt( "proj_index", index_id); Index.tableColIndexDateToDF(contract_table, 5, 3); //The line below shows how to use Index.tableColIndexDateToDF() //Index.tableColIndexDateToDF(contract_table, "proj_index", "exp_date", "discount_factor"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // //Description: Show how Index.tableColConvertIndexToCurrency. This function places the currency for the index id in the specified column. String what; String from; String where; Table index_table; what = "index_id"; from = "idx_def"; where = "db_status = 1"; index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "index_currency", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // Column 1 holds the index ids. By calling the function, the currency // for the indices will be put into column 2. Index.tableColConvertIndexToCurrency(index_table, 1, 2); //The line below shows how to use Index.tableColConvertIndexToCurrency() //Index.tableColConvertIndexToCurrency(index_table, "index_id", "index_currency"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Delta Table tDelta; String tSingleRes, tSimRes, tResult; String iDelta, iDeltaLoop, iIndex; tDelta = Table.tableNew(); tResult = SimResult.getGenResults(tSimRes); iDelta = tResult.findInt( "result_type", 200, 0); if (iDelta > 0) { tSingleRes = SimResult.getGenResultTables(tResult,PFOLIO_RESULT_TYPE.TRAN_GPT_DELTA_SIDE_RESULT); tDelta = tSingleRes.getTable("results",1); // add start and end date columns to hold the julian dates tDelta.addCol( "gpt_name", COL_TYPE_ENUM.COL_STRING); tDelta.addCol( "yest_gpt_name", COL_TYPE_ENUM.COL_STRING); tDelta.addCol( "start_date", COL_TYPE_ENUM.COL_INT); tDelta.addCol( "end_date", COL_TYPE_ENUM.COL_INT); //get the index used // do this per trade!! // have 2 tables, an interim table and an output table //PL - Only Need to Get the SPOT Delta Results and match them with each trade and leg Index.tableLoadGptNameFromId(tDelta, 3, 7, 8, 3, iIndex, OCalendar.getLgbd(OCalendar.today())); for (iDeltaLoop = tDelta.getNumRows(); iDeltaLoop > 0 ; iDeltaLoop--) { iIndex = tDelta.getInt("index",iDeltaLoop); if (iIndex != Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "SPOT.PRICE")) { tDelta.delRow( iDeltaLoop); continue; } } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.tableColNotnlToNumContracts. This function converts the notional amount to number of contracts. int index_id; String what; String from; String where; Table table; what = "proj_index, notnl"; from = "parameter"; where = "proj_index = 1020001"; // index_id for LIBOR.USD table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, what, from, where); table.addCol( "number of contracts", COL_TYPE_ENUM.COL_DOUBLE); table.viewTable(); // Column 1 holds the index ids. This function converts // the notional amount in column 2 to the number of contracts // and puts it into column 3. Index.tableColNotnlToNumContracts(table, 1, 2, 3); //The line below shows how to use //Index.tableColNotnlToNumContracts(table, "proj_index", "notnl", "number of contracts"); table.viewTable(); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int x; int curr_idx; Table index_list2; Table param_table; Table parent_tbl; Table tmp_idx_list; index_list2 = Table.tableNew(); index_list2.addCol( "index_id", COL_TYPE_ENUM.COL_INT); tmp_idx_list = Table.tableNew(); tmp_idx_list.select(param_table, "DISTINCT, proj_index(index_id)", "param_seq_num GT - 1"); for(x=1;x<=tmp_idx_list.getNumRows();x++) { curr_idx = tmp_idx_list.getInt(1,x); parent_tbl = Table.tableNew(); Index.tableLoadParentIndexes(parent_tbl, curr_idx); parent_tbl.copyColAppend(1,index_list2,1); parent_tbl.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int x; int curr_idx; Table index_list2; Table param_table; Table parent_tbl; Table tmp_idx_list; index_list2 = Table.tableNew(); index_list2.addCol( "index_id", COL_TYPE_ENUM.COL_INT); tmp_idx_list = Table.tableNew(); tmp_idx_list.select(param_table, "DISTINCT, proj_index(index_id)", "param_seq_num GT - 1"); for(x=1;x<=tmp_idx_list.getNumRows();x++) { curr_idx = tmp_idx_list.getInt(1,x); parent_tbl = Table.tableNew(); Index.tableLoadParentIndexes(parent_tbl, curr_idx, 1); parent_tbl.copyColAppend(1,index_list2,1); parent_tbl.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // EXAMPLE 1 int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); Table child_list = Table.tableNew(); Index.tableLoadChildIndexes(child_list, index_id); child_list.viewTable(); child_list.destroy(); } // EXAMPLE 2 void main() { int testbool; int index_id; String outputname; String what_str; String from_str; String where_str; String index_name; Table output; Table index_list; // Set index name you want to bring children in for below index_name = "POST_Chev_MidSun"; output = Table.tableNew(); index_list = Table.tableNew(); //Get index_list what_str = "index_id"; from_str = "idx_def"; where_str = "db_status = 1" ; DBaseTable.loadFromDbWithSQL(index_list, what_str, from_str, where_str); index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_name); // Loading all indexes Sim.loadIndexList(index_list,1); testbool = Index.tableLoadChildIndexes(output, index_id); //Set Table Titles outputname = "Child Indexes of "+ index_name; output.setTableTitle( outputname); //View Tables output.viewTable(); //Destructors output.destroy(); index_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; String what_str; String from_str; String where_str; Table idx_table; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Load the Indexes Gridpoints from the DB what_str = "idx_gpt_def.gpt_id"; from_str = "idx_def, idx_gpt_def"; where_str = "idx_def.index_id = " + index_id + " and idx_def.db_status = 1 " + " and idx_gpt_def.index_version_id = idx_def.index_version_id"; idx_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(idx_table, what_str, from_str, where_str); idx_table.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); // Get the shared instruments Index.tableGetSharedInsFromGpts(idx_table,index_id, 1,2); idx_table.viewTable(); idx_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id; String what_str; String from_str; String where_str; Table idx_table; index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Load the Indexes Gridpoints from the DB what_str = "idx_gpt_def.gpt_id"; from_str = "idx_def, idx_gpt_def"; where_str = "idx_def.index_id = " + index_id + " and idx_def.db_status = 1 " + " and idx_gpt_def.index_version_id = idx_def.index_version_id"; idx_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(idx_table, what_str, from_str, where_str); idx_table.addCol( "ins_num", COL_TYPE_ENUM.COL_INT); // Get the shared instruments Index.tableGetSharedInsFromGpts(idx_table, index_id, "gpt_id", "ins_num"); idx_table.viewTable(); idx_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. // rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. // rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; // Refresh the rates in cached memory by calling Index.indexDateToEff with -1 args. rate = Index.indexDateToEff(-1,-1,-1,-1); index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); // Retrieve the rate for one year from today from the specified index. This will return the rate for the // * 1 year grid point less the number of days delayed. rate = Index.indexDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); // Retrieve the rate for one year from today from the specified index taking into account the days delayed. // * This will return the rate for the 1y gridpoint. } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index; int today = OCalendar.today(); int one_year_from_today = today + 365; double rate; index = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "TRSY.USD"); rate = Index.indexDelayedDateToEff(index, one_year_from_today, GPT_INPUT_FORMAT_ENUM.GPT_INP_FORMAT_BPS, BMO_ENUMERATION.BMO_MID); OConsole.oprint("\n 1 Year (less days delayed) Treasury Rate = "); OConsole.oprint(rate); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_table = Index.loadAllDefs(); idx_table.viewTable(); idx_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_info = Index.listAllIndexes(); index_info.viewTable(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC"); Table parent_list = Index.listDirectParents(index_id); parent_list.viewTable(); parent_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD"); Table child_list = Index.listDirectChildren(index_id); child_list.viewTable(); child_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); retval = Index.importDefs(tblFile); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); retval = Index.importDefs(tblFile, Util.NULL_TABLE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int replace, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); replace = 0; retval = Index.importDefs(tblFile, Util.NULL_TABLE, replace); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile, tblIndex; int index, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); //Setup idx tblIndex = Table.tableNew(); index = 1020001; tblIndex.addCol("index id", COL_TYPE_ENUM.COL_INT); tblIndex.addCol("index name", COL_TYPE_ENUM.COL_STRING); tblIndex.addRow(); tblIndex.setInt(1, 1, index); tblIndex.setString(2, 1, Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index)); retval = Index.exportDefs(tblFile, tblIndex); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful export"); } else { OConsole.oprint("\nFailed export"); } tblFile.destroy(); tblIndex.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblFile; int replace, retval; //Setup filename tblFile = Table.tableNew(); tblFile.addCol("file name", COL_TYPE_ENUM.COL_STRING); tblFile.addRow(); tblFile.setString("file name", 1, "C:\\temp\\exported_index.txt"); replace = 0; retval = Index.importDefs(tblFile, Util.NULL_TABLE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccessful import"); } else { OConsole.oprint("\nFailed import"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.replaceThisInGptFormula(); if (retval < 0) { OConsole.oprint("Gpt Formula Update Failed\n"); } else { OConsole.oprint("Gpt Formula Update Successful\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = Index.renameByName("OldName.USD", "NewName.USD"); //retVal = Index.renameById(1020444, "NewName.USD"); OConsole.oprint("Retval is " + retVal); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = Index.setCurveLabel ("Surv_MyCurve.USD", "I changed the label"); if( retVal != OLF_RETURN_SUCCEED ) { OConsole.oprint( DBase.retrieveErrorInfo(retVal, "Index.setCurveLabel Failed."); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.refreshShm( 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshShm Failed." ) ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Index.refreshDb( 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshDb Failed." ) ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table t = Table.tableNew(); // Get a List of Validated, Official, Commodity Indexes .... DBaseTable.loadFromDbWithSQL( t, "DISTINCT index_id, index_name", "idx_def", "db_status = 1 and index_status = 2 and market = 2" ); retval = Index.refreshDbList( t, 1 ); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) { OConsole.oprint( DBUserTable.dbRetrieveErrorInfo( retval, "Index.refreshDbList Failed." ) ); } t.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table TblCashFlow; int retval; TblCashFlow = Table.tableNew(); TblCashFlow.addCol( "cflow_date", COL_TYPE_ENUM.COL_INT); TblCashFlow.addCol( "cflow", COL_TYPE_ENUM.COL_DOUBLE); TblCashFlow.addNumRows( 5); TblCashFlow.setInt( 1, 1, 37500); TblCashFlow.setInt( 1, 2, 37600); TblCashFlow.setInt( 1, 3, 37700); TblCashFlow.setInt( 1, 4, 37800); TblCashFlow.setInt( 1, 5, 37900); TblCashFlow.setDouble( 2, 1, 100); TblCashFlow.setDouble( 2, 2, 100); TblCashFlow.setDouble( 2, 3, 100); TblCashFlow.setDouble( 2, 4, 100); TblCashFlow.setDouble( 2, 5, 100); TblCashFlow.viewTable(); // Use an index ID from the db (in this case, LIBOR.USD, as determined in idx_def retval = Index.tableCflowsToDiscCflows (TblCashFlow, 1020004, BMO_ENUMERATION.BMO_MID); TblCashFlow.viewTable(); OConsole.oprint ("\n" + retval); TblCashFlow.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.GBP"); int ccy_id = Index.shmgetIndexCurrency(index_id); String ccy_name = Table.formatRefInt(ccy_id, SHM_USR_TABLES_ENUM.CURRENCY_TABLE); OConsole.oprint("The currency for LIBOR.BGP is " + ccy_name + "\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int row; Table mdotable; // create the table mdotable = Table.tableNew(); mdotable.addCol( "index_id", COL_TYPE_ENUM.COL_INT); mdotable.addCol( "gridpoint_name", COL_TYPE_ENUM.COL_STRING); mdotable.addCol( "ticker", COL_TYPE_ENUM.COL_STRING); // rename a ticker in LIBOR.USD index row = mdotable.addRow(); mdotable.setInt( "index_id", row, 1020001); mdotable.setString( "gridpoint_name", row, "2m"); mdotable.setString( "ticker", row, "/CLQ8"); // rename a ticker in SCENARIO_TARGET_TYPE.SPOT_FX index row = mdotable.addRow(); mdotable.setInt( "index_id", row, 1020029); mdotable.setString( "gridpoint_name", row, "DEM"); mdotable.setString( "ticker", row, "DEM="); // update the tickers Index.importMdoTicker(mdotable); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { double d; d = Index.getInfoDoubleValue (1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + d); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ival; ival = Index.getInfoIntValue(1000001, "Curr_Avg"); OConsole.oprint ("IndexInfo item Curr_Avg for LIBOR.USD = " + ival); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String s; s = Index.getInfoStringValue (1000001, "Cust Name"); OConsole.oprint ("IndexInfo item Cust Name for LIBOR.USD = " + s); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDate (1000001, "Aux Start Date"); OConsole.oprint ("IndexInfo item Aux Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int time; time = Index.getInfoTime("LIBOR.USD", "Aux Start time"); OConsole.oprint ("IndexInfo item Aux Start Time for LIBOR.USD = " + time); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int date; date = Index.getInfoDateTimeDate ("LIBOR.USD", "Sch Start Date"); OConsole.oprint ("IndexInfo item Sch Start Date for LIBOR.USD = " + date); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table T; t = Index.createInputTableForAdjustedPrices(); t.setInt("super_index",1,1021020); t.setInt("start_date",1,36738); t.setInt("end_date",1,36740); t.setInt("normalize",1,1); t.setInt("adjustment_matrix",1,2001); t.setInt("ref_source",1,37455); T = Index.getAdjustedPricesForSuperIndex(t); T.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; Table T; t = Index.createInputTableForAdjustedPrices(); t.setInt("super_index",1,1021020); t.setInt("start_date",1,36738); t.setInt("end_date",1,36740); t.setInt("normalize",1,1); t.setInt("adjustment_matrix",1,2001); t.setInt("ref_source",1,10023); t.setInt("index_location",1,108901); T = Index.getAdjustedPricesForSuperIndex(t); T.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD; tblMDD = Index.mddRetrieveData(); if (Table.isTableValid(tblMDD) == 1) { tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD, tblTickers; tblTickers = Table.tableNew(); tblTickers.addCol("ticker_id", COL_TYPE_ENUM.COL_INT); tblTickers.addRowsWithValues("20001, 20002"); tblMDD = Index.mddRetrieveData(tblTickers); if (Table.isTableValid(tblMDD) == 1){ tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tblMDD; tblMDD = Index.mddRetrieveData(20001); if (Table.isTableValid(tblMDD) == 1) { tblMDD.viewTable(); } else { OConsole.oprint("\nMDD is not running, try starting from Master"); } tblTickers.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices (); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of modified prices"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of modified prices"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to retrieve list of trades affected by modified prices"); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); retval = Index.refixingRefixTransAffectedByPriceChanges (); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to refix trades affected by modified prices.Please look at the output report "); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table listT; int retval; listT = Table.tableNew("Refixing table"); retval = Index.refixingGetListOfModifiedHistPrices ( listT ); retval = Index.refixingInsertTransAffectedByPriceChanges( listT); retval = Index.refixingRefixTransAffectedByPriceChanges (listT); if(retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("Unable to refix trades affected by modified prices.Please look at the output report "); Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str; int retval; sql_str = "select index_id from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { index_list.destroy(); Util.exitFail(); } Index.saveHistoricalPrices(index_list); index_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str, index_name; int retval, x, num_rows; int OLF_RETURN_SUCCEED = 0; sql_str = "select index_id, index_name from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_SUCCEED) { index_list.destroy(); Util.exitFail(); } num_rows = index_list.getNumRows(); for(x=1;x<=num_rows;x++) { index_name = index_list.getString(2, x); retval = Index.saveHistoricalPrices(index_name); if (retval != OLF_RETURN_SUCCEED) { OConsole.oprint("ERROR: Could not save Historical Prices for " + index_name + "\n"); continue; } } index_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table index_list; String sql_str, index_name; int retval, x, num_rows; sql_str = "select index_id, index_name from idx_def where db_status = 1"; index_list = Table.tableNew(); retval = DBaseTable.execISql(index_list, sql_str); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { index_list.destroy(); Util.exitFail(); } num_rows = index_list.getNumRows(); for(x=1;x<=num_rows;x++) { index_name = index_list.getString( 2, x); retval = Index.saveHistoricalPrices(index_name); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { OConsole.oprint("ERROR: Could not save Historical Prices for " + index_name + "\n"); continue; } } index_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:/ImportFiles/Old Imports for Curve Adjustment/import_definition01.txt"; int retval = Index.importCurveAdjustmentFile (filename); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename = "C:/ImportFiles/Old Imports for Curve Adjustment/import_matrices01.txt"; int retval = Index.importCurveMatrixFile (filename); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // create table Table historical_fx_rates; historical_fx_rates = Table.tableNew("Hist Fx Rates"); // add columns historical_fx_rates.addCols( "I(fx_rate_date) I(currency_id) I(reference_currency_id) F(fx_rate_bid) F(fx_rate_mid) F(fx_rate_offer) I(data_set_type) I(currency_convention)"); // add row historical_fx_rates.addRowsWithValues( "39761, 0, 0, 3.1, 3.2, 3.3, 1, 0"); // add row historical_fx_rates.addRowsWithValues( "39761, 52, 0, 4.1, 4.2, 4.3, 1, 0"); // save data to database Index.saveHistoricalFxRates(historical_fx_rates); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // create table Table historical_fx_rates; historical_fx_rates = Table.tableNew("Hist Fx Rates"); // add columns historical_fx_rates.addCols (argt, "I(fx_rate_date) I(currency_id) I(reference_currency_id) F(fx_rate_bid) F(fx_rate_mid) F(fx_rate_offer) I(data_set_type) I(currency_convention)"); // add row historical_fx_rates.addRowsWithValues(argt, "39761, 0, 0, 3.1, 3.2, 3.3, 1, 0"); // add row historical_fx_rates.addRowsWithValues(argt, "39761, 52, 0, 4.1, 4.2, 4.3, 1, 0"); // save data to database Index.saveHistoricalFxRates(historical_fx_rates); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table fx_portfolio; String what, from, where; fx_portfolio = Table.tableNew(); what = "pfolio"; from = "sim_header"; where = "run_type = " + SIMULATION_RUN_TYPE.EOD_SIM_TYPE + " and " + "run_time = '" + today_string + "'"; DBaseTable.loadFromDbWithSQL(fx_portfolio, what, from, where); base_currency = Ref.getLocalCurrency(); base_currency_string = Table.formatRefInt(base_currency, SHM_USR_TABLES_ENUM.CURRENCY_TABLE); // ******************* Make sure there are some portfolios ********************** if (fx_portfolio.getNumRows() == 0) { warning_string = "\nNo EOD results found for any portfolios for " + today_string + "\nUsing currently loaded Spot FX rates instead of EOD values"; OConsole.oprint(warning_string); fx_results = Table.tableNew(); fx_results.addCol( "id", COL_TYPE_ENUM.COL_INT); fx_results.addCol( "result", COL_TYPE_ENUM.COL_DOUBLE); fx_results.addNumRows( 1); fx_results.setInt( "id", 1, base_currency); Index.colSpotFX(fx_results, "id", "result"); // or you can use // Index.colSpotFX(fx_results, 1, 2); } else { fx_portfolio.group( "pfolio"); for(i = 1; i <= fx_portfolio.getNumRows(); i++) { pfolio = fx_portfolio.getInt( 1, i); pfolio_name = Table.formatRefInt(pfolio, SHM_USR_TABLES_ENUM.PORTFOLIO_TABLE); OConsole.oprint("\n--->Loading EOD FX Result from Portfolio: "); OConsole.oprint(pfolio_name); sim_today = SimResult.tableLoadSrun(pfolio, SIMULATION_RUN_TYPE.EOD_SIM_TYPE, today); gen_results = SimResult.getGenResults(sim_today); fx_rates = SimResult.findGenResultTable(gen_results, PFOLIO_RESULT_TYPE.FX_RESULT, 0, 0, 0); fx_results = fx_rates.copyTable(); if(fx_results.getNumRows() > 0) break; sim_today.destroy(); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Load All of the Currencies..Avoid metals String what_str = "id_number"; String from_str = "currency"; String where_str = "id_number >= 0 and base_unit = 0"; Table ccy_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ccy_list, what_str, from_str, where_str); // Convert All of the rates to be DEM rates instead of the system currency rates ccy_list.addCol( "fx_rates", COL_TYPE_ENUM.COL_DOUBLE); Index.colSpotFXForCurrency(ccy_list, 1,2, "DEM"); ccy_list.viewTable(); ccy_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Load All of the Currencies..Avoid metals String what_str = "id_number"; String from_str = "currency"; String where_str = "id_number >= 0 and base_unit = 0"; Table ccy_list = Table.tableNew(); DBaseTable.loadFromDbWithSQL(ccy_list, what_str, from_str, where_str); // Convert All of the rates to be DEM rates instead of the system currency rates ccy_list.addCol( "fx_rates", COL_TYPE_ENUM.COL_DOUBLE); ccy_list.setColValDouble( "fx_rates", 1.0); //hard-code Index.colSpotFXForCurrency(ccy_list, "id_number", "fx_rates", "CAD"); ccy_list.viewTable(); ccy_list.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); int three_m_pt = Index.getGptIdFor3m(index_id); if (three_m_pt == -1) { OConsole.oprint("No 3m point on LIBOR.USD\n"); } else { OConsole.oprint("The 3m point is Gpt Id " + three_m_pt + " on curve LIBOR.USD\n"); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table output = Table.tableNew(); Table tran_nums = Table.tableNew(); Table tran_info = Table.tableNew(); tran_nums.select( output, "DISTINCT, tran_num", "tran_num GT 0"); DBaseTable.loadFromDbWithWhatWhere(tran_info, "ab_tran", tran_nums, "tran_num, price, currency, toolset", "tran_num > 0"); tran_info.addCol( "price_conversion", COL_TYPE_ENUM.COL_DOUBLE); tran_info.setColValDouble( "price_conversion", 1); Index.colConvertFXRates(tran_info, 3, 2, 5, Ref.getValue( SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); tran_nums.destroy(); tran_info.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertGptNameToContract(N). This function converts a column of grid point names to contract month labels. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); index_table.addCol( "jd_col", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // ******************************************************************* // 1020001 is the index_id for LIBOR.USD . // The contract month labels in put into column 3 (ie 'column_col') // Not sure what column 4 (ie 'jd_col') means at this stage. // ********************************************************************** Index.colConvertGptNameToContract(index_table, 1020001, 2, 3, 4); //The line below shows how to use Index.colConvertGptNameToContract() //Index.colConvertGptNameToContract(index_table, 1020001, "gpt_name", "contract_col", "jd_col"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertGptNameToContract(N). This function converts a column of grid point names to contract month labels. String what; String from; String where; Table index_table; what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD index_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(index_table, what, from, where); index_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); index_table.addCol( "jd_col", COL_TYPE_ENUM.COL_INT); index_table.viewTable(); // ******************************************************************* // 1020001 is the index_id for LIBOR.USD . // The contract month labels in put into column 3 (ie 'column_col') // Not sure what column 4 (ie 'jd_col') means at this stage. // ***************************************************************** Index.colConvertGptNameToContract(index_table, 1020001, 2, 3, 4); //The line below shows how to use Index.colConvertGptNameToContract() //Index.colConvertGptNameToContract(index_table, 1020001, "gpt_name", "contract_col", "jd_col"); index_table.viewTable(); index_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table contract_dates; contract_dates = Table.tableNew(); contract_dates.addCols( "I(index_id), I(date), S(contract_label), I(contract_date)"); contract_dates.addNumRows( 30); contract_dates.setColIncrementInt( "date", OCalendar.today(), 1); contract_dates.setColValInt( "index_id", Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "NG_NYM.USD")); Index.colConvertDateToContract(contract_dates, "index_id", "date", "contract_label", "contract_date"); contract_dates.printTable(); contract_dates.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Description: Show how Index.colConvertDateToContract(N). This function takes columns of indices and of julian dates, and returns columns of contract labels and the first date of the contract month. (not sure about the first date of contract month) //Columns in contract_table: //1 index_version_id //2 gpt_name //3 exp_date //4 exp_date_str //5 proj_index //6 contract_col //7 som_col int index_id; String what; String from; String where; Table contract_table; index_id = 1020001; //1020001 is the index_id for LIBOR.USD . contract_table = Table.tableNew(); what = "index_version_id, gpt_name"; from = "idx_gpt_def"; where = "index_version_id = 1020498"; // 1020498 is the index_version_id for LIBOR.USD DBaseTable.loadFromDbWithSQL(contract_table, what, from, where); contract_table.viewTable(); contract_table.addCol( "exp_date", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "exp_date_str", COL_TYPE_ENUM.COL_STRING); contract_table.viewTable(); // ******************************************************************* // From the grid points work out the julian dates (put it in column // 'exp_date_str') and symbolic dates (put it in column 'exp_date') // ******************************************************************* OCalendar.parseSymbolicDates(contract_table, 2, 4, 3); contract_table.viewTable(); contract_table.addCol( "proj_index", COL_TYPE_ENUM.COL_INT); contract_table.addCol( "contract_col", COL_TYPE_ENUM.COL_STRING); contract_table.addCol( "som_col", COL_TYPE_ENUM.COL_INT); contract_table.setColValInt( 5, index_id); Index.colConvertDateToContract(contract_table, 5, 3, 6, 7); //The line below shows how to use Index.colConvertDateToContract() //Index.colConvertDateToContract(contract_table, "proj_index", "exp_date", "contract_col", "som_col"); contract_table.viewTable(); contract_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(parent_idx)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC")); Index.getHighestLevelParent(idx_list,1,2); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table idx_list = Table.tableNew(); idx_list.addCols( "I(index_id),I(parent_idx)"); idx_list.addNumRows(2); idx_list.setInt(1,1, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD")); idx_list.setInt(1,2, Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "IF_HSC")); Index.getHighestLevelParent(idx_list,"index_id","parent_id"); idx_list.viewTable(); idx_list.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // ************************************************ // This example returns the "Days Delayed" for an // index with an ID number of 102004 (these numbers can // be displayed using the Index.listAllIndexes function). // ************************************************ int ddelay = Index.getDaysDelayedForIndex(102004); OConsole.oprint (ddelay); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //Database Table idx_def is a useful reference int index_id, refSrc, ddelay; String index, refSource; index_id = 1020386; refSrc = 1; index = Ref.getName(SHM_USR_TABLES_ENUM.INDEX_TABLE, index_id); refSource = Ref.getName(SHM_USR_TABLES_ENUM.REF_SOURCE_TABLE, refSrc); ddelay = Index.getDaysDelayedForIndexAndRefSource(index_id, refSrc); if (ddelay != OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.toInt()){ OConsole.oprint("\nIndex: " + index); OConsole.oprint("\nReference Source: " + refSource); OConsole.oprint("\nDays Delayed: " + ddelay + "\n"); } else { OConsole.oprint("\nError Retrieving Days Delayed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int index_id = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); if (Index.isCommodityIndex(index_id) == 1) { OConsole.oprint("LIBOR.USD is a commodity index.\n"); } else { OConsole.oprint("LIBOR.USD is not a commodity index.\n"); } Util.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexGroupCategoryTestScript implements IScript { public void execute(IContainerContext context) throws OException { String idxGrpCatName ="TestIndexGroupCategory"; String idxGrpCatDesc = "Test Index Group Category Description"; int idxGrpCatRow = 0; Table existingIdxGrpCategoryTbl = null; try { // Create Index Group Category existingIdxGrpCategoryTbl = Table.tableNew("IndexGroupCategories"); Index.createIndexGroupCategoryTable(existingIdxGrpCategoryTbl); // Retrieve all Index Group categories Index.retrieveIndexGroupCategory(existingIdxGrpCategoryTbl); if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) { // Find the given Index Group Category idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If not found, insert the record else update the description if(idxGrpCatRow <= 0) { idxGrpCatRow = Index.addIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); } else { Index.updateIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName, idxGrpCatDesc); } // Save the Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); // Remove the Index Group Category table entry. idxGrpCatRow = Index.findIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); //If found, remove the record from the table and DB if(idxGrpCatRow > 0) { // Remove the record from the Index Group Category table Index.removeIndexGroupCategory(existingIdxGrpCategoryTbl, idxGrpCatName); // Remove the record from the DB by saving this Index Group Category table Index.saveIndexGroupCategory(existingIdxGrpCategoryTbl); } } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Group Category in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(existingIdxGrpCategoryTbl) == 1) existingIdxGrpCategoryTbl.destroy(); existingIdxGrpCategoryTbl = null; } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class IndexSubgroupTestScript implements IScript { public void execute(IContainerContext context) throws OException { int idxSubGroupRow = 0; String idxSubGrpName = "TestIndexSubgroup"; String idxSubGrpDesc = "Test Index Subgroup Description"; Table pTblIdxSubGroup = null; try { // Create Index subgroup table pTblIdxSubGroup = Table.tableNew("Index Sub Groups"); Index.createIndexSubGroupTable(pTblIdxSubGroup); // Retrieve all Index subgroups Index.retrieveIndexSubgroup(pTblIdxSubGroup); if(Table.isTableValid(pTblIdxSubGroup) == 1) { // Find the given Index Subgroup idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If not found, insert the record else update the description if(idxSubGroupRow < 0) { Index.addIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); } else { Index.updateIndexSubGroup(pTblIdxSubGroup, idxSubGrpName, idxSubGrpDesc); } // Save the Index Subgroup Index.saveIndexSubGroup(pTblIdxSubGroup); // Remove the Index Subgroup entry. idxSubGroupRow = Index.findIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // If found, remove the record from the table and DB if(idxSubGroupRow > 0) { // Remove the record from the Index Subgroup table Index.removeIndexSubGroup(pTblIdxSubGroup, idxSubGrpName); // Remove the record from the DB by saving this Index Subgroup table Index.saveIndexSubGroup(pTblIdxSubGroup); } } } catch(OException oex) { throw new OException ("Following error occurred while saving Index Sub Group in database :- " + oex.getMessage()); } finally { if(Table.isTableValid(pTblIdxSubGroup) == 1) pTblIdxSubGroup.destroy(); pTblIdxSubGroup = null; } } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set an Index Info field for each type Index.setInfoValue(indexId, "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue(indexId, "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Double", "100.02"); Index.setInfoValue(indexId, "Idx Info Integer", "1234"); Index.setInfoValue(indexId, "Idx Info Personel List", "administrator"); Index.setInfoValue(indexId, "Idx Info PickList", "No"); Index.setInfoValue(indexId, "Idx Info String", "Hello World!"); Index.setInfoValue(indexId, "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue(indexId, "Idx Info Unsigned Int", "1234567"); Index.saveDefinition(indexId); return; } }
```

```java
package com.customer; import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Set an Index Info field for each type Index.setInfoValue("LIBOR.USD", "Idx Info Date", OCalendar.formatDateInt(OCalendar.today())); Index.setInfoValue("LIBOR.USD", "Idx Info Date Time", OCalendar.formatDateInt(OCalendar.today()) + " " + Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Double", "100.02"); Index.setInfoValue("LIBOR.USD", "Idx Info Integer", "1234"); Index.setInfoValue("LIBOR.USD", "Idx Info Personel List", "administrator"); Index.setInfoValue("LIBOR.USD", "Idx Info PickList", "No"); Index.setInfoValue("LIBOR.USD", "Idx Info String", "Hello World!"); Index.setInfoValue("LIBOR.USD", "Idx Info Time", Util.timeGetServerTimeHMS()); Index.setInfoValue("LIBOR.USD", "Idx Info Unsigned Int", "1234567"); Index.saveDefinition("LIBOR.USD"); return; } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set the index as suspended Index.suspendIndex(indexId); } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName = "LIBOR.USD"; // Set the index as suspended Index.suspendIndex(indexName); } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int indexId; // get the index id indexId = Ref.getValue(SHM_USR_TABLES_ENUM.INDEX_TABLE, "LIBOR.USD"); // Set the index as unsuspended Index.unsuspendIndex(indexId); } }
```

```java
package com.customer; import com.olf.openjvs.*; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String indexName = "LIBOR.USD"; // Set the index as unsuspended Index.unsuspendIndex(indexName); } }
```

## Provenance

Embedded pages: `Index_20.html`, `Index_6.html`
