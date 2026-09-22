# Export

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Export extends java.lang.Object`

This class provides an export functionality

## Constructors

### `Export`

```java
public Export()
```

No description documented.

## Methods

### `createExportTable`

```java
public static Table createExportTable(java.lang.String ObjectList) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ObjectList -

**Throws**
- OException

**AvsFunction:** CreateExportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `createExportTable`

```java
public static Table createExportTable(java.lang.String ObjectList, java.lang.String delimiter) throws OException
```

Creates an export control table in memory. Export control tables are used in the Import/Export API to control data export processes. The Control Table arguments of functions that are part of the API must be created using this function or the Create Import Table function. Memory allocated to an export control table must be freed with exportDestroyTable . Export control tables have the following structure: ObjectToken (COL_TYPE_ENUM.COL_STRING),DataString (COL_TYPE_ENUM.COL_STRING), DataTable (COL_TYPE_ENUM.COL_TABLE), ColHeaderTable (COL_TYPE_ENUM.COL_TABLE),and ColMapTable (COL_TYPE_ENUM.COL_TABLE). The ObjectToken column is used to specify export objects. The Data String column is used to specify destination files or tables for data that is to be exported. The DataTable column is used to hold pointers to export source tables. Export source tables are tables in memory that contain data that gets exported. The ColHeaderTable and ColMapTable columns are reserved for use by the Import/Export API itself and should be ignored. This function is part of the Import/Export API. See addObject and setSource for details on preparing an export control table for an export process. Do not use destroy to destroy the tables returned by this function. The tables are supposed to be destroyed using the function EXPORT_ExportDestroy. See exportDestroyTable for details on freeing memory allocated to an export control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ObjectList - A string that lists the export objects that are to be added to the export control table. Items in the list must be separated by a delimiter. For example, if ObjectList="DEAL,CFLOW,VOL" the export control table will be created with three export objects, DEAL, CFLOW, and VOL.
- delimiter - (optional, default=",") The delimiter used to separate the items in ObjectList.

**Throws**
- OException

**AvsFunction:** CreateExportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table", ""); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `addObject`

```java
public static int addObject( Table ControlTable, java.lang.String ObjectToken) throws OException
```

Adds an export object to the given export control table. If the specified object already exists in the table, the operation will fail. This function is part of the Import/Export API. See createExportTable for details on creating an export control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table to which a new export object is to be added.
- ObjectToken - The name of the export object to be added.

**Throws**
- OException

**AvsFunction:** EXPORT_AddObject

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `setDestination`

```java
public static int setDestination( Table ControlTable, java.lang.String Object, java.lang.String ObjectSource) throws OException
```

For the specified export object in the given export control table, defines the filename of the export destination file or the name of the destination database table. An export destination file must be defined in the export control table if it is to be used with exportDataToFile . An export destination database table must be defined if it is to be used with exportDataToDB . This function is part of the Import/Export API. See exportDataToDB and exportDataToFile for details on using an export control table that has been prepared by this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table in which to set the destination.
- Object - The name of the object for which the destination file is to be set.
- ObjectSource - The filename of the export destination file or table name of the export destination database table.

**Throws**
- OException

**AvsFunction:** EXPORT_SetDestination

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `setSource`

```java
public static int setSource( Table ControlTable, java.lang.String ObjectToken, Table DataTable) throws OException
```

For the specified export object in the given export control table, defines an export source table. An export source table must be defined in the export control table if it is to be used with exportDataToFile , or exportDataToDB . This function is part of the Import/Export API. See exportDataToDB and exportDataToFile for details on using an export control table that has been prepared by this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table in which to set the source.
- ObjectToken - The name of the object for which the source table is to be set.
- DataTable - A pointer to the table in memory that is to be used as source data for data export processes.

**Throws**
- OException

**AvsFunction:** EXPORT_SetSource

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `exportDataToFile`

