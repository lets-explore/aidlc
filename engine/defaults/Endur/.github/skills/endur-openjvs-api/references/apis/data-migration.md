# DataMigration

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DataMigration extends java.lang.Object`

This class will contain the API functions for Configuration Migration Manager (CMM). This class has been DEPRECATED and new CMM classes : CmmExport, CmmImport & CmmBizObj have been added providing all instance based APIs.

## Constructors

### `DataMigration`

```java
public DataMigration()
```

No description documented.

## Methods

### `exportDefinitionToFile`

```java
@Deprecated public static int exportDefinitionToFile(java.lang.String defn_name) throws OException
```

Deprecated.

**Parameters**
- defn_name -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToFile`

```java
@Deprecated public static int exportDefinitionToFile(java.lang.String defn_name, java.lang.String date_string) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- date_string -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToFile`

```java
@Deprecated public static int exportDefinitionToFile(java.lang.String defn_name, java.lang.String date_string, java.lang.String manifest_path) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- date_string -
- manifest_path -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToFile`

```java
@Deprecated public static int exportDefinitionToFile(java.lang.String defn_name, java.lang.String date_string, java.lang.String manifest_path, java.lang.String manifest_fname) throws OException
```

Deprecated.

**Parameters**
- defn_name - the name of a saved definition (public or private) that the user has access to execute.
- date_string - A valid date and time string with format DD-MMM-YY HH:MM:SS or a symbolic date (eg -2d, -1w, 1m) that will be used to query for data type items that have changed on or after this date or date and time. This is the primary filter utilized.
- manifest_path - The manifest file path where the manifest file name is created.
- manifest_fname - The manifest file name containing the names of files exported, dependency information and any error information.

**Returns:** success return 1 (OLF_RETURN_SUCCEED) failure returns <=0 (OLF_RETURN_APP_FAILURE)

**Throws**
- OException - An exception will be thrown if the definition cannot be found or if the definition specifies an invalid parameter (eg improper output file path). In addition, other exceptions related to the generation of export data for the data types and items may be returned.

**AvsFunction:** CMM_ExportDefinitionToFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportGetDependencyStatusForDefinition`

```java
@Deprecated public static CMM_DEPENDENCY_STATUS_TYPES exportGetDependencyStatusForDefinition(java.lang.String defn_name, Table dependency_detail_table) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- dependency_detail_table -

**Throws**
- OException

**AvsFunction:** CMM_ExportGetDependencyStatusForDefinition_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }

### `exportGetDependencyStatusForDefinition`

```java
@Deprecated public static CMM_DEPENDENCY_STATUS_TYPES exportGetDependencyStatusForDefinition(java.lang.String defn_name, Table dependency_detail_table, java.lang.String date_string) throws OException
```

Deprecated.

**Parameters**
- defn_name - The name of a saved definition (public or private) that the user has access to execute.
- dependency_detail_table - A table pointer, if not null, that will be populated with dependency details. These details will contain by data type, items and missing items.
- date_string - A valid date and time string with format DD-MMM-YY HH:MM:SS or a symbolic date (eg -2d, -1w, 1m) that will be used to query for data type items that have changed on or after this date or date and time. This is the primary filter utilized.

**Returns:** An enumeration for dependency status will be returned with the following available return values listed below: 0 = CMMDST_STATUS_OK - There are no dependency issues. 1 = CMMDST_STATUS_EXPORT_MISSING_MANUAL - There are missing manual dependencies 2 = CMMDST_STATUS_EXPORT_NON_CMM_COMPLIANT- There are missing non-cmm compliant dependencies 3 = CMMDST_STATUS_EXPORT_MISSING_AND_NON_CMM_COMPLIANT - There are both missing manual and missing non-compliant dependency items 4 = CMMDST_STATUS_FATAL_PROCESSING_ERROR - a fatal error has occurred while determining dependency status

