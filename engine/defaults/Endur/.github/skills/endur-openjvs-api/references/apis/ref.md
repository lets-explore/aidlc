# Ref

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Ref extends RefBase`

This class provides functionality for dealing with reference data such as parties, portfolios and personnel.

## Constructors

### `Ref`

```java
public Ref()
```

No description documented.

## Methods

### `userDATAWORKSHEETGetTradeData`

```java
@Deprecated public static Table userDATAWORKSHEETGetTradeData() throws OException
```

Deprecated.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_GetTradeData

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETRetrieveNumTrans`

```java
@Deprecated public static int userDATAWORKSHEETRetrieveNumTrans( Table trade_data) throws OException
```

Deprecated.

**Parameters**
- trade_data -

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RetrieveNumTrans

**Example:** Deprecated function see description for details

### `userDATAWORKSHEETRetrieveTran`

```java
@Deprecated public static Transaction userDATAWORKSHEETRetrieveTran( Table trade_data, int narg) throws OException
```

Deprecated.

**Parameters**
- trade_data -
- narg -

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_RetrieveTran

**Example:** Deprecated function see description for details

### `importEnergyDataFromTable`

```java
public static int importEnergyDataFromTable( Table gas_phys_table) throws OException
```

Imports energy delivery data into the database from the table gas_phys_table. The imported table is in the format that the function exportEnergyDataToTable generates. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gas_phys_table - A table that contains one row, where each column in gas_phys_table points to a sub table, each one a table that represents the data for each energy delivery table. For example, column one in gas_phys_table points to a sub table that represents the gas_phys_pipelines data. Each column in every sub table is of type COL_TYPE_ENUM.COL_STRING.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_ImportEnergyDataFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gas_phys_table, pipe_table, export_table; int retval; OConsole.oprint("************** Begin NG Import from table\n"); gas_phys_table = Table.tableNew("gas_phys_table"); gas_phys_table.addCol("gas_phys_pipelines", COL_TYPE_ENUM.COL_TABLE); gas_phys_table.addRow(); pipe_table = Table.tableNew("gas_phys_pipelines"); gas_phys_table.setTable("gas_phys_pipelines", 1, pipe_table); pipe_table.addCol("pipeline_name", COL_TYPE_ENUM.COL_STRING); pipe_table.addCol("ins_type_name", COL_TYPE_ENUM.COL_STRING); pipe_table.addCol("bunit_name", COL_TYPE_ENUM.COL_STRING); // Complete list of accepted columns for gas_phys_pipelines // pipeline_id,pipeline_name,ins_type,ins_type_name,bunit,bunit_name,lentity,lentity_name, // region_id,region_name,gisb,cashout,fuel_calc_code,fuel_calc_code_name,active, // active_start_date,active_end_date,personnel_id,personnel_name,last_update,dns_number,version_num pipe_table.addRow(); pipe_table.setString("pipeline_name", 1, "ABCD1234"); pipe_table.setString("bunit_name", 1, "NATURAL GAS"); pipe_table.setString("bunit_name", 1, "ENERGY"); // Attempt to add new pipeline. retval = Ref.importEnergyDataFromTable (gas_phys_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Import operation returned was successful\n"); export_table = Table.tableNew ("export_table"); retval = Ref.exportEnergyDataToTable (export_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ export_table.viewTable(); export_table.destroy(); } }else{ OConsole.oprint ("Export operation returned was unsuccessful. Error code " + retval + "\n"); } gas_phys_table.destroy(); // pipe_table will be destroyed here. OConsole.oprint ("************** End NG Import from table\n"); } }

### `importEnergyDataFromFile`

```java
public static int importEnergyDataFromFile(java.lang.String filename) throws OException
```

Imports energy delivery data into the database from a file on the Endur client host computer file system. This file will contain data in CSV format. The imported file is in the format that the function exportEnergyDataToFile generates. Prerequisites: The CSV file must contain certain columns, other columns are optional. GUI: This functionality is also available from the Energy Delivery window in the Admin Mgr. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - A string containing the full path to file. This file will have each energy delivery table formatted in CSV file format. Not all energy delivery tables related need be included. Each energy delivery table is listed in is own section.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_ImportEnergyDataFromFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; ret_val = Ref.importEnergyDataFromFile("MyImportFile.csv"); } }

### `exportEnergyDataToTable`

```java
public static int exportEnergyDataToTable( Table gas_phys_table) throws OException
```

Populates a table in memory with data from the set of energy delivery related database tables. The exported table is in the format that can be read by the function importEnergyDataFromTable . Prerequisites: The sub-tables must contain certain columns, other columns are optional. See the Energy Delivery Import/Export Document for detailed information about the optional table columns. This document can be obtained from OpenLink Customer Support. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- gas_phys_table - A table that has had tableNew () only called on it. On return, this table will contain one row, where each column in gas_phys_table points to a sub table, each one a table that represents the data for each energy delivery table. For example, column one in gas_phys_table points to a sub table that represents the gas_phys_pipelines data. Each column in every sub table is of type COL_TYPE_ENUM.COL_STRING.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_ExportEnergyDataToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gas_phys_table, pipe_table; int retval, num_rows; String pipe_name; OConsole.oprint("************** Begin NG Export to table\n"); gas_phys_table = Table.tableNew("gas_phys_table"); retval = Ref.exportEnergyDataToTable(gas_phys_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Export operation returned was successful\n"); pipe_table = gas_phys_table.getTable("gas_phys_pipelines", 1); if (Table.isTableValid(pipe_table) != 0){ num_rows = pipe_table.getNumRows(); if (num_rows > 0){ pipe_name = pipe_table.getString("pipeline_name", 1); OConsole.oprint("The name of the first pipeline is " + pipe_name + "\n"); } } } else { OConsole.oprint("Export operation returned was unsuccessful. Error code " + retval + "\n"); } gas_phys_table.destroy(); OConsole.oprint("************** End NG Export to table\n"); } }

### `exportEnergyDataToFile`

```java
public static int exportEnergyDataToFile(java.lang.String filename) throws OException
```

Creates a file in the Endur client host computer file system with data from the set of energy delivery related database tables. This file will contain data in CSV format. The exported file is in the CSV format that is easily recognized by MS Excel. Prerequisites: The CSV file must contain certain columns, other columns are optional. GUI: This functionality is also available from the Energy Delivery window in the Admin Mgr. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - A string containing the full path to file. This file will have each energy delivery table formatted in CSV file format. All related energy delivery tables are included. This file is in a format suitable for immediate importing. Each energy delivery table is listed in is own section, with additional columns added that are not included in the database for easy editing.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** REF_ExportEnergyDataToFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; OConsole.oprint("************** Begin NG Export to file\n"); retval = Ref.exportEnergyDataToFile("C:\\temp\\ng_export.csv"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Export operation was successful.\n"); } else { OConsole.oprint("Export was not successful. Error code: " + retval + "\n"); } OConsole.oprint("************** End NG Export to file\n"); } }

### `importIndexLocationDataFromTable`

```java
public static int importIndexLocationDataFromTable( Table idx_loc_table) throws OException
```

Imports Index Location related table data into Endur from a table. The table idx_loc_table should contain the following three columns, each of type COL_TYPE_ENUM.COL_TABLE: publication - data to fill the publication database table ref_source - data to fill the ref_source database table index_location - data to fill the index_location database table The columns that reference formatter names must contain names of existing data in the target database. This means, for example, when importing indexes in the index_location table, the index names referenced must already exist in the target database before the import will succeed. Each of the subtables should contain the following columns, all type COL_TYPE_ENUM.COL_STRING, some of which are required. All other columns are ignored, including ID number columns, and those created by the function exportIndexLocationDataToTable . Unless otherwide noted, the columns directly relate to the respective database table columns for each table. publication table: pub_code - required pub_name ref_source table: (note: new ref_source records are not created using this import function, only the pub_code column is updated) name - required pub_code - required, reference to the pub_code column in the publication table, using names found in the SHM_USR_TABLES_ENUM.PUBLICATION_TABLE formatter. index_location table: index_loc_name - required, the name of index_location record index_id_name - name of index to use for this record, using names found in the SHM_USR_TABLES_ENUM.INDEX_TABLE formatter pub_code - reference to the pub_code column in the publication table, using names found in the SHM_USR_TABLES_ENUM.PUBLICATION_TABLE formatter. pwr_product_name - reference to the pwr_product_header table, using names found in the SHM_USR_TABLES_ENUM.PWR_PRODUCT_TABLE formatter. external_system_id - free-form text column referring to user-defined external system IDs for this record. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- idx_loc_table - Table , contains one row and three columns, each of type COL_TYPE_ENUM.COL_TABLE.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED - if all tables were imported successfully, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE - if system determined that there is a problem with the imported data, such as missing data, etc. or other error returned from the database during the actual database save process.

**Throws**
- OException

**AvsFunction:** REF_ImportIndexLocationDataFromTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, sub_table; table = Table.tableNew("my_import_table"); // Load table from the database with publication, ref_source, and index_location table data if (Ref.exportIndexLocationDataToTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } sub_table = table.getTable("publication", 1); if (sub_table != Util.NULL_TABLE && sub_table.getNumRows() > 0){ // as an example, change the name of the first publication record. sub_table.setString("pub_code", 1, ""); } if (Ref.importIndexLocationDataFromTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // save the changes back into the database Util.exitFail(); } // the sub_tables will be destroyed by this function as well. table.destroy(); Util.exitSucceed(); } }

### `importIndexLocationDataFromFile`

```java
public static int importIndexLocationDataFromFile(java.lang.String filename) throws OException
```

Imports Index Location related table data into Endur from a file. GUI Equivalent: Admin Manager -> Energy Administration tab -> Index Location -> menu: File | Import The file should be in the format of the file exported by the function exportIndexLocationDataToFile . Typically a user will create the file by calling exportIndexLocationDataToFile or by using the Index Location Setup screen's Export function, which creates the same file. The file is typically updated by the user or exported from another database. Then the data is imported into a target database. The columns that reference formatter names must contain names of existing data in the target database. This means, for example, when importing indexes in the index_location table, the index names referenced must already exist in the target database before the import will succeed. The table idx_loc_table should contain the following three columns, each of type COL_TYPE_ENUM.COL_TABLE: publication - data to fill the publication database table ref_source - data to fill the ref_source database table index_location - data to fill the index_location database table Each of the subtables should contain the following columns, all type COL_TYPE_ENUM.COL_STRING, some of which are required. All other columns are ignored, including ID number columns, and those created by the function exportIndexLocationDataToTable . Unless otherwide noted, the columns directly relate to the respective database table columns for each table. publication table: pub_code - required pub_name ref_source table: (note: new ref_source records are not created using this import function, only the pub_code column is updated) name - required pub_code - required, reference to the pub_code column in the publication table, using names found in the SHM_USR_TABLES_ENUM.PUBLICATION_TABLE formatter. index_location table: index_loc_name - required, the name of index_location record index_id_name - name of index to use for this record, using names found in the SHM_USR_TABLES_ENUM.INDEX_TABLE formatter pub_code - reference to the pub_code column in the publication table, using names found in the SHM_USR_TABLES_ENUM.PUBLICATION_TABLE formatter. pwr_product_name - reference to the pwr_product_header table, using names found in the SHM_USR_TABLES_ENUM.PWR_PRODUCT_TABLE formatter. external_system_id - free-form text column referring to user-defined external system IDs for this record. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - STRING , Fully qualified path name of file in CSV format.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED - if all tables were imported successfully, OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE - if system determined that there is a problem with the imported data, sucha s missing data, etc. or other error returned from the database during the actual database save process.

**Throws**
- OException

**AvsFunction:** REF_ImportIndexLocationDataFromFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.importIndexLocationDataFromFile("C:\\ab_root\\sysdir\\import\\ExportFile.csv") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `exportIndexLocationDataToTable`

```java
public static int exportIndexLocationDataToTable( Table idx_loc_table) throws OException
```

Exports Index Location related table data from Endur to a table. The table idx_loc_table will contain the following three columns, each of type COL_TYPE_ENUM.COL_TABLE: publication - data from the publication database table ref_source - data from the ref_source database table index_location - data from the index_location database table Each of the subtables will contain the following columns, all type COL_TYPE_ENUM.COL_STRING. Also, ID numbers are provided, for the users convenience only. If these tables are used to import into this or another database, then the ID number columns, user_id, and last_update columns are ignored. This system will regenerate these data items in the target database. In the case where a unique name matches in the target database, then the existing ID number will be used, effectively updating that existing record. Some columns are added by the export process, mostly name columns. These are noted as such. publication table: pub_id pub_code pub_name personnel_id personnel_id_name - added by export process last_update ref_source table: id_number name pub_id pub_code - added by export process, note that this is the only column used by the index_location import process date_sequence_id date_sequence_id_name - added by export process projection_method_id projection_method_id_name - added by export process personnel_id personnel_id_name - added by export process active active_name - added by export process last_update index_location table: index_loc_id index_loc_name index_id index_id_name - added by export process pwr_product pwr_product_name - added by export process pub_id pub_code - added by export process personnel_id personnel_id_name - added by export process last_update external_system_id MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- idx_loc_table - Table , will contain one row and three columns, each of type COL_TYPE_ENUM.COL_TABLE.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED - if all tables were exported successfully, or other error returned from the database during the actual database load process.

**Throws**
- OException

**AvsFunction:** REF_ExportIndexLocationDataToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, sub_table; table = Table.tableNew ("my_import_table"); // Load table from the database with publication, ref_source, and index_location table data if (Ref.exportIndexLocationDataToTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } sub_table = table.getTable("publication", 1); if (sub_table != Util.NULL_TABLE && sub_table.getNumRows() > 0){ // as an example, change the name of the first publication record. sub_table.setString("pub_code", 1, ""); } if (Ref.importIndexLocationDataFromTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // save the changes back into the database Util.exitFail(); } // the sub_tables will be destroyed by this function as well. table.destroy(); Util.exitSucceed(); } }

### `exportIndexLocationDataToFile`

```java
public static int exportIndexLocationDataToFile(java.lang.String filename) throws OException
```

Exports Index Location related table data from Endur to a file. GUI Equivalent: Admin Manager -> Energy Administration tab -> Index Location -> menu: File | Export The file will contain sections for each of the three index_location related tables: publication - data from the publication database table ref_source - data from the ref_source database table index_location - data from the index_location database table Each section will contain an HDR row that defines the name of each column for each table, and then zero or more REC rows that specifiy the data in each column. Note that ID numbers are provided for the users convenience only. If the CSV file is used to import into this or another database, then the ID number columns, user_id, and last_update columns are ignored. The target system will regenerate these data items in the target database. In the case where a unique name matches in the target database, then the existing ID number will be used, effectively updating that existing record. Some columns are added by the export process, mostly name columns. These are noted as such. publication table: pub_id pub_code pub_name personnel_id personnel_id_name - added by export process last_update ref_source table: id_number name pub_id pub_code - added by export process, note that this is the only column used by the index_location import process date_sequence_id date_sequence_id_name - added by export process projection_method_id projection_method_id_name - added by export process personnel_id personnel_id_name - added by export process active active_name - added by export process last_update index_location table: index_loc_id index_loc_name index_id index_id_name - added by export process pwr_product pwr_product_name - added by export process pub_id pub_code - added by export process personnel_id personnel_id_name - added by export process last_update external_system_id MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - STRING , Fully qualified path name of file that will be created in CSV format.

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED - if all tables were exported successfully, or other error returned from the database during the actual database load process.

**Throws**
- OException

**AvsFunction:** REF_ExportIndexLocationDataToFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.exportIndexLocationDataToFile ("C:\\ab_root\\sysdir\\import\\ExportFile.csv") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }

### `benchmarkCreateDefinition`

```java
public static int benchmarkCreateDefinition( Table intable) throws OException
```

The function creates a new benchmark definition by using information from the input table. Security: ADMIN_MGR_SAVE_BENCHMARK_DEF (3008) GUI: The "Benchmark Definition" window, available from the ALM. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- intable - The argument intable provides information for a new benchmark definition.

**Returns:** If successful, returns a table which contains the retrieved data. Otherwise, a null table is returned.

**Throws**
- OException

**AvsFunction:** BENCHMARK_CreateDefinition

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table chl, ins, table; table = Table.tableNew("Benchmark Definition"); table.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); table.addCol("benchmark_definition", COL_TYPE_ENUM.COL_STRING); table.addCol("benchmark_status", COL_TYPE_ENUM.COL_INT); table.addCol("security_group", COL_TYPE_ENUM.COL_INT); table.addCol("description", COL_TYPE_ENUM.COL_STRING); table.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); table.addCol("rebalance_method_id", COL_TYPE_ENUM.COL_INT); table.addCol("dynamic_flag", COL_TYPE_ENUM.COL_INT); table.addCol("benchmark_instruments", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark_children", COL_TYPE_ENUM.COL_TABLE); table.addRow(); table.setInt(1, 1, 0); // must be 0, creating new one table.setString(2, 1, "New BMK - from script func"); table.setInt(3, 1, 1); table.setInt(4, 1, 20001); table.setString(5, 1, "to test script func"); table.setInt(6, 1, 20032); table.setInt(7, 1, 20003); table.setInt(8, 1, 1); ins = Table.tableNew("benchmark_instruments"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ins.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE); ins.addNumRows( 2); ins.setInt(1, 1, 28001); ins.setDouble(2, 1, 0.6); ins.setInt(1, 2, 28002); ins.setDouble(2, 2, 0.6); table.setTable(9, 1, ins); chl = Table.tableNew("benchmark_children"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); chl.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE); chl.addNumRows(2); chl.setInt(1, 1, 20001); chl.setDouble(2, 1, 0.4); chl.setInt(1, 2, 20002); chl.setDouble(2, 2, 0.4); table.setTable(10, 1, chl); Ref.benchmarkCreateDefinition(table); table.destroy(); } }

### `benchmarkDeleteDefinition`

```java
public static int benchmarkDeleteDefinition(int benchmark_id) throws OException
```

The function deletes benchmark definitions from database tables by benchmark id. Security: ADMIN_MGR_SAVE_BENCHMARK_DEF (3008) GUI: The "Benchmark Definition" window (available from within the ALM). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id - The argument benchmark_id is an existing benchmark definition ID.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** BENCHMARK_DeleteDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Ref.benchmarkDeleteDefinition(20019); } }