```java
public static java.lang.String exportDataToFile( Table ControlTable, java.lang.String File, int LogFlag, java.lang.String LogPath, int TraceFlag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable -
- File -
- LogFlag -
- LogPath -
- TraceFlag -

**Throws**
- OException

**AvsFunction:** SCRIPT_EXPORT_ExportDataToFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableToExport; tableToExport = Table.tableNew("Sample Export Table"); // Destroyed by Export.exportDestroyTable tableToExport.addCols("S(index_name) S(gpt_name) F(bid_offer) S(field_name)"); tableToExport.addRowsWithValues("(LIBOR.USD),(O/N),5.4,(spread)"); tableToExport.addRowsWithValues("(LIBOR.USD),(S/N),10.2,(input)"); ExportFunc(tableToExport); } void ExportFunc(Table TableToExport) throws OException{ int retCd; String createdFile; Table controlTable; // Create the control table controlTable = Export.createExportTable("Sample Export Table", ","); // Set the source table of the export retCd = Export.setSource(controlTable, "Sample Export Table", TableToExport); if (retCd == -1){ OConsole.oprint("Error 1\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } // Set the destination file retCd = Export.setDestination(controlTable, "Sample Export Table", "export_file"); if (retCd == -1){ OConsole.oprint("Error 2\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } createdFile = Export.exportDataToFile(controlTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0); // For future use if (Str.isEmpty(createdFile) != 0){ OConsole.oprint("Error 3\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } OConsole.oprint("test_export_api created file " + createdFile + "\n"); // Cleanup Export.exportDestroyTable(controlTable); } }

### `exportDataToFile`

```java
public static java.lang.String exportDataToFile( Table ControlTable, java.lang.String File, int LogFlag, java.lang.String LogPath, int TraceFlag, java.lang.String delimiter) throws OException
```

For each export object in the given export control table, this function creates (or appends records to) an export file and populates it with data from the object's export source table. See the import/export file specifications in ImportDataFromFile for a description of the format of the export files that are produced. The export file name and the export source table must be defined for each object in the control table prior to running this function. The HDR record of the export file will have the same columns as defined in the export source table. The REC records will have data from the source table. If the export file already exists, it will be appended to, not overwritten. This glossary topic applies to V53R2+. For earlier versions, see ExportDataToFile-1. This function is part of the Import/Export API. See CreateExportTable, AddObject, SetSource, and SetDestination for details on preparing an import control table for use in this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table
- File - The directory path to be prepended to the export destination filename. If NULL, the value of the AB_IMPORT_DIR environment variable will be prepended to the filename
- LogFlag - Reserved for future use.
- LogPath - Reserved for future use.
- TraceFlag - Reserved for future use.
- delimiter - (optional, default=",") The delimiter to be used in the export files that are produced. If omitted, the files will be comma delimited.

**Throws**
- OException

**AvsFunction:** SCRIPT_EXPORT_ExportDataToFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableToExport; tableToExport = Table.tableNew("Sample Export Table"); // Destroyed by Export.exportDestroyTable tableToExport.addCols("S(index_name) S(gpt_name) F(bid_offer) S(field_name)"); tableToExport.addRowsWithValues("(LIBOR.USD),(O/N),5.4,(spread)"); tableToExport.addRowsWithValues("(LIBOR.USD),(S/N),10.2,(input)"); ExportFunc(tableToExport); } void ExportFunc(Table TableToExport) throws OException{ int retCd; String createdFile; Table controlTable; // Create the control table controlTable = Export.createExportTable("Sample Export Table", ","); // Set the source table of the export retCd = Export.setSource(controlTable, "Sample Export Table", TableToExport); if (retCd == -1){ OConsole.oprint("Error 1\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } // Set the destination file retCd = Export.setDestination(controlTable, "Sample Export Table", "export_file"); if (retCd == -1){ OConsole.oprint("Error 2\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } createdFile = Export.exportDataToFile(controlTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, // For future use ""); // Delimiter if (Str.isEmpty(createdFile) != 0){ OConsole.oprint("Error 3\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } OConsole.oprint("test_export_api created file " + createdFile + "\n"); // Cleanup Export.exportDestroyTable(controlTable); } }

### `exportSetWriteMode`

```java
public static int exportSetWriteMode( Table ControlTable, java.lang.String write_mode) throws OException
```

When exporting more than one database table to a single export text file, this function appends to the file all control information for each database table exported . Therefore information for various tables that go together can be exported into one text file and possibly be imported into the database tables that depend on data existing in previously imported data. Prerequisites: 1) createExportTable 2) setSource 3) setDestination MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - control table returned from function createExportTable .
- write_mode - values same as for open type: "r", "w", "a", etc. which determines the mode the output file will be opened in.

**Throws**
- OException

**AvsFunction:** EXPORT_ExportSetWriteMode

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table exportTable; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); retCd = Export.setDestination(exportTable, "ACCT_SUBLEDGER_INFO_TYPES", "export_file"); if (retCd == -1){ OConsole.oprint("\nFailed Export.setDestination\n"); } retCd = Export.setDestination(exportTable, "ACCT_SUBLEDGER_INFO", "export_file"); if (retCd == -1){ OConsole.oprint("\nFailed Export.setDestination\n"); } retCd = Export.exportSetWriteMode(exportTable, "a"); if (retCd == 0){ OConsole.oprint("\nFailed Export.exportDataToFile\n"); } retStr = Export.exportDataToFile(exportTable, "export_file", 0, "", 0, ","); } }

### `exportDataToDB`

```java
public static int exportDataToDB( Table ControlTable, int LogFlag, java.lang.String LogTableName, int TraceFlag) throws OException
```

For each export object in the given export control table, this function populates the object"s destination database table with data from the object"s source table. The source table and the destination database table must have the same number of columns. All columns in the destination database table must be of type COL_TYPE_ENUM.COL_STRING. Export source tables must be set using setSource and destination database tables must be set using setDestination . This function is part of the Import/Export API. See createExportTable , addObject , setSource , and setDestination for details on preparing an export control table for use in this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table that specifies the export source tables and the export destination database tables.
- LogFlag - Reserved for future use.
- LogTableName - Reserved for future use.
- TraceFlag - Reserved for future use.

**Throws**
- OException

**AvsFunction:** SCRIPT_EXPORT_ExportDataToDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; Table exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("instruments_object"); retCd = Export.setDestination( exportTable, // The control table "instruments_object", // The key in the control table "instruments_string_format"); // The name of the database table if (retCd == -1){ // Error processing } retCd = Export.setSource( exportTable, // The control table "instruments_object", // The key in the control table tableToExport); // The table to export if (retCd == -1){ // Error processing } retCd = Export.exportDataToDB( exportTable, // The control table 0, // For future use null, // For future use 0); // For future use if (retCd == -1){ // Error processing } Export.exportDestroyTable(exportTable); } }

### `getSource`

```java
public static Table getSource( Table ControlTable, java.lang.String ObjectToken) throws OException
```

Returns a pointer to the export source table defined in the given export control table for the specified export object. This function is part of the Import/Export API. See exportDestroyTable for details on freeing memory allocated for export source tables. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the export control table from which a source table pointer is to be retrieved.
- ObjectToken - The name of the object for which a source table pointer is to be retrieved.

**Throws**
- OException

**AvsFunction:** EXPORT_GetSource

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

### `exportDestroyTable`

```java
public static void exportDestroyTable( Table Table) throws OException
```

Frees memory allocated to the specified export control table. This function also frees memory allocated to all export source tables having pointers in the export control table. Therefore, destroy should not be used to free memory allocated to export source tables. This function is part of the Import/Export API. See createExportTable for details on creating an export control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- Table - A pointer to the export control table for which memory is to be freed.

**Throws**
- OException

**AvsFunction:** SCRIPT_EXPORT_ExportDestroyTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table retCd2, exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("Sample Export Table", ""); // Set the source table of the export retCd = Export.setSource(exportTable, "IDX", tableToExport); if (retCd == -1){ // Error processing } retCd2 = Export.getSource(exportTable, "IDX"); // double check to make sure the ExportTable was properly Set if (retCd == Table.isTableValid(retCd2)){ // Error processing } // Set the destination file if (Export.addObject(exportTable, "TRAN") == 0){ // Error Processing } retCd = Export.setDestination(exportTable, "IDX", "export_file"); if (retCd == -1){ // Error processing } retStr = Export.exportDataToFile(exportTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, ""); // For future use if (retCd == -1){ // Error processing } // Cleanup Export.exportDestroyTable(exportTable); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableToExport; tableToExport = Table.tableNew("Sample Export Table"); // Destroyed by Export.exportDestroyTable tableToExport.addCols("S(index_name) S(gpt_name) F(bid_offer) S(field_name)"); tableToExport.addRowsWithValues("(LIBOR.USD),(O/N),5.4,(spread)"); tableToExport.addRowsWithValues("(LIBOR.USD),(S/N),10.2,(input)"); ExportFunc(tableToExport); } void ExportFunc(Table TableToExport) throws OException{ int retCd; String createdFile; Table controlTable; // Create the control table controlTable = Export.createExportTable("Sample Export Table", ","); // Set the source table of the export retCd = Export.setSource(controlTable, "Sample Export Table", TableToExport); if (retCd == -1){ OConsole.oprint("Error 1\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } // Set the destination file retCd = Export.setDestination(controlTable, "Sample Export Table", "export_file"); if (retCd == -1){ OConsole.oprint("Error 2\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } createdFile = Export.exportDataToFile(controlTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0); // For future use if (Str.isEmpty(createdFile) != 0){ OConsole.oprint("Error 3\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } OConsole.oprint("test_export_api created file " + createdFile + "\n"); // Cleanup Export.exportDestroyTable(controlTable); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tableToExport; tableToExport = Table.tableNew("Sample Export Table"); // Destroyed by Export.exportDestroyTable tableToExport.addCols("S(index_name) S(gpt_name) F(bid_offer) S(field_name)"); tableToExport.addRowsWithValues("(LIBOR.USD),(O/N),5.4,(spread)"); tableToExport.addRowsWithValues("(LIBOR.USD),(S/N),10.2,(input)"); ExportFunc(tableToExport); } void ExportFunc(Table TableToExport) throws OException{ int retCd; String createdFile; Table controlTable; // Create the control table controlTable = Export.createExportTable("Sample Export Table", ","); // Set the source table of the export retCd = Export.setSource(controlTable, "Sample Export Table", TableToExport); if (retCd == -1){ OConsole.oprint("Error 1\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } // Set the destination file retCd = Export.setDestination(controlTable, "Sample Export Table", "export_file"); if (retCd == -1){ OConsole.oprint("Error 2\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } createdFile = Export.exportDataToFile(controlTable, null, // Use AB_IMPORT_DIR 0, // For future use null, // For future use 0, // For future use ""); // Delimiter if (Str.isEmpty(createdFile) != 0){ OConsole.oprint("Error 3\n"); // Error processing controlTable.viewTable(); TableToExport.viewTable(); } OConsole.oprint("test_export_api created file " + createdFile + "\n"); // Cleanup Export.exportDestroyTable(controlTable); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; String retStr; Table exportTable; // Create the control table exportTable = Export.createExportTable("Sample Export Table"); retCd = Export.setDestination(exportTable, "ACCT_SUBLEDGER_INFO_TYPES", "export_file"); if (retCd == -1){ OConsole.oprint("\nFailed Export.setDestination\n"); } retCd = Export.setDestination(exportTable, "ACCT_SUBLEDGER_INFO", "export_file"); if (retCd == -1){ OConsole.oprint("\nFailed Export.setDestination\n"); } retCd = Export.exportSetWriteMode(exportTable, "a"); if (retCd == 0){ OConsole.oprint("\nFailed Export.exportDataToFile\n"); } retStr = Export.exportDataToFile(exportTable, "export_file", 0, "", 0, ","); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retCd; Table exportTable, tableToExport = Util.NULL_TABLE; // Create the control table exportTable = Export.createExportTable("instruments_object"); retCd = Export.setDestination( exportTable, // The control table "instruments_object", // The key in the control table "instruments_string_format"); // The name of the database table if (retCd == -1){ // Error processing } retCd = Export.setSource( exportTable, // The control table "instruments_object", // The key in the control table tableToExport); // The table to export if (retCd == -1){ // Error processing } retCd = Export.exportDataToDB( exportTable, // The control table 0, // For future use null, // For future use 0); // For future use if (retCd == -1){ // Error processing } Export.exportDestroyTable(exportTable); } }
```

## Provenance

Embedded pages: `Export.html`, `Export_1.html`