**Throws**
- OException - An exception will be thrown if the specified definition is not valid or cannot be found or if the user attempts to load a public definition and does not have security access. An exception will also be thrown if the specified return dependency_detail_table is not valid or is not initialized by the caller. An exception may also be thrown if during the dependency status processing, there is an error obtaining CMM data type information from the cache.

**AvsFunction:** CMM_ExportGetDependencyStatusForDefinition_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl, "date_string"); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }

### `importFromFile`

```java
@Deprecated public static int importFromFile(java.lang.String manifest_path_and_file) throws OException
```

Deprecated.

**Parameters**
- manifest_path_and_file -

**Throws**
- OException

**AvsFunction:** CMM_ImportFromFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }

### `importFromFile`

```java
@Deprecated public static int importFromFile(java.lang.String manifest_path_and_file, int allow_nonfatal_import) throws OException
```

Deprecated.

**Parameters**
- manifest_path_and_file - The path+name of a file that is a CMM manifest file per the CMM schema.
- allow_nonfatal_import - When set to 1, this will allow the Import of data types which were found to have non-fatal errors (Check-sum, missing dependents), to be imported as well. The default value (or zero), will allow the import to continue, BUT without the data types containing non-fatal errors.

**Returns:** success return 1 (OLF_RETURN_SUCCEED) failure returns <=0 (OLF_RETURN_APP_FAILURE)

**Throws**
- OException - If the specified manifest file is not valid or cannot be found, this will cause an exception. Also, if the user does not have the required security privilege (38501) to perform the CMM import, this will throw an exception. Also if the import does not contain any valid import entries or if fatal errors arise during the processing the manifest file, an exception will also be thrown.

**AvsFunction:** CMM_ImportFromFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `importGetDependencyStatusFromFile`

```java
@Deprecated public static CMM_DEPENDENCY_STATUS_TYPES importGetDependencyStatusFromFile(java.lang.String manifest_path_and_file, Table dependency_detail_table) throws OException
```

Deprecated.

**Parameters**
- manifest_path_and_file - The full path and name of a file on the file system that conforms to the CMM schema for manifest files.
- dependency_detail_table - A table pointer, if not null, that will be populated with dependency details. These details will contain by data type, file name and path, status, items and missing items.

**Returns:** An enumeration for dependency status will be returned with the following available return values listed below: 0 = CMMDST_STATUS_OK - There are no dependency issues. 5 = CMMDST_STATUS_IMPORT_MISSING_DEPENDENCY_ITEMS_ERROR - There are missing dependent items

**Throws**
- OException - An exception will be thrown if the specified manifest file is not valid or cannot be found. An exception will also be thrown if the specified return dependency_detail_table is not valid or is not initialized by the caller. An exception may also be thrown if during the dependency status processing, there is an error obtaining CMM data type information from the cache.

**AvsFunction:** CMM_ImportGetDependencyStatusFromFile_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }

### `exportDefinitionToTable`

```java
@Deprecated public static int exportDefinitionToTable(java.lang.String defn_name, Table ExportTbl) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- ExportTbl -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToTable`

```java
@Deprecated public static int exportDefinitionToTable(java.lang.String defn_name, Table ExportTbl, java.lang.String date_string) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- ExportTbl -
- date_string -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToTable`

```java
@Deprecated public static int exportDefinitionToTable(java.lang.String defn_name, Table ExportTbl, java.lang.String date_string, java.lang.String manifest_path) throws OException
```

Deprecated.

**Parameters**
- defn_name -
- ExportTbl -
- date_string -
- manifest_path -

**Throws**
- OException

**AvsFunction:** CMM_ExportDefinitionToTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string", "manifest_path"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `exportDefinitionToTable`

```java
@Deprecated public static int exportDefinitionToTable(java.lang.String defn_name, Table ExportTbl, java.lang.String date_string, java.lang.String manifest_path, java.lang.String manifest_fname) throws OException
```

Deprecated.

