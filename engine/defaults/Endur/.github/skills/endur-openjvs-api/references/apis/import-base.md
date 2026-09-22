# ImportBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class ImportBase extends java.lang.Object`

This class provides an import functionality

## Constructors

### `ImportBase`

```java
public ImportBase()
```

No description documented.

## Methods

### `createImportTable`

```java
public static Table createImportTable(java.lang.String ObjectList) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ObjectList -

**Throws**
- OException

**AvsFunction:** CreateImportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `createImportTable`

```java
public static Table createImportTable(java.lang.String ObjectList, java.lang.String delimiter) throws OException
```

Creates an import control table in memory. Import control tables are used in the Import/Export API to control data import processes. The Control Table arguments of functions that are part of the API must be created using this function or the Create Export Table function. Memory allocated to an import control table must be freed with importDestroyTable . Import control tables have the following structure: ObjectToken (COL_TYPE_ENUM.COL_STRING),DataString (COL_TYPE_ENUM.COL_STRING), DataTable (COL_TYPE_ENUM.COL_TABLE), ColHeaderTable (COL_TYPE_ENUM.COL_TABLE), and ColMapTable (COL_TYPE_ENUM.COL_TABLE). The ObjectToken column is used to specify import objects. The Data String column is used to specify database table sources for data that is to be imported from a database. The DataTable column is used to hold pointers to import destination tables. Import destination tables are tables in memory that receive data that gets imported. The ColHeader Table and ColMapTable columns are reserved for use by the Import/Export API itself and should be ignored. This function is part of the Import/Export API. See addObject and setSource for details on preparing an import control table for an import process. See importDestroyTable for details on freeing memory allocated to an import control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ObjectList - A string that lists the import objects that are to be added to the import control table. Items in the list must be separated by a delimiter. For example, if ObjectList= "DEAL,CFLOW,VOL" the import control table will be created with three import objects, DEAL,CFLOW, and VOL.
- delimiter - (optional, default=",") The delimiter used to separate the items in ObjectList.

**Throws**
- OException

**AvsFunction:** CreateImportTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED", ","); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `addObject`

```java
public static int addObject( Table ControlTable, java.lang.String ObjectToken) throws OException
```

Adds an import object to the given import control table. If the specified object already exists in the table, the operation will fail. This function is part of the Import/Export API. See createImportTable for details on creating an import control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table to which a new import object is to be added.
- ObjectToken - The name of the import object to be added.

**Throws**
- OException

**AvsFunction:** IMPORT_AddObject

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `setSource`

```java
public static int setSource( Table ControlTable, java.lang.String Object, java.lang.String ObjectSource) throws OException
```

Defines a database source table for the specified import object in the given import control table. A database source table must be defined in the import control table if it is to be used with importDataFromDB . This function is part of the Import/Export API. See importDataFromDB for details on using an import control table that has been prepared by this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table in which to set the source.
- Object - The name of the object for which the source is to be set.
- ObjectSource - The name of the database table that is to be set as the source table for the import object.

**Throws**
- OException

**AvsFunction:** IMPORT_SetSource

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table importTable, instrumentsTable; // Create the control table importTable = ImportBase.createImportTable("instruments_object"); // Set the source of the data try { ImportBase.setSource(importTable, // The control table "instruments_object", // The key in the control table "instruments"); // The database table to read } catch (OException exception) { OConsole.oprint("Failure to set the source\n"); Util.exitFail(); } // Do the import try { ImportBase.importDataFromDB( importTable, // The import control table 0, // For future use null, // For future use 0); // For future use } catch (OException exception) { OConsole.oprint("Failure to import data\n"); Util.exitFail(); } // process the OLF table instrumentsTable = ImportBase.getDestination(importTable, "instruments_object").copyTable(); instrumentsTable.viewTable(); // Clean up API ImportBase.importDestroyTable(importTable); } }

### `importDataFromFile`

```java
public static int importDataFromFile( Table ControlTable, java.lang.String FilePath, java.lang.String FileNm, int LogFlag, java.lang.String LogPath, int TraceFlag, int StreamNum) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable -
- FilePath -
- FileNm -
- LogFlag -
- LogPath -
- TraceFlag -
- StreamNum -

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDataFromFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `importDataFromFile`

```java
public static int importDataFromFile( Table ControlTable, java.lang.String FilePath, java.lang.String FileNm, int LogFlag, java.lang.String LogPath, int TraceFlag, int StreamNum, java.lang.String delimiter) throws OException
```