### `benchmarkRetrieveDefinition`

```java
public static Table benchmarkRetrieveDefinition(int benchmark_id) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id -

**Throws**
- OException

**AvsFunction:** BENCHMARK_RetrieveDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Ref.benchmarkRetrieveDefinition(20016); table.viewTable(); } }

### `benchmarkRetrieveDefinition`

```java
public static Table benchmarkRetrieveDefinition(int benchmark_id, int request_date) throws OException
```

The function retrieves benchmark definition data by id. GUI: The "Benchmark Definition" window, available from ALM. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id - The benchmark_id argument is an existing benchmark definition id.
- request_date -

**Returns:** If successful, returns a table which contains the retrieved data. Otherwise, a null table is returned.

**Throws**
- OException

**AvsFunction:** BENCHMARK_RetrieveDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int request_date = 0; table = Ref.benchmarkRetrieveDefinition(20016, request_date); table.viewTable(); } }

### `benchmarkAddComponent`

```java
public static int benchmarkAddComponent(int benchmark_id, Table intable) throws OException
```

The function adds instrument-level component or benchmark-level components (or both) to an existing benchmark definition. Security: ADMIN_MGR_SAVE_BENCHMARK_DEF (3008) GUI: The "Benchmark Definition" window (available from within the ALM). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id - an existing benchmark definition id.
- intable - contains instrument-level and benchmark-level component data.

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** BENCHMARK_AddComponent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table chl, ins, table; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT ); ins.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE ); ins.addNumRows(2); ins.setInt(1, 1, 20888); ins.setDouble(2, 1, 0.01); ins.setInt(1, 2, 21888); ins.setDouble(2, 2, 0.01); chl = Table.tableNew("benchmark"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT ); chl.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE ); chl.addNumRows(2); chl.setInt(1, 1, 20016); chl.setDouble(2, 1, 0.01); chl.setInt(1, 2, 20017); chl.setDouble(2, 2, 0.01); table.setTable(1,1,ins); table.setTable(2,1,chl); Ref.benchmarkAddComponent(20020, table); table.destroy(); } }

### `benchmarkUpdateComponent`

```java
public static int benchmarkUpdateComponent(int benchmark_id, Table intable) throws OException
```

The function updates weighting values for existing instrument-level or benchmark-level components of the benchmark definition. Security: ADMIN_MGR_SAVE_BENCHMARK_DEF (3008) GUI: The "Benchmark Definition" window (available from within the ALM). MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id - There are two arguments. The first one benchmark_id (int) is an existing benchmark definition id. The second one intable (Table) contains the component ids and weighting values to update.
- intable -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** BENCHMARK_UpdateComponent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, ins, chl; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ins.addCol("weighting_value", COL_TYPE_ENUM.COL_DOUBLE); ins.addNumRows(2); ins.setInt(1, 1, 20002); ins.setDouble(2, 1, 0.05555); ins.setInt(1, 2, 20012); ins.setDouble(2, 2, 0.05555); chl = Table.tableNew("benchmark"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); chl.addCol("weighting_value", COL_TYPE_ENUM.COL_DOUBLE); chl.addNumRows(1); chl.setInt(1, 1, 20001); chl.setDouble(2, 1, 0.05555); table.setTable(1, 1, ins); table.setTable(2, 1, chl); Ref.benchmarkUpdateComponent(20002, table); table.destroy(); } }

### `benchmarkDeleteComponent`

```java
public static int benchmarkDeleteComponent(int benchmark_id, Table intable) throws OException
```

The function deletes instrument level or benchmark level components from database tables for the existing benchmark definition. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- benchmark_id - There are two arguments. The first one benchmark_id (int) is an existing benchmark definition id. The second one intable (Table) contains the component ids to delete.
- intable -

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** BENCHMARK_DeleteComponent

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ins, table; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT ); ins.addNumRows(2); ins.setInt(1, 1, 20011); ins.setInt(1, 2, 20021); table.setTable(1, 1, ins); Ref.benchmarkDeleteComponent(20001, table); table.destroy(); } }

### `createMeasurementDataImportTable`

```java
public static Table createMeasurementDataImportTable(java.lang.String table_name) throws OException
```

Creates and returns a table that can be populated with meter measurement data and then imported into the system by passing it as an argument to ' importMeasurementDataFromTable '. This function will not manipulate any of it's arguments. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table_name - The name that will be given to the created table. This name will only be used when printing messages to the error log.

**Returns:** On success, this function will return a table that can be populated with meter measurement data. On failure, this function will return NULL.

**Throws**
- OException

**AvsFunction:** REF_CreateMeasurementDataImportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String filename = ""; int errors = 0; // Create the meter measurement data import table. table = Ref.createMeasurementDataImportTable(filename); // Populate the table with meter measurement data. // populate_measurement_table_from_file(table, filename); // Import the meter measurement data. if(Ref.importMeasurementDataFromTable(table) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }

### `importMeasurementDataFromTable`

```java
public static int importMeasurementDataFromTable( Table table) throws OException
```

Given a table of meter measurement data, the function will process the data and import it into the system. This function will not manipulate any of it's arguments. Errors that occur during the execution of this function are sent to the Error Log. Security: Access to the following security objects is required: 43009: GAS_SCHED_MANAGE_MEASUREMENT_QUANTITIES 43010: GAS_SCHED_MANAGE_MEASUREMENT_QUANTITIES_SAVE 43011: GAS_SCHED_MANAGE_MEASUREMENT_FREEZE GUI: The 'Measurement Data Maintenance' gui can also be used to add meter measurement data to the system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - A table of meter measurement data that is to be imported. The table must have the same format as the one created by calling createMeasurementDataImportTable .

**Returns:** On success, this function returns TRUE. On failure, this function returns FALSE.

**Throws**
- OException

**AvsFunction:** REF_ImportMeasurementDataFromTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String filename = ""; int errors = 0; // Create the meter measurement data import table. table = Ref.createMeasurementDataImportTable(filename); // Populate the table with meter measurement data. // populate_measurement_table_from_file(table, filename); // Import the meter measurement data. if (Ref.importMeasurementDataFromTable(table) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }

### `importMeasurementDataFromFile`

```java
public static int importMeasurementDataFromFile(java.lang.String filename) throws OException
```

Given the name of a file that contains meter measurement data in a specified format, this function will process the data and import it into the system. This function will not manipulate any of its arguments. Errors that occur during the execution of this function are sent to the Error Log. Security: Access to the following security objects is required: 43009: GAS_SCHED_MANAGE_MEASUREMENT_QUANTITIES 43010: GAS_SCHED_MANAGE_MEASUREMENT_QUANTITIES_SAVE 43011: GAS_SCHED_MANAGE_MEASUREMENT_FREEZE GUI: The 'Measurement Data Maintenance' gui can also be used to add meter measurement data to the system. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The name of a file that contains the meter measurement data that is to be imported. The file must have comma-separated values with the following columns: 1. Pipeline (Integer): Internal pipeline id #. 2. Gas Day (Datetime) 3. Quantity Type (String): "A" - Actual, "E" - Estimated 4. Meter Number (String) 5. Energy Qty (Double) 6. Volumetric Qty (Double) 7. Pressure Base (Double) 8. BTU Factor (Double): Optional

**Returns:** On success, this function returns TRUE. On failure, this function returns FALSE.

**Throws**
- OException

**AvsFunction:** REF_ImportMeasurementDataFromFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename; int errors = 0; filename = "C:\\TEMP\\measurementdata.csv"; // Import the meter measurement data. if (Ref.importMeasurementDataFromFile(filename) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }

### `exportPricingModelDefinitions`

```java
public static int exportPricingModelDefinitions( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportPricingModelDefinitions(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelDefinitions`

```java
public static int exportPricingModelDefinitions( Table file_name, Table model_ids) throws OException
```

Exports user-defined pricing model definitions to a file. GUI: Admin Mgr ==> Static Data ==> Pricing Models ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- model_ids -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, model_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportPricingModelDefinitions(files, model_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelDefinitions`

```java
public static int exportPricingModelDefinitions(java.lang.String config) throws OException
```

Exports User-defined pricing model definitions. GUI: AdminMgr==>Static Data==>Pricing Models==>Export one-column table containing file name to export to optional list of user-defined pricing models to export. Omitting this list implies exporting all user-defined pricing models. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelDefinitionsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportPricingModelDefinitions("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `importPricingModelDefinitions`

```java
public static int importPricingModelDefinitions( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelDefinitions(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelDefinitions`

```java
public static int importPricingModelDefinitions( Table file_names, int replace) throws OException
```

Imports user-defined pricing model definitions. The format of the file can be retrieved by executing the export functions. Security Privilege 22041 (STATIC_DATA_SAVE_PRICING_MODEL) required to save imported definitions GUI: Admin Mgr ==> Static Data ==> Pricing Models ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelDefinitions(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelDefinitions`

```java
public static int importPricingModelDefinitions(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelDefinitionsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelDefinitions("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelDefinitions`

```java
public static int importPricingModelDefinitions(java.lang.String config, int replace) throws OException
```

Imports User-defined pricing model definitions from a file. The format of the file can be retrieved by executing the export functions. Security: Security Privilege 22041 (STATIC_DATA_SAVE_PRICING_MODEL) is required to save imported definitions. GUI: AdminMgr==>Static Data==>Pricing Models==>Import one-column table containing file names to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing definitions should be replaced with imported version

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelDefinitionsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelDefinitions("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportPricingModelAttributes`

```java
public static int exportPricingModelAttributes( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelAttributes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelAttributes`

```java
public static int exportPricingModelAttributes( Table file_name, Table attribute_ids) throws OException
```

Exports user-defined pricing model attribute types to a file. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Attribute Types ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- attribute_ids -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, attribute_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelAttributes(files, attribute_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelAttributes`

```java
public static int exportPricingModelAttributes(java.lang.String config) throws OException
```

Exports user-defined pricing model attribute definitions. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Attribute Types ==> Export name of file to export to optional table of attribute ids to export. If no table is specified, all attributes are exported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.exportPricingModelAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `importPricingModelAttributes`

```java
public static int importPricingModelAttributes( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelAttributes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelAttributes`

```java
public static int importPricingModelAttributes( Table file_names, int replace) throws OException
```

Imports user-defined pricing model attribute types from a file. The format of the file can be retrieved by executing the export functions. Requires Security Privilege 2708 (ADMIN_MGR_SAVE_CFG_PRC_MODEL_ATTR) to save imported attribute definitions. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Attribute Types ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelAttributes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelAttributes`

```java
public static int importPricingModelAttributes(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.importPricingModelAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelAttributes`

```java
public static int importPricingModelAttributes(java.lang.String config, int replace) throws OException
```

Imports user-defined pricing model attribute definitions. The format of the file can be retrieved by executing the export functions. Security: Requires Security Privilege 2708 (ADMIN_MGR_SAVE_CFG_PRC_MODEL_ATTR) to save imported attribute definitions GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Attribute Types ==> Import list of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing attribute definitions should be replaced

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.importPricingModelAttributes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportPricingModelConfigurations`

```java
public static int exportPricingModelConfigurations( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table files; int ret; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelConfigurations(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelConfigurations`

```java
public static int exportPricingModelConfigurations( Table file_name, Table model_ids) throws OException
```

Exports pricing model configurations. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Configuration ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- model_ids -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table files, model_ids = Util.NULL_TABLE; int ret; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelConfigurations(files, model_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportPricingModelConfigurations`

```java
public static int exportPricingModelConfigurations(java.lang.String config) throws OException
```

Exports pricing model configurations to a file. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Configuration ==> Export name of file to export to optional table of pricing model ids whose configurations are to be exported. If this table is not specified, configurations for all pricing models (which have a configuration) are exported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportPricingModelConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportPricingModelConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `importPricingModelConfigurations`

```java
public static int importPricingModelConfigurations( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString( 1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelConfigurations(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelConfigurations`

```java
public static int importPricingModelConfigurations( Table file_names, int replace) throws OException
```

Imports pricing model configurations. The format of the file can be retrieved by executing the export functions. Requires Security Privilege 2708 (ADMIN_MGR_SAVE_CFG_PRC_MODEL_ATTR) to save imported pricing model configurations. GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Configuration ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelConfigurations(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelConfigurations`

```java
public static int importPricingModelConfigurations(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importPricingModelConfigurations`

```java
public static int importPricingModelConfigurations(java.lang.String config, int replace) throws OException
```

Imports pricing model configurations from a file. The format of the file can be retrieved by executing the export functions. Security: Requires Security Privilege 2708 (ADMIN_MGR_SAVE_CFG_PRC_MODEL_ATTR) to save imported pricing model configurations GUI: Admin Mgr ==> Data Model Extension ==> Pricing Model Configuration ==> Import list of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing pricing model configurations should be replaced with imported values

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportPricingModelConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelConfigurations("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportSimulationResultAttributes`

```java
public static int exportSimulationResultAttributes( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportSimulationResultAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimulationResultAttributes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportSimulationResultAttributes`

```java
public static int exportSimulationResultAttributes( Table file_name, Table attribute_ids) throws OException
```

Exports user-defined simulation result attribute types. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Attribute Types ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- attribute_ids -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportSimulationResultAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, attribute_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimulationResultAttributes(files, attribute_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportSimulationResultAttributes`

```java
public static int exportSimulationResultAttributes(java.lang.String config) throws OException
```

Exports user-defined simulation result attribute types. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Attribute Types ==> Export file to export to list of attribute type ids to export. If this table is not specified, all user-result attribute types are exported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportSimulationResultAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportSimResultAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `importSimulationResultAttributes`

```java
public static int importSimulationResultAttributes( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportSimulationResultAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimulationResultAttributes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimulationResultAttributes`

```java
public static int importSimulationResultAttributes( Table file_names, int replace) throws OException
```

Imports user-defined simulation result attribute types. The format of the file can be retrieved by executing the export functions. Requires Security Privilege 2959 (ADMIN_MGR_CFG_SIM_RESULT_ATTR) to save imported simulation result attribute types. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Attribute Types ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportSimulationResultAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimulationResultAttributes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimulationResultAttributes`

```java
public static int importSimulationResultAttributes(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportSimulationResultAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimulationResultAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimulationResultAttributes`

```java
public static int importSimulationResultAttributes(java.lang.String config, int replace) throws OException
```

Imports user-defined simulation result attribute types. The format of the file can be retrieved by executing the export functions. Security: Requires Security Privilege 2959 (ADMIN_MGR_CFG_SIM_RESULT_ATTR) to save imported simulation result attribute types. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Attribute Types ==> Import list of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating if existing attribute definitions should be replaced with imported versions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportSimulationResultAttributesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimulationResultAttributes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportUserDefinedSimResults`

```java
public static int exportUserDefinedSimResults( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedSimResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedSimResults(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportUserDefinedSimResults`

```java
public static int exportUserDefinedSimResults( Table file_name, Table user_result_types) throws OException
```

Exports user-defined simulation result definitions to a file. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Result Definitions ==> Export name of saved import/export configuration. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- user_result_types -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedSimResults

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportUserDefinedSimResults("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `exportUserDefinedSimResults`

```java
public static int exportUserDefinedSimResults(java.lang.String config) throws OException
```

Exports user-defined simulation result definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Result Definitions ==> Export file to export to list of user-defined simulation results to export. If this table is not specified, all user-defined simulation result definitions are exported. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedSimResultsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, user_result_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedSimResults(files, user_result_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `importUserDefinedSimResults`

```java
public static int importUserDefinedSimResults( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedSimResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedSimResults(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedSimResults`

```java
public static int importUserDefinedSimResults( Table file_names, int replace) throws OException
```

Imports user-defined simulation result definitions. The format of the file can be retrieved by executing the export functions. Requires Security Privilege 22074 (STATIC_DATA_SAVE_USER_DEFINED_RESULT) is required to save imported user-defined result definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Result Definitions ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with an imported one.

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedSimResults

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedSimResults(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedSimResults`

```java
public static int importUserDefinedSimResults(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedSimResultsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedSimResults("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedSimResults`

```java
public static int importUserDefinedSimResults(java.lang.String config, int replace) throws OException
```

Imports user-defined simulation result definitions. The format of the file can be retrieved by executing the export functions. Security: Security Privilege 22074 (STATIC_DATA_SAVE_USER_DEFINED_RESULT) is required to save imported user-defined result definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Result Definitions ==> Import list of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing user-defined result definitions should be replaced by imported versions

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedSimResultsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedSimResults("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportSimResultConfigurations`

```java
public static int exportSimResultConfigurations( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportSimResultConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimResultConfigurations(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportSimResultConfigurations`

```java
public static int exportSimResultConfigurations( Table file_name, Table result_types) throws OException
```

Exports simulation result configurations to file. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Configuration ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- result_types -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportSimResultConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, result_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimResultConfigurations(files, result_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportSimResultConfigurations`

```java
public static int exportSimResultConfigurations(java.lang.String config) throws OException
```

Exports simulation result configurations. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Configuration ==> Export file to export to list of simulation results whose configurations should be exported. If this table is omitted, all simulation result configurations are exported MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportSimResultConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportSimResultConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `importSimResultConfigurations`

```java
public static int importSimResultConfigurations( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportSimResultConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimResultConfigurations(files); if(ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimResultConfigurations`

```java
public static int importSimResultConfigurations( Table file_names, int replace) throws OException
```

Imports simulation result configurations. The format of the file can be retrieved by executing the export functions. Requires Security Privilege 2959 (ADMIN_MGR_CFG_SIM_RESULT_ATTR) to save imported simulation result configurations. GUI equivalent = Admin Mgr -> Data Model Extension -> Simulation Result Configuration -> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced with imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportSimResultConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimResultConfigurations(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimResultConfigurations`

```java
public static int importSimResultConfigurations(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportSimResultConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimResultConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importSimResultConfigurations`

```java
public static int importSimResultConfigurations(java.lang.String config, int replace) throws OException
```

Imports simulation result configurations from a file. The format of the file can be retrieved by executing the export functions. Security: Requires Security Privilege 2959 (ADMIN_MGR_CFG_SIM_RESULT_ATTR) to save imported simulation result configurations. GUI: Admin Mgr ==> Data Model Extension ==> Simulation Result Configuration ==> Import list of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing simulation result configurations should be replaced by imported ones

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportSimResultConfigurationsForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimResultConfigurations("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `exportUserDefinedInsTypes`

```java
public static int exportUserDefinedInsTypes( Table file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedInsTypes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedInsTypes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `exportUserDefinedInsTypes`

```java
public static int exportUserDefinedInsTypes( Table file_name, Table user_ins_types) throws OException
```

Exports User-Defined Instrument Type Definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Instrument Types ==> Export name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name -
- user_ins_types -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedInsTypes

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportUserDefinedInsTypes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }

### `exportUserDefinedInsTypes`

```java
public static int exportUserDefinedInsTypes(java.lang.String config) throws OException
```

Exports User-Defined Instrument Type Definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Instrument Types ==> Export Name of file to export to. Optional list of user-defined instrument type ids to export. If this table is omitted, all user-defined instrument types are exported MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ExportUserDefinedInsTypesForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, user_ins_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedInsTypes(files, user_ins_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }

### `importUserDefinedInsTypes`

```java
public static int importUserDefinedInsTypes( Table file_names) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedInsTypes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedInsTypes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedInsTypes`

```java
public static int importUserDefinedInsTypes( Table file_names, int replace) throws OException
```

Imports User-Defined Instrument Type Definitions from a file. The format of the file can be retrieved by executing the export functions. Security: Security Privilege 2715 (ADMIN_MGR_SAVE_USER_INS_TYPE) is required to save the imported definitions GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Instrument Types ==> Import name of saved import/export configuration MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_names -
- replace - flag indicating whether existing definitions should be replaced

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedInsTypes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedInsTypes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedInsTypes`

```java
public static int importUserDefinedInsTypes(java.lang.String config) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedInsTypesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedInsTypes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `importUserDefinedInsTypes`

```java
public static int importUserDefinedInsTypes(java.lang.String config, int replace) throws OException
```

Imports User-Defined Instrument Type Definitions. The format of the file can be retrieved by executing the export functions. Security Privilege 2715 (ADMIN_MGR_SAVE_USER_INS_TYPE) is required to save the imported definitions. GUI: Admin Mgr ==> Data Model Extension ==> User-Defined Instrument Types ==> Import List of files to import from MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -
- replace - flag indicating whether existing definitions should be replaced

**Returns:** 1 on success 0 on failure

**Throws**
- OException

**AvsFunction:** REF_ImportUserDefinedInsTypesForConfig

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedInsTypes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }

### `userDATAWORKSHEETViewTransaction`

```java
@Deprecated public static int userDATAWORKSHEETViewTransaction( Table table, int tran_num) throws OException
```

Deprecated.

**Parameters**
- table - Table , Table of data.
- tran_num - int , A transaction number.

**Returns:** On success it returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED. On failure it returns OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE.

**Throws**
- OException

**AvsFunction:** USER_DATA_WORKSHEET_ViewTransaction

**Example:** Deprecated function see description for details

### `isOptionInsType`

```java
public static int isOptionInsType(int ins_type) throws OException
```

This function takes in an instrument type ID number and returns TRUE if the instrument is an option and returns FALSE otherwise. Before this function was available the only way to determine if an instrument was an option was to inner join to the ins_option database table by ins_num. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - instrument type ID number - integer

**Returns:** TRUE if the instrument is an option FALSE if the instrument is not an option

**Throws**
- OException

**AvsFunction:** REF_IsOptionInsType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_ins_type, int_is_option; String str_test; int_ins_type = INS_TYPE_ENUM.power_opt_cap_call_hourly.toInt(); int_is_option = Ref.isOptionInsType(int_ins_type); str_test = "\nInstrument '" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, INS_TYPE_ENUM.power_opt_cap_call_hourly.toInt()) + "' is "; if (int_is_option == 1){ str_test = str_test + "an option instrument"; } else { str_test = str_test + "not an option instrument"; } OConsole.oprint(str_test); } }

### `settleINSTSaveEventSettle`

```java
@Deprecated public static int settleINSTSaveEventSettle(int event_num, int int_settle_id, int ext_settle_id) throws OException
```

Deprecated.

**Parameters**
- event_num - event number
- int_settle_id - internal settlement id
- ext_settle_id - external settlement id

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_INST_save_event_settle_Deprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle ssql = null; // Event Number, Internal Settle Id, External Settle Id retval = Ref.settleINSTSaveEventSettle(39011, 20002, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "SETTLE_INST_save_settle failed"); Util.exitFail(); } else { Util.exitSucceed(); } } }

### `settleSPLIT`

```java
@Deprecated public static int settleSPLIT(int event_num, Table new_events) throws OException
```

Deprecated.

**Parameters**
- event_num - event number
- new_events - table contains new events

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_SPLIT_Deprecated

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; int num_deals, tran_num, gold_delivery_type, settle_id, retval = 0, gold_currency, numrows, event_num, worked; String what_string, where_string, from_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable("Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num = "); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string, where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++){ if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt(1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle(event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }

### `settleSPLITInitTable`

```java
public static void settleSPLITInitTable( Table new_events) throws OException
```

Initializes the table for use with settleSPLIT (). After calling this function, do the follows: 1. Add rows to the new_events table, the number of rows is the number of events that you want to split, 2. populate new event data into rows. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_events - an empty table, in which the new events will be filled.

**Throws**
- OException

**AvsFunction:** SETTLE_SPLIT_InitTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, num_deals, gold_delivery_type, settle_id, gold_currency, numrows, retval = 0, event_num, worked; Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; String what_string, from_string, where_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable( "Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num ="); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string , where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string,"ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++) { if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt( 1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle( event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }

### `loadAllRefLists`

```java
public static Table loadAllRefLists() throws OException
```

Loads the contents of all the reference tables (i.e. lookup tables) in the database into tables in memory and returns a pointer to a table that contains a list of pointers to those tables. MINIMUM_SYSTEM_VERSION: V82R1

**Returns:** Returns a pointer to a table with one column of type COL_TYPE_ENUM.COL_TABLE.This column contains a list of pointers to tables in memory that are copies of the system's reference tables.

**Throws**
- OException

**AvsFunction:** SCRIPT_TABLE_LoadAllRefLists

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example is an excerpt from STD_Shared_Memory_Viewer.mls. Table version_table, output, master_alias_table; int major, minor, verNum; String table_name; version_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(version_table, "major, minor", "version_number", "1=1"); major = version_table.getInt( "major", 1); minor = version_table.getInt( "minor", 1); version_table.destroy(); verNum = major * 10 + minor; output = Ref.loadAllRefLists(); master_alias_table = Table.tableNew(); if (verNum < 42){ DBaseTable.loadFromDbWithSQL(master_alias_table, "name, number", "master_alias_table", "number > -1"); } else { DBaseTable.loadFromDbWithSQL(master_alias_table, "name, id_number", "master_alias_table", "id_number > -1"); } for (int i = 0; i < output.getNumRows(); i++){ if (verNum < 42){ table_name = master_alias_table.getString("name", master_alias_table.findInt("number", i, SEARCH_ENUM.FIRST_IN_GROUP)) + ""; } else { table_name = master_alias_table.getString("name", master_alias_table.findInt("id_number", i, SEARCH_ENUM.FIRST_IN_GROUP)) + ""; } output.getTable(1, i+1).setTableName(table_name); } output.setTableTitle("Shared Memory Viewer"); output.viewTable(); output.destroy(); master_alias_table.destroy(); } }

### `settleCopyEventDataForward`

```java
public static int settleCopyEventDataForward(int deal_tracking_num, int copy_settle_amount) throws OException
```

OVERVIEW Only for deals that have been amended. Copies transaction event details forward from the transaction that was amended to the new validated transaction (e.g.. actual_amount, actual_status, document_id). WHAT IS ADDRESSED BY THIS FUNCTION When a deal goes through an "amendment" process in Findur/Endur, the Transaction Events are (in most cases) re-created. In other words, there are "new" transaction events with new event numbers and ALL NEW INFORMATION IN THE EVENT. Without this function, all relevant processing data on the old event now has no reference to the new transaction (Validated), since there is no way for the back office to track "event" information from one version of the deal to the next. In particular, there are three specific fields that are addressed by this function: - document number, - settle amount - actual amount The function updates the following tables: - outbound_document - outbound_document_history - outbound_document_event_link - outbound_payment - outbound_pymt_reconcile - ab_tran_event_settle - ab_tran_event LOGIC USED BY THIS FUNCTION The copy settle data fwd is initialized through the Ops Services manager (called from the script). The script is executed upon "validating" a transaction. First, the process looks to see if there was a prior Transaction. If so, it checks that transaction to see if there is any data that should be copied onto the "new" transaction event. The trigger to determine whether something is to be copied is as follows: 1. Is there an entry in any of the "document_num" or in the "actual_amount" fields. If so, this is a candidate for copying the data forward. 2. Look at the Event Date of the latest populated (doc_num or actual_amount) transaction event by the Event Source (table). - If there are the same number of Transaction Events existing (by source) on a date less than or equal to the latest date populated, "copy" the document number, the actual amount and, if designated by the argument, the settle amount. 3. Version and update the outbound document tables to reflect that these events are associated with the document number (outbound document event link re-association). If there is a different number of transaction events having occurred "previously" (comparing one transaction to the other), the system will not copy the data forward, as the structure of the deal has changed and it isn't possible to properly relate the data. In that instance, the relevant information is written to the console and log, indicating that the data could not be copied from one structure to the other. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- deal_tracking_num - A deal tracking number.
- copy_settle_amount - flag - 1 means the settlement amount will be copied - 0 means the settlement amount will NOT be copied

**Returns:** One (1) on success, or zero (0) or less on failure.

**Throws**
- OException

**AvsFunction:** SETTLE_CopyEventDataForward

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, ltbl_deal; int n, from_status, to_status; ltbl_deal = argt.getTable("Deal Info", 1); ltbl_deal.viewTable(); n = ltbl_deal.getNumRows(); for(int i = 1; i <= n; i++){ from_status = ltbl_deal.getInt("from_status", i); to_status = ltbl_deal.getInt("to_status", i); if (((from_status == TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()) && (to_status == TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()))|| ((from_status == TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW.toInt()) && (to_status == TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED.toInt()))){ if (Ref.settleCopyEventDataForward(ltbl_deal.getInt( "deal_tracking_num", i), 1) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccess\n"); } else { OConsole.oprint("\nFailure\n"); } } else { OConsole.oprint("\nNo Need to Copy Forward Because No Amendment Done\n"); } } } }

### `getInsClassFromToolset`

```java
public static int getInsClassFromToolset(int toolset_id) throws OException
```

This function returns the instrument class for a given toolset. The toolsets database table contains all toolset IDs which will work successfully with this function. The instrument classes for all toolsets are also in this table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- toolset_id - toolset ID number - an integer value

**Returns:** The integer representation of the toolset's instrument class on success. On failure the function will return -1. 0 = Unique 1 = Shared 2 = Perpetual

**Throws**
- OException

**AvsFunction:** toolset_id_to_ins_class

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_toolset_id, int_ins_type; String str_test_toolset, str_test_ins_type; int_toolset_id = TOOLSET_ENUM.SWAP_TOOLSET.toInt(); int_ins_type = 10005; str_test_toolset = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, int_toolset_id) + " toolset is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromToolset(int_toolset_id)); str_test_ins_type = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, int_ins_type) + " instrument is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromInsType(int_ins_type)); OConsole.oprint(str_test_toolset); OConsole.oprint(str_test_ins_type); OConsole.oprint("\n"); } }

### `getInsClassFromInsType`

```java
public static int getInsClassFromInsType(int ins_type) throws OException
```

This function returns the instrument class for a given instrument type. The valid values for this function can be found in the instruments.id_number field in the database. To see all instrument types and their associated instrument classes you must join the instruments table to the toolsets table. SELECT * FROM toolsets, instruments WHERE toolsets.id_number = instruments.toolset MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - instrument type ID number - an integer value

**Returns:** On success this function will return the integer representation of the instrument type's instrument class. On failure it will return -1 (NOT_FOUND) 0 = Unique 1 = Shared 2 = Perpetual

**Throws**
- OException

**AvsFunction:** ins_type_to_ins_class

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_toolset_id, int_ins_type; String str_test_toolset, str_test_ins_type; int_toolset_id = TOOLSET_ENUM.SWAP_TOOLSET.toInt(); int_ins_type = 10005; str_test_toolset = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, int_toolset_id) + " toolset is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromToolset(int_toolset_id)); str_test_ins_type = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, int_ins_type) + " instrument is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromInsType(int_ins_type)); OConsole.oprint(str_test_toolset); OConsole.oprint(str_test_ins_type); OConsole.oprint("\n"); } }

### `getToolsetFromInsType`

```java
public static int getToolsetFromInsType(int ins_type) throws OException
```

For a given instrument type, this function will return the toolset which them instrument is a member. The complete list of instrument types and their toolsets can be seen in the instruments database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ins_type - instrument type ID number - integer

**Returns:** The toolset ID number for the instrument or -1 on failure.

**Throws**
- OException

**AvsFunction:** ins_type_to_toolset_id

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_ins_type; String str_test; int_ins_type = 1001; str_test = "\n Instrument type '" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, int_ins_type) + "' is in the '" + Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, Ref.getToolsetFromInsType(int_ins_type)) + "' toolset"; OConsole.oprint(str_test); } }

### `getEventTypeFromDeliveryType`

```java
public static int getEventTypeFromDeliveryType(int delivery_type) throws OException
```

This function takes an event type and returns the delivery type which it is associated with. If there is no associated delivery type or the input is invalid then it will return -1. The complete list of all event types is visible in the event_type database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- delivery_type - delivery type ID number - integer

**Returns:** A delivery type ID number on success or -1 on error.

**Throws**
- OException

**AvsFunction:** delivery_type_to_event_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_event_type, int_delivery_type; String str_test_event_type, str_test_delivery_type; int_event_type = EVENT_TYPE_ENUM.EVENT_TYPE_SECURITY_FI_DELIVERY.toInt(); int_delivery_type = DELIVERY_TYPE_ENUM.DELIVERY_TYPE_GOLD.toInt(); str_test_event_type = "\nEvent type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, int_event_type) + "' is associated with delivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, Ref.getDeliveryTypeFromEventType(int_event_type)) + "'"; str_test_delivery_type = "\nDelivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, int_delivery_type) + "' is associated with event type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, Ref.getEventTypeFromDeliveryType(int_delivery_type)) + "'"; OConsole.oprint(str_test_event_type); OConsole.oprint(str_test_delivery_type); } }

### `getDeliveryTypeFromEventType`

```java
public static int getDeliveryTypeFromEventType(int event_type) throws OException
```

This function takes an event type and returns the associated delivery type. If there is no associated delivery type or the input is invalid then it will return -1. The complete list of all event types is visible in the event_type database table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- event_type - event type ID number - integer

**Returns:** A delivery type ID number on success or -1 on error.

**Throws**
- OException

**AvsFunction:** event_type_to_delivery_type

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_event_type, int_delivery_type; String str_test_event_type, str_test_delivery_type; int_event_type = EVENT_TYPE_ENUM.EVENT_TYPE_SECURITY_FI_DELIVERY.toInt(); int_delivery_type = DELIVERY_TYPE_ENUM.DELIVERY_TYPE_GOLD.toInt(); str_test_event_type = "\nEvent type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, int_event_type) + "' is associated with delivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, Ref.getDeliveryTypeFromEventType(int_event_type)) + "'"; str_test_delivery_type = "\nDelivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, int_delivery_type) + "' is associated with event type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, Ref.getEventTypeFromDeliveryType(int_delivery_type)) + "'"; OConsole.oprint(str_test_event_type); OConsole.oprint(str_test_delivery_type); } }

### `addTaxRates`

```java
public static int addTaxRates( Table tax_rates) throws OException
```

No description documented.

**Throws**
- OException

### `addTaxRates`

```java
public static int addTaxRates( Table tax_rates, int reprice_deals) throws OException
```

Adds new tax rates to the tax module configuration. ASSOCIATED_GUI_PROCESS: Reference Manager / Tax / Rates MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Parameters**
- tax_rates - TablePtr tax_rates - the table of tax rates to be added. The columns are: party_id - the tax jurisdiction rate_name - name of the rate short_name - short name of the rate rate_description - description of the rate buy_sell_id - buy/sell flag that the rate applies to (buy, sell, n/a) add_subtract_id - add/subtract flag if tax is paid or received (pay/receive) tax_type_id - the tax type (value, volume, manual) effective_start_date - effective start date of the rate (0 for beginning of time) effective_end_date - effective end date of the rate (0 for end of time) idx_unit_id - std pressure unit of measure (for volume based rates only) standard_pressure_base - std pressure (for volume based rates only) charge_rate - tax rate (for value or volumes based rates) calc_order - tax calculation order cflow_type_id - cflow type of the rate's settlements rate_comment - comment regarding the added rate
- reprice_deals - Flag indicating that all deals affected by the rate are to be repriced

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_AddTaxRates

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_rates; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_rates = Ref.createTaxRatesTable(); // fill in data for tax_rates to be added Ref.addTaxRates(tax_rates); tax_rates.destroy(); } }

### `createTaxSettlementsTable`

```java
public static Table createTaxSettlementsTable() throws OException
```

Generates a table containing the columns that need to be filled in to set a tax settlement using TRAN_SetTaxSettlements. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Tax module must be licensed.

**Returns:** Returns a table if successful; NULL otherwise.

**Throws**
- OException

**AvsFunction:** REF_CreateTaxSettlementsTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_settlements; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_settlements = Ref.createTaxSettlementsTable(); // fill in tax_settlements and call TRAN_SetTaxSettlements tax_settlements.destroy(); } }

### `createTaxRatesTable`

```java
public static Table createTaxRatesTable() throws OException
```

Generates a table containing the columns that need to be filled in to add a tax rate using REF_AddTaxRates. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Tax module must be licensed.

**Returns:** Returns a table if successful; NULL otherwise.

**Throws**
- OException

**AvsFunction:** REF_CreateTaxRatesTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_rates; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_rates = Ref.createTaxRatesTable(); // fill in tax_rates and call REF_AddTaxRates tax_rates.destroy(); } }

### `exportExtensionDefinitions`

```java
public static int exportExtensionDefinitions( Table file_name) throws OException
```

Export the User defined extensions definitions to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension Definitions tab (first tab), File -> export user definitions MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl); } }

### `exportExtensionDefinitions`

```java
public static int exportExtensionDefinitions( Table file_name, Table extension_ids) throws OException
```

Export the User defined extensions definitions to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension Definitions tab (first tab), File -> export user definitions MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.
- extension_ids - Table with the user defined extensions ids thats the user wishes to export.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionDefinitions

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl, extension_ids = Util.NULL_TABLE; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl, extension_ids); } }

### `exportExtensionDefinitions`

```java
public static int exportExtensionDefinitions(java.lang.String config) throws OException
```

Export the User defined extensions definitions to an external file, given a config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension Definitions tab (first tab), File -> export user definitions MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionDefinitionsForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export defintions with a config name. // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionsDefinitions("definitions_config"); } }

### `exportExtensionAttributes`

```java
public static int exportExtensionAttributes( Table file_name) throws OException
```

Export the User defined Attributes to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension attributes tab second tab), File -> export ext attributes MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export attributes Table file_name_tbl, extension_attributes = Util.NULL_TABLE; Table file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\attr.imp"); Ref.exportExtensionAttributes(file_name_tbl, extension_attributes); } }

### `exportExtensionAttributes`

```java
public static int exportExtensionAttributes( Table file_name, Table extension_ids) throws OException
```

Export the User defined Attributes to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension attributes tab second tab), File -> export ext attributes MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.
- extension_ids - Table with the user defined extensions ids thats the user wishes to export.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionAttributes

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export attributes Table file_name_tbl, extension_attributes = Util.NULL_TABLE; Table file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\attr.imp"); Ref.exportExtensionAttributes(file_name_tbl, extension_attributes); } }

### `exportExtensionAttributes`

```java
public static int exportExtensionAttributes(java.lang.String config) throws OException
```

Export the User defined attributes to an external file, given a config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension attributes tab second tab), File -> export ext attributes MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionAttributesForConfig

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export attributes // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionAttributes("attributes_config"); } }

### `exportExtensionConfigurations`

```java
public static int exportExtensionConfigurations( Table file_name) throws OException
```

Export the User defined attributes to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension configurations tab (third tab), File -> export ext configs MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl); } }

### `exportExtensionConfigurations`

```java
public static int exportExtensionConfigurations( Table file_name, Table extension_ids) throws OException
```

Export the User defined attributes to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension configurations tab (third tab), File -> export ext configs MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - Table of file names to export to.
- extension_ids - Table with the user defined extensions ids thats the user wishes to export

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionConfigurations

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl, extension_ids = Util.NULL_TABLE; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl, extension_ids); } }

### `exportExtensionConfigurations`

```java
public static int exportExtensionConfigurations(java.lang.String config) throws OException
```

Export the User defined attributes to an external file, given an config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension configurations tab (third tab), File -> export ext configs MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- config -

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the export.

**AvsFunction:** REF_ExportExtensionConfigurationsForConfig

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing exports // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionConfigurations("configurations_config"); } }

### `importExtensionDefinitions`

```java
public static int importExtensionDefinitions(java.lang.String config, int replace) throws OException
```

Import the User defined definitions to an external file, given a config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension definitions tab (first tab), File -> import user definitions MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege STATIC_DATA_SAVE_USER_DEFINED_EXTS_DEF to save the extension definitions.

**Parameters**
- config -
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the import.

**AvsFunction:** REF_ImportExtensionDefinitionsForConfig

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionConfigurations("configurations",1); } }

### `importExtensionDefinitions`

```java
public static int importExtensionDefinitions( Table file_names, int replace) throws OException
```

Import the User defined definitions to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension definitions tab (first tab), File -> import user definitions MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege STATIC_DATA_SAVE_USER_DEFINED_EXTS_DEF to save the extension definitions.

**Parameters**
- file_names - Table of file names
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the import.

**AvsFunction:** REF_ImportExtensionDefinitions

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\definitions.imp"); Ref.importExtensionDefinitions(tbl, 1); tbl.destroy(); } }

### `importExtensionConfigurations`

```java
public static int importExtensionConfigurations(java.lang.String config, int replace) throws OException
```

Import the User defined configurations to an external file, given a config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension configuration tab (third tab), File -> import Ext configs MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege ADMIN_MGR_CFG_USER_DEFINED_EXTS_CONFIG to save the extension configurations.

**Parameters**
- config -
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException

**AvsFunction:** REF_ImportExtensionConfigurationsForConfig

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionConfigurations("configurations", 1); } }

### `importExtensionConfigurations`

```java
public static int importExtensionConfigurations( Table file_names, int replace) throws OException
```

Import the User defined configurations to an external file, given an config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension configuration tab (third tab), File -> import Ext configs MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege ADMIN_MGR_CFG_USER_DEFINED_EXTS_CONFIG to save the extension configurations.

**Parameters**
- file_names - Table of file names.
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the import.

**AvsFunction:** REF_ImportExtensionConfigurations

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import configurations Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\configurations.imp"); Ref.importExtensionConfigurations(tbl, 1); tbl.destroy(); } }

### `importExtensionAttributes`

```java
public static int importExtensionAttributes(java.lang.String config, int replace) throws OException
```

Import the User defined attributes to an external file, given a config name. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension attributes tab (second tab), File -> import Ext Attributes MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege ADMIN_MGR_CFG_USER_DEFINED_EXTS_ATTR to save the extension attributes.

**Parameters**
- config -
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException

**AvsFunction:** REF_ImportExtensionAttributesForConfig

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import attributes // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionAttributes("attributes_config", 1); } }

### `importExtensionAttributes`

```java
public static int importExtensionAttributes( Table file_names, int replace) throws OException
```

Import the User defined attributes to an external file. ASSOCIATED_GUI_PROCESS: Openlink central -> admin manager -> Data model extensions -> Extensions brings up Extensions screen. In the extension attributes tab (second tab), File -> import Ext Attributes MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Requires security privilege ADMIN_MGR_CFG_USER_DEFINED_EXTS_ATTR to save the extension attributes.

**Parameters**
- file_names - Table of file names.
- replace - Flag to indicate, if the existing entries are to be replaced.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered during the import.

**AvsFunction:** REF_ImportExtensionAttributes

**Example:** package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import attributes Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\attributes.imp"); Ref.importExtensionAttributes(tbl, 1); tbl.destroy(); } }

### `addNewPartyGroup`

```java
@Deprecated public static int addNewPartyGroup(java.lang.String short_name, int int_ext, java.lang.String description) throws OException
```

Deprecated.

**Parameters**
- short_name - The new party group's name
- int_ext - 0 = Internal; 1 = External
- description - The new party group's description

**Returns:** OpenJVS method will throw an OException upon failure

**Throws**
- OException

**AvsFunction:** SCRIPT_ref_party_group_save_data_into_db

**Example:** package com.custom; import com.olf.openjvs.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { Ref.addNewPartyGroup("Example Party Group 1", 0, "An example of an Internal Party Group."); Ref.addNewPartyGroup("Example Party Group 2", 1, "An example of an External Party Group."); } }

### `settleINSTSaveEventSettle`

```java
public static int settleINSTSaveEventSettle(long event_num, int int_settle_id, int ext_settle_id) throws OException
```

This method saves the event level settlement instructions for a transaction. The transaction level instructions are saved using settleINSTSave. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - Event number
- int_settle_id - Internal settlement id
- ext_settle_id - External settlement id

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_INST_save_event_settle

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle ssql = null; // Event Number, Internal Settle Id, External Settle Id retval = Ref.settleINSTSaveEventSettle(39011, 20002, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "SETTLE_INST_save_settle failed"); Util.exitFail(); } else { Util.exitSucceed(); } } }

### `settleSPLIT`

```java
public static int settleSPLIT(long event_num, Table new_events) throws OException
```

Splits a cash settlement event into multiple events. Before calling this function, do the follows: 1. Call settleSPLITInitTable () first to get table structure of the new_events table, 2. Add rows to the new_events table, and 3. Populate data into that table. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- event_num - Event number
- new_events - table contains new events

**Returns:** See glossary documentation for the following enumerations: OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE -12 OLF_RETURN_CODE.OLF_RETURN_FATAL_ERROR -13 OLF_RETURN_CODE.OLF_RETURN_RETRYABLE_ERROR -14 OLF_RETURN_CODE.OLF_RETURN_SUCCEED 1

**Throws**
- OException

**AvsFunction:** SETTLE_SPLIT

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; int num_deals, tran_num, gold_delivery_type, settle_id, retval = 0, gold_currency, numrows, worked; long event_num; String what_string, where_string, from_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable("Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num = "); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string, where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++){ if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt64("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt64(1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle(event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }

### `updateTaxRates`

```java
public static int updateTaxRates( Table tax_rates) throws OException
```

No description documented.

**Throws**
- OException

### `updateTaxRates`

```java
public static int updateTaxRates( Table tax_rates, int reprice_deals) throws OException
```

Updates tax rates in the tax module configuration. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Parameters**
- tax_rates - Table of tax rates to be updated. The columns are: party_id - the tax jurisdiction rate_name - name of the rate short_name - short name of the rate rate_description - description of the rate buy_sell_id - buy/sell flag that the rate applies to (buy, sell, n/a) add_subtract_id - add/subtract flag if tax is paid or received (pay/receive) tax_type_id - the tax type (value, volume, manual) effective_start_date - effective start date of the rate (0 for beginning of time) effective_end_date - effective end date of the rate (0 for end of time) idx_unit_id - std pressure unit of measure (for volume based rates only) standard_pressure_base - std pressure (for volume based rates only) charge_rate - tax rate (for value or volumes based rates) calc_order - tax calculation order cflow_type_id - cflow type of the rate's settlements rate_comment - comment regarding the added rate tax_rate_id - key of rate row to be updated
- reprice_deals - Flag indicating that all deals affected by the rate are to be repriced

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_UpdateTaxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxUpdateRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; OConsole.oprint("Start Tax Update Rate Example.\n"); Table taxRates = GetTaxRateRow("atf test1"); ViewTaxRates("before"); taxRates.setString("rate_name", row, "atf test1changed"); taxRates.setDouble("charge_rate", row, .22); Ref.updateTaxRates(taxRates); ViewTaxRates("after"); OConsole.oprint("Tax Update Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }

### `deleteTaxRates`

```java
public static int deleteTaxRates( Table tax_ids) throws OException
```

Deletes tax rates from the tax module configuration. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Parameters**
- tax_ids - Table of tax_rate_ids to delete. Only the tax_rate_id column is used.

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_DeleteTaxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxDeleteRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1, repriceDeals = 1; OConsole.oprint("Start Tax Add Rates Example.\n"); Table taxRates = GetTaxRateRow("atf test3"); Table taxRates2 = GetTaxRateRow("atf test4"); taxRates2.copyRowAdd(1, taxRates); ViewTaxRates("before"); // the only column needed is the tax_rate_id but we have the whole row Ref.deleteTaxRates(taxRates, repriceDeals); ViewTaxRates("after"); OConsole.oprint("Tax Delete Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }

### `deleteTaxRates`

```java
public static int deleteTaxRates( Table tax_ids, int reprice_deals) throws OException
```

Deletes tax rates from the tax module configuration. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Parameters**
- tax_ids - Table of tax_rate_ids to delete. Only the tax_rate_id column is used.
- reprice_deals - Flag indicating that all deals affected by the rate are to be repriced

**Returns:** The enum value OLF_RETURN_SUCCEED is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_DeleteTaxRates

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxDeleteRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1, repriceDeals = 1; OConsole.oprint("Start Tax Delete Rates Example.\n"); Table taxRates = GetTaxRateRow("atf test3"); Table taxRates2 = GetTaxRateRow("atf test4"); taxRates2.copyRowAdd(1, taxRates); ViewTaxRates("before"); // the only column needed is the tax_rate_id but we have the whole row Ref.deleteTaxRates(taxRates, repriceDeals); ViewTaxRates("after"); OConsole.oprint("Tax Delete Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }

### `getTaxRates`

```java
public static Table getTaxRates() throws OException
```

Gets the tax rates from the tax module configuration. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Returns:** A table of tax rates is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetTaxRates

**Example:** import com.olf.openjvs.*; public class ExampleTaxGetRates implements IScript { public void execute(IContainerContext context) throws OException<name>REF_UpdateTaxRates { Table taxRates = Ref.getTaxRates(); OConsole.oprint("Start Tax Get Rates Example.\n"); taxRates.viewTable(); taxRates.destroy(); OConsole.oprint("Tax Get Rates Example finished successfully.\n"); } }

### `getTaxRates`

```java
public static Table getTaxRates( Table tax_ids) throws OException
```

Gets the tax rates from the tax module configuration. This table should be destroyed by the caller. MINIMUM_SYSTEM_VERSION: V22 SECURITY: Tax module must be licensed; Security privilege 22086 is required.

**Parameters**
- tax_ids - A table of tax_rate_id's that is used to specify the tax rate rows to return. If a null table is passed in then all tax rate rows are returned.

**Returns:** A table of tax rates is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetTaxRates

**Example:** import com.olf.openjvs.*; public class ExampleTaxGetRates implements IScript { public void execute(IContainerContext context) throws OException { Table taxRates = Ref.getTaxRates(); OConsole.oprint("Start Tax Get Rates Example.\n"); taxRates.viewTable(); taxRates.destroy(); OConsole.oprint("Tax Get Rates Example finished successfully.\n"); } }

### `getVolumeTypeName`

```java
public static java.lang.String getVolumeTypeName( VOLUME_TYPE_GROUP vtg, int volume_type_id) throws OException
```

Get the Volume Type name for the specified Volume Type Group and Volume Type id. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- vtg - Volume Type Group
- volume_type_id - Volume Type id

**Returns:** A string containing the Volume Type name is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetVolumeTypeName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetVolumeType implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetVolumeType started.\n"); String volumeTypeName = Ref.getVolumeTypeName(VOLUME_TYPE_GROUP.VTG_POWER, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); int volumeTypeId = Ref.getVolumeTypeId(VOLUME_TYPE_GROUP.VTG_GAS, volumeTypeName); OConsole.oprint("Power name for allocated(" + VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt() + "): " + volumeTypeName + ".\n"); OConsole.oprint("Gas id for " + volumeTypeName + ": " + volumeTypeId + ".\n"); OConsole.oprint("ExampleGetVolumeType finished.\n"); } }

### `getVolumeTypeId`

```java
public static int getVolumeTypeId( VOLUME_TYPE_GROUP vtg, java.lang.String volume_type_name) throws OException
```

Gets theVolume Type id corresponding to the specified Volume Type Group and Volume Type name. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- vtg - Volume Type Group
- volume_type_name - Volume Type name

**Returns:** An integer containing the Volume Type name is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetVolumeTypeId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetVolumeType implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetVolumeType started.\n"); String volumeTypeName = Ref.getVolumeTypeName(VOLUME_TYPE_GROUP.VTG_POWER, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); int volumeTypeId = Ref.getVolumeTypeId(VOLUME_TYPE_GROUP.VTG_GAS, volumeTypeName); OConsole.oprint("Power name for allocated(" + VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt() + "): " + volumeTypeName + ".\n"); OConsole.oprint("Gas id for " + volumeTypeName + ": " + volumeTypeId + ".\n"); OConsole.oprint("ExampleGetVolumeType finished.\n"); } }

### `getDailyNominatedVolumeTypeId`

```java
public static int getDailyNominatedVolumeTypeId() throws OException
```

Gets the Daily Nominated volume type ID specified in volume type table. MINIMUM_SYSTEM_VERSION: V24

**Returns:** An integer of the Daily Nominated volume type is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetDailyNominatedVolumeTypeId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetDailyNominatedVolumeTypeId implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetDailyNominatedVolumeTypeId started.\n"); int dailyNominatedVolumeTypeId = Ref.getDailyNominatedVolumeTypeId(); OConsole.oprint("Daily Nominated volume type ID : " + dailyNominatedVolumeTypeId + ".\n"); OConsole.oprint("ExampleGetDailyNominatedVolumeTypeId finished.\n"); } }

### `getUnvaluedVolumeTypeId`

```java
public static int getUnvaluedVolumeTypeId() throws OException
```

Gets the Unvalued volume type ID specified in the system wide configuation variable AB_VOLUME_TYPE_ID_RESERVED_FOR_UNVALUED. MINIMUM_SYSTEM_VERSION: V24

**Returns:** An integer of the Unvalued volume type is returned on successful completion of this function. An OException is thrown if any error is encountered.

**Throws**
- OException - An OException is thrown if any error is encountered.

**AvsFunction:** REF_GetUnvaluedVolumeTypeId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetUnvaluedVolumeTypeId implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetUnvaluedVolumeTypeId started.\n"); int unvaluedVolumeTypeId = Ref.getUnvaluedVolumeTypeId(); OConsole.oprint("Unvalued volume type ID : " + unvaluedVolumeTypeId + ".\n"); OConsole.oprint("ExampleGetUnvaluedVolumeTypeId finished.\n"); } }

## Source examples

```java
Deprecated function see description for details
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gas_phys_table, pipe_table, export_table; int retval; OConsole.oprint("************** Begin NG Import from table\n"); gas_phys_table = Table.tableNew("gas_phys_table"); gas_phys_table.addCol("gas_phys_pipelines", COL_TYPE_ENUM.COL_TABLE); gas_phys_table.addRow(); pipe_table = Table.tableNew("gas_phys_pipelines"); gas_phys_table.setTable("gas_phys_pipelines", 1, pipe_table); pipe_table.addCol("pipeline_name", COL_TYPE_ENUM.COL_STRING); pipe_table.addCol("ins_type_name", COL_TYPE_ENUM.COL_STRING); pipe_table.addCol("bunit_name", COL_TYPE_ENUM.COL_STRING); // Complete list of accepted columns for gas_phys_pipelines // pipeline_id,pipeline_name,ins_type,ins_type_name,bunit,bunit_name,lentity,lentity_name, // region_id,region_name,gisb,cashout,fuel_calc_code,fuel_calc_code_name,active, // active_start_date,active_end_date,personnel_id,personnel_name,last_update,dns_number,version_num pipe_table.addRow(); pipe_table.setString("pipeline_name", 1, "ABCD1234"); pipe_table.setString("bunit_name", 1, "NATURAL GAS"); pipe_table.setString("bunit_name", 1, "ENERGY"); // Attempt to add new pipeline. retval = Ref.importEnergyDataFromTable (gas_phys_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint ("Import operation returned was successful\n"); export_table = Table.tableNew ("export_table"); retval = Ref.exportEnergyDataToTable (export_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ export_table.viewTable(); export_table.destroy(); } }else{ OConsole.oprint ("Export operation returned was unsuccessful. Error code " + retval + "\n"); } gas_phys_table.destroy(); // pipe_table will be destroyed here. OConsole.oprint ("************** End NG Import from table\n"); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret_val; ret_val = Ref.importEnergyDataFromFile("MyImportFile.csv"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table gas_phys_table, pipe_table; int retval, num_rows; String pipe_name; OConsole.oprint("************** Begin NG Export to table\n"); gas_phys_table = Table.tableNew("gas_phys_table"); retval = Ref.exportEnergyDataToTable(gas_phys_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Export operation returned was successful\n"); pipe_table = gas_phys_table.getTable("gas_phys_pipelines", 1); if (Table.isTableValid(pipe_table) != 0){ num_rows = pipe_table.getNumRows(); if (num_rows > 0){ pipe_name = pipe_table.getString("pipeline_name", 1); OConsole.oprint("The name of the first pipeline is " + pipe_name + "\n"); } } } else { OConsole.oprint("Export operation returned was unsuccessful. Error code " + retval + "\n"); } gas_phys_table.destroy(); OConsole.oprint("************** End NG Export to table\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; OConsole.oprint("************** Begin NG Export to file\n"); retval = Ref.exportEnergyDataToFile("C:\\temp\\ng_export.csv"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("Export operation was successful.\n"); } else { OConsole.oprint("Export was not successful. Error code: " + retval + "\n"); } OConsole.oprint("************** End NG Export to file\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, sub_table; table = Table.tableNew("my_import_table"); // Load table from the database with publication, ref_source, and index_location table data if (Ref.exportIndexLocationDataToTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } sub_table = table.getTable("publication", 1); if (sub_table != Util.NULL_TABLE && sub_table.getNumRows() > 0){ // as an example, change the name of the first publication record. sub_table.setString("pub_code", 1, ""); } if (Ref.importIndexLocationDataFromTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // save the changes back into the database Util.exitFail(); } // the sub_tables will be destroyed by this function as well. table.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.importIndexLocationDataFromFile("C:\\ab_root\\sysdir\\import\\ExportFile.csv") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, sub_table; table = Table.tableNew ("my_import_table"); // Load table from the database with publication, ref_source, and index_location table data if (Ref.exportIndexLocationDataToTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } sub_table = table.getTable("publication", 1); if (sub_table != Util.NULL_TABLE && sub_table.getNumRows() > 0){ // as an example, change the name of the first publication record. sub_table.setString("pub_code", 1, ""); } if (Ref.importIndexLocationDataFromTable(table) != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // save the changes back into the database Util.exitFail(); } // the sub_tables will be destroyed by this function as well. table.destroy(); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if (Ref.exportIndexLocationDataToFile ("C:\\ab_root\\sysdir\\import\\ExportFile.csv") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitFail(); } Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table chl, ins, table; table = Table.tableNew("Benchmark Definition"); table.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); table.addCol("benchmark_definition", COL_TYPE_ENUM.COL_STRING); table.addCol("benchmark_status", COL_TYPE_ENUM.COL_INT); table.addCol("security_group", COL_TYPE_ENUM.COL_INT); table.addCol("description", COL_TYPE_ENUM.COL_STRING); table.addCol("portfolio_id", COL_TYPE_ENUM.COL_INT); table.addCol("rebalance_method_id", COL_TYPE_ENUM.COL_INT); table.addCol("dynamic_flag", COL_TYPE_ENUM.COL_INT); table.addCol("benchmark_instruments", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark_children", COL_TYPE_ENUM.COL_TABLE); table.addRow(); table.setInt(1, 1, 0); // must be 0, creating new one table.setString(2, 1, "New BMK - from script func"); table.setInt(3, 1, 1); table.setInt(4, 1, 20001); table.setString(5, 1, "to test script func"); table.setInt(6, 1, 20032); table.setInt(7, 1, 20003); table.setInt(8, 1, 1); ins = Table.tableNew("benchmark_instruments"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ins.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE); ins.addNumRows( 2); ins.setInt(1, 1, 28001); ins.setDouble(2, 1, 0.6); ins.setInt(1, 2, 28002); ins.setDouble(2, 2, 0.6); table.setTable(9, 1, ins); chl = Table.tableNew("benchmark_children"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); chl.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE); chl.addNumRows(2); chl.setInt(1, 1, 20001); chl.setDouble(2, 1, 0.4); chl.setInt(1, 2, 20002); chl.setDouble(2, 2, 0.4); table.setTable(10, 1, chl); Ref.benchmarkCreateDefinition(table); table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Ref.benchmarkDeleteDefinition(20019); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; table = Ref.benchmarkRetrieveDefinition(20016); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int request_date = 0; table = Ref.benchmarkRetrieveDefinition(20016, request_date); table.viewTable(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table chl, ins, table; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT ); ins.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE ); ins.addNumRows(2); ins.setInt(1, 1, 20888); ins.setDouble(2, 1, 0.01); ins.setInt(1, 2, 21888); ins.setDouble(2, 2, 0.01); chl = Table.tableNew("benchmark"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT ); chl.addCol("weighting", COL_TYPE_ENUM.COL_DOUBLE ); chl.addNumRows(2); chl.setInt(1, 1, 20016); chl.setDouble(2, 1, 0.01); chl.setInt(1, 2, 20017); chl.setDouble(2, 2, 0.01); table.setTable(1,1,ins); table.setTable(2,1,chl); Ref.benchmarkAddComponent(20020, table); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, ins, chl; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT); ins.addCol("weighting_value", COL_TYPE_ENUM.COL_DOUBLE); ins.addNumRows(2); ins.setInt(1, 1, 20002); ins.setDouble(2, 1, 0.05555); ins.setInt(1, 2, 20012); ins.setDouble(2, 2, 0.05555); chl = Table.tableNew("benchmark"); chl.addCol("benchmark_id", COL_TYPE_ENUM.COL_INT); chl.addCol("weighting_value", COL_TYPE_ENUM.COL_DOUBLE); chl.addNumRows(1); chl.setInt(1, 1, 20001); chl.setDouble(2, 1, 0.05555); table.setTable(1, 1, ins); table.setTable(2, 1, chl); Ref.benchmarkUpdateComponent(20002, table); table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ins, table; table = Table.tableNew("input table"); table.addCol("instrument", COL_TYPE_ENUM.COL_TABLE); table.addCol("benchmark", COL_TYPE_ENUM.COL_TABLE); table.addRow(); ins = Table.tableNew("instrument"); ins.addCol("tran_num", COL_TYPE_ENUM.COL_INT ); ins.addNumRows(2); ins.setInt(1, 1, 20011); ins.setInt(1, 2, 20021); table.setTable(1, 1, ins); Ref.benchmarkDeleteComponent(20001, table); table.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String filename = ""; int errors = 0; // Create the meter measurement data import table. table = Ref.createMeasurementDataImportTable(filename); // Populate the table with meter measurement data. // populate_measurement_table_from_file(table, filename); // Import the meter measurement data. if(Ref.importMeasurementDataFromTable(table) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String filename = ""; int errors = 0; // Create the meter measurement data import table. table = Ref.createMeasurementDataImportTable(filename); // Populate the table with meter measurement data. // populate_measurement_table_from_file(table, filename); // Import the meter measurement data. if (Ref.importMeasurementDataFromTable(table) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename; int errors = 0; filename = "C:\\TEMP\\measurementdata.csv"; // Import the meter measurement data. if (Ref.importMeasurementDataFromFile(filename) == 0){ errors++; OConsole.oprint("Meter measurement data import failed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportPricingModelDefinitions(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, model_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportPricingModelDefinitions(files, model_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportPricingModelDefinitions("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelDefinitions(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelDefinitions(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelDefinitions("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelDefinitions("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelAttributes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, attribute_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelAttributes(files, attribute_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.exportPricingModelAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelAttributes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelAttributes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.importPricingModelAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.importPricingModelAttributes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table files; int ret; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelConfigurations(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table files, model_ids = Util.NULL_TABLE; int ret; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.exportPricingModelConfigurations(files, model_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportPricingModelConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString( 1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelConfigurations(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importPricingModelConfigurations(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importPricingModelConfigurations("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimulationResultAttributes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, attribute_ids = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimulationResultAttributes(files, attribute_ids); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportSimResultAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimulationResultAttributes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimulationResultAttributes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimulationResultAttributes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimulationResultAttributes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedSimResults(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportUserDefinedSimResults("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, user_result_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedSimResults(files, user_result_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedSimResults(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedSimResults(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedSimResults("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedSimResults("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimResultConfigurations(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, result_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportSimResultConfigurations(files, result_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportSimResultConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimResultConfigurations(files); if(ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importSimResultConfigurations(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimResultConfigurations("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importSimResultConfigurations("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedInsTypes(files); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = Ref.exportUserDefinedInsTypes("saved_config"); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files, user_ins_types = Util.NULL_TABLE; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\file.imp"); ret = Ref.exportUserDefinedInsTypes(files, user_ins_types); if (ret != 0){ OConsole.oprint("Export Succeeded\n"); } else { OConsole.oprint("Export Failed\n"); } files.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedInsTypes(files); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table files; files = Table.tableNew("File Names"); files.addCol("file_name", COL_TYPE_ENUM.COL_STRING); files.addRow(); files.setString(1, 1, "c:\\tmp\\test.imp"); ret = Ref.importUserDefinedInsTypes(files, 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedInsTypes("saved_config"); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; ret = Ref.importUserDefinedInsTypes("saved_config", 1); if (ret != 0){ OConsole.oprint("Import Succeeded\n"); } else { OConsole.oprint("Import Failed\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_ins_type, int_is_option; String str_test; int_ins_type = INS_TYPE_ENUM.power_opt_cap_call_hourly.toInt(); int_is_option = Ref.isOptionInsType(int_ins_type); str_test = "\nInstrument '" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, INS_TYPE_ENUM.power_opt_cap_call_hourly.toInt()) + "' is "; if (int_is_option == 1){ str_test = str_test + "an option instrument"; } else { str_test = str_test + "not an option instrument"; } OConsole.oprint(str_test); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; SQLHandle ssql = null; // Event Number, Internal Settle Id, External Settle Id retval = Ref.settleINSTSaveEventSettle(39011, 20002, 0); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "SETTLE_INST_save_settle failed"); Util.exitFail(); } else { Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; int num_deals, tran_num, gold_delivery_type, settle_id, retval = 0, gold_currency, numrows, event_num, worked; String what_string, where_string, from_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable("Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num = "); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string, where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++){ if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt(1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle(event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int tran_num, num_deals, gold_delivery_type, settle_id, gold_currency, numrows, retval = 0, event_num, worked; Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; String what_string, from_string, where_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable( "Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num ="); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string , where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string,"ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++) { if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt( 1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle( event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //This example is an excerpt from STD_Shared_Memory_Viewer.mls. Table version_table, output, master_alias_table; int major, minor, verNum; String table_name; version_table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(version_table, "major, minor", "version_number", "1=1"); major = version_table.getInt( "major", 1); minor = version_table.getInt( "minor", 1); version_table.destroy(); verNum = major * 10 + minor; output = Ref.loadAllRefLists(); master_alias_table = Table.tableNew(); if (verNum < 42){ DBaseTable.loadFromDbWithSQL(master_alias_table, "name, number", "master_alias_table", "number > -1"); } else { DBaseTable.loadFromDbWithSQL(master_alias_table, "name, id_number", "master_alias_table", "id_number > -1"); } for (int i = 0; i < output.getNumRows(); i++){ if (verNum < 42){ table_name = master_alias_table.getString("name", master_alias_table.findInt("number", i, SEARCH_ENUM.FIRST_IN_GROUP)) + ""; } else { table_name = master_alias_table.getString("name", master_alias_table.findInt("id_number", i, SEARCH_ENUM.FIRST_IN_GROUP)) + ""; } output.getTable(1, i+1).setTableName(table_name); } output.setTableTitle("Shared Memory Viewer"); output.viewTable(); output.destroy(); master_alias_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = Util.NULL_TABLE, ltbl_deal; int n, from_status, to_status; ltbl_deal = argt.getTable("Deal Info", 1); ltbl_deal.viewTable(); n = ltbl_deal.getNumRows(); for(int i = 1; i <= n; i++){ from_status = ltbl_deal.getInt("from_status", i); to_status = ltbl_deal.getInt("to_status", i); if (((from_status == TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()) && (to_status == TRAN_STATUS_ENUM.TRAN_STATUS_VALIDATED.toInt()))|| ((from_status == TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED_NEW.toInt()) && (to_status == TRAN_STATUS_ENUM.TRAN_STATUS_AMENDED.toInt()))){ if (Ref.settleCopyEventDataForward(ltbl_deal.getInt( "deal_tracking_num", i), 1) == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nSuccess\n"); } else { OConsole.oprint("\nFailure\n"); } } else { OConsole.oprint("\nNo Need to Copy Forward Because No Amendment Done\n"); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_toolset_id, int_ins_type; String str_test_toolset, str_test_ins_type; int_toolset_id = TOOLSET_ENUM.SWAP_TOOLSET.toInt(); int_ins_type = 10005; str_test_toolset = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, int_toolset_id) + " toolset is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromToolset(int_toolset_id)); str_test_ins_type = "\n" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, int_ins_type) + " instrument is " + Ref.getName(SHM_USR_TABLES_ENUM.INS_CLASS_TABLE, Ref.getInsClassFromInsType(int_ins_type)); OConsole.oprint(str_test_toolset); OConsole.oprint(str_test_ins_type); OConsole.oprint("\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_ins_type; String str_test; int_ins_type = 1001; str_test = "\n Instrument type '" + Ref.getName(SHM_USR_TABLES_ENUM.INSTRUMENTS_TABLE, int_ins_type) + "' is in the '" + Ref.getName(SHM_USR_TABLES_ENUM.TOOLSETS_TABLE, Ref.getToolsetFromInsType(int_ins_type)) + "' toolset"; OConsole.oprint(str_test); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int int_event_type, int_delivery_type; String str_test_event_type, str_test_delivery_type; int_event_type = EVENT_TYPE_ENUM.EVENT_TYPE_SECURITY_FI_DELIVERY.toInt(); int_delivery_type = DELIVERY_TYPE_ENUM.DELIVERY_TYPE_GOLD.toInt(); str_test_event_type = "\nEvent type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, int_event_type) + "' is associated with delivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, Ref.getDeliveryTypeFromEventType(int_event_type)) + "'"; str_test_delivery_type = "\nDelivery type '" + Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, int_delivery_type) + "' is associated with event type '" + Ref.getName(SHM_USR_TABLES_ENUM.EVENT_TYPE_TABLE, Ref.getEventTypeFromDeliveryType(int_delivery_type)) + "'"; OConsole.oprint(str_test_event_type); OConsole.oprint(str_test_delivery_type); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_rates; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_rates = Ref.createTaxRatesTable(); // fill in data for tax_rates to be added Ref.addTaxRates(tax_rates); tax_rates.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_settlements; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_settlements = Ref.createTaxSettlementsTable(); // fill in tax_settlements and call TRAN_SetTaxSettlements tax_settlements.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt, returnt, tax_rates; argt = context.getArgumentsTable(); returnt = context.getReturnTable(); tax_rates = Ref.createTaxRatesTable(); // fill in tax_rates and call REF_AddTaxRates tax_rates.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table file_name_tbl, extension_ids = Util.NULL_TABLE; // testing export configurations file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\configurations.imp"); Ref.exportExtensionConfigurations(file_name_tbl, extension_ids); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export defintions with a config name. // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionsDefinitions("definitions_config"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export attributes Table file_name_tbl, extension_attributes = Util.NULL_TABLE; Table file_name_tbl = Table.tableNew("ref"); file_name_tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); file_name_tbl.addRow(); file_name_tbl.setString(1, 1, "d:\\attr.imp"); Ref.exportExtensionAttributes(file_name_tbl, extension_attributes); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing export attributes // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionAttributes("attributes_config"); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing exports // a config needs to be setup via the Extension Screen Gui prior. Ref.exportExtensionConfigurations("configurations_config"); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionConfigurations("configurations",1); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\definitions.imp"); Ref.importExtensionDefinitions(tbl, 1); tbl.destroy(); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import definitions // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionConfigurations("configurations", 1); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import configurations Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\configurations.imp"); Ref.importExtensionConfigurations(tbl, 1); tbl.destroy(); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import attributes // a config needs to be setup via the Extension Screen Gui prior. Ref.importExtensionAttributes("attributes_config", 1); } }
```

```java
package com.customer.shankar_project; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // testing import attributes Table tbl = Table.tableNew("ref"); tbl.addCol("file_name",COL_TYPE_ENUM.COL_STRING); tbl.addRow(); tbl.setString(1, 1, "d:\\attributes.imp"); Ref.importExtensionAttributes(tbl, 1); tbl.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; public class Example implements IScript { public void execute(IContainerContext context) throws OException { Ref.addNewPartyGroup("Example Party Group 1", 0, "An example of an Internal Party Group."); Ref.addNewPartyGroup("Example Party Group 2", 1, "An example of an External Party Group."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table deal_table, argt = Util.NULL_TABLE, tran_info_table, events_table, work_table, sub_table; int num_deals, tran_num, gold_delivery_type, settle_id, retval = 0, gold_currency, numrows, worked; long event_num; String what_string, where_string, from_string, location, select_where; SQLHandle ssql = null; deal_table = argt.getTable("Deal Info", 1); num_deals = deal_table.getNumRows(); for (int deal_row = 1; deal_row <= num_deals; deal_row++){ tran_num = deal_table.getInt("tran_num", deal_row); gold_delivery_type = Ref.getValue(SHM_USR_TABLES_ENUM.DELIVERY_TYPE_TABLE, "Gold"); OConsole.oprint("\ntran_num = "); OConsole.oprint(tran_num); OConsole.oprint("\ngold_delivery_type = "); OConsole.oprint(gold_delivery_type); // Get the Tran Info from the deal. // Use the tran info to find the location. // based on the location find the settle instruction. tran_info_table = Table.tableNew(); what_string = "value, settle_id"; from_string = "ab_tran_info_view, USER_LOCATION"; where_string = "type_name = 'Location' and tran_num = " + tran_num + " and ab_tran_info_view.value = USER_LOCATION.location_name"; DBaseTable.loadFromDbWithSQL(tran_info_table, what_string, from_string, where_string); location = tran_info_table.getString("value", 1); settle_id = tran_info_table.getInt("settle_id", 1); tran_info_table.destroy(); OConsole.oprint("\nLocation = "); OConsole.oprint(location); OConsole.oprint("\nSettle Id = "); OConsole.oprint(settle_id); // Get all of the Gold Delivery Events events_table = Table.tableNew(); what_string = "event_position, delivery_type, event_date, event_num"; where_string = "tran_num = " + tran_num + "and delivery_type = " + gold_delivery_type; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_settle_view", where_string); events_table.colConvertIntToDateTime("event_date"); events_table.viewTable(); work_table = Table.tableNew(); Ref.settleSPLITInitTable(work_table); select_where = "delivery_type EQ " + gold_delivery_type; work_table.select(events_table, "event_num(orig_event_num),event_position(Qty), event_date", select_where); // Pick the right currency here gold_currency = Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "XAU"); work_table.setColValInt("Ccy", gold_currency); work_table.setColValInt("event_type", EVENT_TYPE_ENUM.EVENT_TYPE_CASH_SETTLE.toInt()); work_table.setColValInt("cflow_type", CFLOW_TYPE.CASH_CFLOW.toInt()); // work_table.viewTable(); retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); numrows = work_table.getNumRows(); for (int row = 1; row <= numrows; row++){ if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ break; } sub_table = work_table.cloneTable(); work_table.copyRowAdd(row, sub_table); retval = Ref.settleSPLIT(sub_table.getInt64("orig_event_num", 1), sub_table); sub_table.destroy(); } work_table.destroy(); events_table.destroy(); // get new event number for this tran, appro events_table = Table.tableNew(); what_string = "event_num"; where_string = "tran_num = " + tran_num + "and currency = " + gold_currency; DBaseTable.loadFromDbWithSQL(events_table, what_string, "ab_tran_event", where_string); event_num = events_table.getInt64(1, 1); events_table.destroy(); OConsole.oprint("\nevent_num= "); OConsole.oprint(event_num); // worked = Ref.settleINSTSaveEventSettle(event_num, int_settle, zero); worked = Ref.settleINSTSaveEventSettle(event_num, settle_id, 0); OConsole.oprint("\nWorked = "); OConsole.oprint(worked); OConsole.oprint("\n\n"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); } } // Loop for each deal if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ DBMaint.displayErrorInfo(ssql, retval, "Ref.settleSPLIT"); Util.exitFail(); } else { Util.exitSucceed(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxUpdateRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1; OConsole.oprint("Start Tax Update Rate Example.\n"); Table taxRates = GetTaxRateRow("atf test1"); ViewTaxRates("before"); taxRates.setString("rate_name", row, "atf test1changed"); taxRates.setDouble("charge_rate", row, .22); Ref.updateTaxRates(taxRates); ViewTaxRates("after"); OConsole.oprint("Tax Update Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxDeleteRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1, repriceDeals = 1; OConsole.oprint("Start Tax Add Rates Example.\n"); Table taxRates = GetTaxRateRow("atf test3"); Table taxRates2 = GetTaxRateRow("atf test4"); taxRates2.copyRowAdd(1, taxRates); ViewTaxRates("before"); // the only column needed is the tax_rate_id but we have the whole row Ref.deleteTaxRates(taxRates, repriceDeals); ViewTaxRates("after"); OConsole.oprint("Tax Delete Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.SEARCH_CASE_ENUM; public class ExampleTaxDeleteRates implements IScript { public void execute(IContainerContext context) throws OException { int row = 1, repriceDeals = 1; OConsole.oprint("Start Tax Delete Rates Example.\n"); Table taxRates = GetTaxRateRow("atf test3"); Table taxRates2 = GetTaxRateRow("atf test4"); taxRates2.copyRowAdd(1, taxRates); ViewTaxRates("before"); // the only column needed is the tax_rate_id but we have the whole row Ref.deleteTaxRates(taxRates, repriceDeals); ViewTaxRates("after"); OConsole.oprint("Tax Delete Rates Example finished successfully.\n"); } private Table GetTaxRateRow(String rateName) throws OException { int row = 0; Table result = null, rates = Ref.getTaxRates(); // note that tax rates can have a duplicate rate name in a different jurisdiction row = rates.unsortedFindString("rate_name", rateName, SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (row >= 1) { result = rates.cloneTable(); rates.copyRowAdd(row, result); } rates.destroy(); return result; } private void ViewTaxRates(String title) throws OException { Table taxRates = Ref.getTaxRates(); taxRates.setTableTitle(title); taxRates.viewTable(); taxRates.destroy(); } }
```

```java
import com.olf.openjvs.*; public class ExampleTaxGetRates implements IScript { public void execute(IContainerContext context) throws OException<name>REF_UpdateTaxRates { Table taxRates = Ref.getTaxRates(); OConsole.oprint("Start Tax Get Rates Example.\n"); taxRates.viewTable(); taxRates.destroy(); OConsole.oprint("Tax Get Rates Example finished successfully.\n"); } }
```

```java
import com.olf.openjvs.*; public class ExampleTaxGetRates implements IScript { public void execute(IContainerContext context) throws OException { Table taxRates = Ref.getTaxRates(); OConsole.oprint("Start Tax Get Rates Example.\n"); taxRates.viewTable(); taxRates.destroy(); OConsole.oprint("Tax Get Rates Example finished successfully.\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetVolumeType implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetVolumeType started.\n"); String volumeTypeName = Ref.getVolumeTypeName(VOLUME_TYPE_GROUP.VTG_POWER, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); int volumeTypeId = Ref.getVolumeTypeId(VOLUME_TYPE_GROUP.VTG_GAS, volumeTypeName); OConsole.oprint("Power name for allocated(" + VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt() + "): " + volumeTypeName + ".\n"); OConsole.oprint("Gas id for " + volumeTypeName + ": " + volumeTypeId + ".\n"); OConsole.oprint("ExampleGetVolumeType finished.\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetDailyNominatedVolumeTypeId implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetDailyNominatedVolumeTypeId started.\n"); int dailyNominatedVolumeTypeId = Ref.getDailyNominatedVolumeTypeId(); OConsole.oprint("Daily Nominated volume type ID : " + dailyNominatedVolumeTypeId + ".\n"); OConsole.oprint("ExampleGetDailyNominatedVolumeTypeId finished.\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ExampleGetUnvaluedVolumeTypeId implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("ExampleGetUnvaluedVolumeTypeId started.\n"); int unvaluedVolumeTypeId = Ref.getUnvaluedVolumeTypeId(); OConsole.oprint("Unvalued volume type ID : " + unvaluedVolumeTypeId + ".\n"); OConsole.oprint("ExampleGetUnvaluedVolumeTypeId finished.\n"); } }
```

## Provenance

Embedded pages: `Ref.html`, `Ref_1.html`