**Parameters**
- defn_name - the name of a saved definition (public or private) that the user has access to execute.
- ExportTbl - The result export table. This will be a table containing 1 column of subtables (manifest and exported files).
- date_string - A valid date and time string with format DD-MMM-YY HH:MM:SS or a symbolic date (eg -2d, -1w, 1m) that will be used to query for data type items that have changed on or after this date or date and time. This is the primary filter utilized.
- manifest_path - The manifest file path where the manifest file name is created.
- manifest_fname - The manifest file name containing the names of files exported, dependency information and any error information.

**Returns:** success return 1 (OLF_RETURN_SUCCEED) failure returns <=0 (OLF_RETURN_APP_FAILURE)

**Throws**
- OException - An exception will be thrown if the definition cannot be found or if the definition specifies an invalid parameter. In addition, other exceptions related to the generation of export data for the data types and items may be returned.

**AvsFunction:** CMM_ExportDefinitionToTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string", "manifest_path", "manifest_fname"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }

### `importFromTable`

```java
@Deprecated public static int importFromTable( Table cmm_data_table) throws OException
```

Deprecated.

**Parameters**
- cmm_data_table -

**Throws**
- OException

**AvsFunction:** CMM_ImportFromTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl); } }

### `importFromTable`

```java
@Deprecated public static int importFromTable( Table cmm_data_table, int allow_nonfatal_import) throws OException
```

Deprecated.

**Parameters**
- cmm_data_table - A table containing a single column of type table containing the manifest and import files.
- allow_nonfatal_import - When set to 1, this will allow the Import of data types which were found to have non-fatal errors (Check-sum, missing dependents), to be imported as well. The default value (or zero), will allow the import to continue, BUT without the data types containing non-fatal errors.

**Returns:** success return 1 (OLF_RETURN_SUCCEED) failure returns <=0 (OLF_RETURN_APP_FAILURE)

**Throws**
- OException - If the specified table is not valid this will cause an exception. Also, if the user does not have the required security privilege (38501) to perform the CMM import, this will throw an exception. Also if the import does not contain any valid import entries or if fatal errors arise during the processing the manifest file, an exception will also be thrown.

**AvsFunction:** CMM_ImportFromTable_deprecated

**Example:** // Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }

## Source examples

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl, "date_string"); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition, export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl, 1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string", "manifest_path"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname , import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname,1 ); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl, "date_string", "manifest_path", "manifest_fname"); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl,1); } }
```

```java
// Java Code Example package com.customer.exposureToScripting1; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.DataMigration; import com.olf.openjvs.Table; import com.olf.openjvs.enums.*; import com.olf.openjvs.*; public class CMMAPI_test implements IScript { @Override public void execute(IContainerContext arg0) throws OException { Table export_dependency_tbl= Table.tableNew(); Table import_dependency_tbl= Table.tableNew(); Table ExportTbl= Table.tableNew(); String definition; String data_string; String manifest_fname; CMM_DEPENDENCY_STATUS_TYPES tc; CMM_DEPENDENCY_STATUS_TYPES dependency_status; // This will test Export/Import using files. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. definition = "tonycountries2"; dependency_status = DataMigration.exportGetDependencyStatusForDefinition(definition,export_dependency_tbl); export_dependency_tbl.viewTable(); // Note that you can only export to the same manifes filename, once it already exists DataMigration.exportDefinitionToFile(definition, null, "D:\\ab_root\\outdir\\", "testcountries4"); manifest_fname = "D:\\ab_root\\outdir\\testcountries4.manifest.xml"; dependency_status = DataMigration.importGetDependencyStatusFromFile(manifest_fname, import_dependency_tbl); import_dependency_tbl.viewTable(); DataMigration.importFromFile(manifest_fname, 1); // This will test Export/Import using Tabless. Also will test GetDependency status for Export/Import as well // This example assumes that the CMM definition tonycountries2 already exists. If not you will need to create a CMM definition first. DataMigration.exportDefinitionToTable(definition, ExportTbl); ExportTbl.viewTable(); DataMigration.importFromTable(ExportTbl); } }
```

## Provenance

Embedded pages: `DataMigration.html`, `DataMigration_1.html`