For each import object in the given import control table, this function creates an import destination table and populates it with data from the specified import file. See the import file specifications below. The import destination table is created with column names as defined in the header record(s) of the import object. All columns are created as type COL_TYPE_ENUM.COL_STRING. The contents of the destination table are taken from the data records of the object. Import file specifications: Import files are comma delimited text files. An import object within a file consists of at least one header record (HDR) and one or more data records(REC). All records having the same object are considered to be part of an import object. Object values are user defined. A HDR record applies to all the following REC records of the same object until overridden by a new HDR record for the object. There can be a mix of formats and objects as long as the preceding HDR records correctly describe the name and number of fields for the corresponding REC records for each object. Multiple objects may be contained in the same file. At any time in the file, the object may change. However, data in the data records for an object must match the previously read HDR record for that object. Field 1, record type (HDR or REC) and field 2, object (user defined) are required. All other fields are optional. However, the data in REC records must correspond to the fields defined in the previously read HDR record for an object. Comments in the data file are preceded by the # character in the first position of a line. Blank spaces are significant. They are not discarded. Blank lines are ignored. If a REC record for an object is read from the file and the API cannot find a corresponding HDR record for the object, the record is discarded. Sample import file records: #This is a comment. #define import fields for the IDX object and provide data HDR,IDX,index_name,gpt_name,bid,offer,bid_offer,field_name REC,IDX,LIBOR.USD,O/N,5.4,4.3,,input REC,IDX,LIBOR.USD,1imm,,,5.4,close #multiple objects in the same file #define fields for both VOL and IDX objects HDR,IDX, index_name,gpt_name, bid_offer, field_name HDR,VOL,vol_name,shadow_name,dim_id,label1,label3,value_type,val1,val2 REC,IDX,LIBOR.USD,O/N,5.4,spread REC,IDX,CP.USD,S/N,4.3,input REC,VOL,VOL2005.LIBOR.USD,Official,2,2m,2.000,BO,14.0,15.0 This function is part of the Import/Export API. See createImportTable and addObject for details on preparing an import control table for use with this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table.
- FilePath - The directory path to be prepended to the import filename. If NULL, the value of the AB_IMPORT_DIR environment variable will be prepended to the filename.
- FileNm - The name of the import file.
- LogFlag - Reserved for future use.
- LogPath - Reserved for future use.
- TraceFlag - Reserved for future use.
- StreamNum - An integer value to control streaming. 0=No streaming. A positive value indicates the number of records to be read with each call to this function. Streaming may be desired when import files are very large.
- delimiter -

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDataFromFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0, ","); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `importDataFromMultiFiles`

```java
public static int importDataFromMultiFiles( Table ControlTable, java.lang.String FilePath, int LogFlag, java.lang.String LogPath, int TraceFlag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable -
- FilePath -
- LogFlag -
- LogPath -
- TraceFlag -

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDataFromMultiFiles

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int RetCd, LogFlag = 0, TraceFlag = 0, AddObjectFlag; String input_path, LogPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); RetCd = ImportBase.importDataFromMultiFiles(import_table, input_path, LogFlag, LogPath, TraceFlag); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `importDataFromMultiFiles`

```java
public static int importDataFromMultiFiles( Table ControlTable, java.lang.String FilePath, int LogFlag, java.lang.String LogPath, int TraceFlag, java.lang.String delimiter) throws OException
```

For each import object in the given import control table, this function creates an import destination table and populates it with data from the files found in the specified path. See importDataFromFile for import file specifications. This function is part of the Import/Export API. See createImportTable and addObject for details on preparing an import control table for use with this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table.
- FilePath - The directory path of the import files.
- LogFlag - Reserved for future use.
- LogPath - Reserved for future use.
- TraceFlag - Reserved for future use.
- delimiter -

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDataFromMultiFiles

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int RetCd, LogFlag = 0, TraceFlag = 0, AddObjectFlag; String input_path, LogPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); RetCd = ImportBase.importDataFromMultiFiles(import_table, input_path, LogFlag, LogPath, TraceFlag, ","); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `importDataFromDB`

```java
public static int importDataFromDB( Table ControlTable, int LogFlag, java.lang.String LogTableName, int TraceFlag) throws OException
```

For each import object in the given import control table, this function creates an import destination table and populates it with data from the database source table defined for the object. The import destination table is given the structure and contents of the database source table. This function is part of the Import/Export API. See createImportTable , addObject , and setSource for details on preparing an import control table for use in this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table that specifies the database tables from which data is to be imported.
- LogFlag - Reserved for future use.
- LogTableName - Reserved for future use.
- TraceFlag - Reserved for future use.

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDataFromDB

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table importTable, instrumentsTable; // Create the control table importTable = ImportBase.createImportTable("instruments_object"); // Set the source of the data try { ImportBase.setSource(importTable, // The control table "instruments_object", // The key in the control table "instruments"); // The database table to read } catch (OException exception) { OConsole.oprint("Failure to set the source\n"); Util.exitFail(); } // Do the import try { ImportBase.importDataFromDB( importTable, // The import control table 0, // For future use null, // For future use 0); // For future use } catch (OException exception) { OConsole.oprint("Failure to import data\n"); Util.exitFail(); } // process the OLF table instrumentsTable = ImportBase.getDestination(importTable, "instruments_object").copyTable(); instrumentsTable.viewTable(); // Clean up API ImportBase.importDestroyTable(importTable); } }

### `getDestination`

```java
public static Table getDestination( Table ControlTable, java.lang.String ObjectToken) throws OException
```

Returns a pointer to the import destination table defined in the given import control table for the specified import object. This function is part of the Import/Export API. See importDestroyTable for details on freeing memory allocated for import destination tables. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- ControlTable - A pointer to the import control table for which a destination table pointer is to be returned.
- ObjectToken - The name of the import object for which a destination table pointer is to be returned.

**Throws**
- OException

**AvsFunction:** IMPORT_GetDestination

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

### `importDestroyTable`

```java
public static void importDestroyTable( Table Table) throws OException
```

Frees memory allocated to the specified import control table. This function also frees memory allocated to all import destination tables having pointers in the import control table. Therefore, destroy should not be used to free memory allocated to import destination tables. This function is part of the Import/Export API. See createImportTable for details on creating an import control table. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- Table - A pointer to the import control table for which memory is to be freed.

**Throws**
- OException

**AvsFunction:** SCRIPT_IMPORT_ImportDestroyTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); input_file = argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table, input_path, input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED", ","); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table importTable, instrumentsTable; // Create the control table importTable = ImportBase.createImportTable("instruments_object"); // Set the source of the data try { ImportBase.setSource(importTable, // The control table "instruments_object", // The key in the control table "instruments"); // The database table to read } catch (OException exception) { OConsole.oprint("Failure to set the source\n"); Util.exitFail(); } // Do the import try { ImportBase.importDataFromDB( importTable, // The import control table 0, // For future use null, // For future use 0); // For future use } catch (OException exception) { OConsole.oprint("Failure to import data\n"); Util.exitFail(); } // process the OLF table instrumentsTable = ImportBase.getDestination(importTable, "instruments_object").copyTable(); instrumentsTable.viewTable(); // Clean up API ImportBase.importDestroyTable(importTable); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path=argt.getString("input_path", 1); input_file=argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table,input_path,input_file, logFlag, logPath, traceFlag, 0, ","); //BUG //get the destination tables that resulted from the import for object //tran, side, profile_input, and shared tables tran_table=ImportBase.getDestination(import_table,"TRAN"); side_table=ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int RetCd, LogFlag = 0, TraceFlag = 0, AddObjectFlag; String input_path, LogPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); RetCd = ImportBase.importDataFromMultiFiles(import_table, input_path, LogFlag, LogPath, TraceFlag); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int RetCd, LogFlag = 0, TraceFlag = 0, AddObjectFlag; String input_path, LogPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); RetCd = ImportBase.importDataFromMultiFiles(import_table, input_path, LogFlag, LogPath, TraceFlag, ","); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table import_table, tran_table, side_table, profile_input_table, shared_table, destination_table, argt = Util.NULL_TABLE; int retCd, logFlag = 0, traceFlag = 0, addObjectFlag; String input_path, input_file, logPath = ""; //get path and filename for input file from argt input_path = argt.getString("input_path", 1); input_file = argt.getString("input_file", 1); //create import table for tran, side, profile, and shared objects import_table = ImportBase.createImportTable("TRAN,SIDE,PROFILE,SHARED"); retCd = ImportBase.importDataFromFile(import_table, input_path, input_file, logFlag, logPath, traceFlag, 0); //BUG //get the destination tables that resulted from the import for object // tran, side, profile_input, and shared tables tran_table = ImportBase.getDestination(import_table,"TRAN"); side_table = ImportBase.getDestination(import_table,"SIDE"); profile_input_table = ImportBase.getDestination(import_table,"PROFILE"); shared_table = ImportBase.getDestination(import_table, "SHARED"); try { ImportBase.addObject(import_table, "name_of_object"); } catch (OException exception) { OConsole.oprint("Failure to add object\n"); Util.exitFail(); } // returns the String representing the import directory OConsole.oprint("\n\n" + "The import directory is: " + Util.importGetImportDir()); destination_table = ImportBase.getDestination(import_table, "TRAN"); destination_table.viewTable(); ImportBase.importDestroyTable(import_table); } }
```

## Provenance

Embedded pages: `ImportBase.html`, `ImportBase_1.html`
