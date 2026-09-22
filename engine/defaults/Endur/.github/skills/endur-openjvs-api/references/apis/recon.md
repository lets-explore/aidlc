# Recon

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Recon extends java.lang.Object`

This class contains methods for Reconciliation management. It includes import, update and message parsing.

## Constructors

### `Recon`

```java
public Recon()
```

No description documented.

## Methods

### `startNewFile`

```java
public static int startNewFile(java.lang.String recon_filename, java.lang.String recon_filepath, int recon_type_id) throws OException
```

No description documented.

**Parameters**
- recon_filename -
- recon_filepath -
- recon_type_id -

**Throws**
- OException

**AvsFunction:** RECON_StartNewFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; FileID = Recon.startNewFile(FileName, FilePath, 20002); //no source if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); //... } }

### `startNewFile`

```java
public static int startNewFile(java.lang.String recon_filename, java.lang.String recon_filepath, int recon_type_id, java.lang.String recon_source) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for reconciliation. This function should be called in every Import Script when the Script is starting to process a new file. The function generates a new File ID, and inserts a row into the Import Tables. Security privilege 48100 (ACCESS_RECON_AVS_IMPORT_START_NEW_FILE) is required. Toolkit function has been added to versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_filename - The name of the Import File.
- recon_filepath - The path to there the Import File is located.
- recon_type_id - The Reconciliation Type (from the recon_type) table.
- recon_source - A text field which may be used to save additional data.

**Returns:** Returns the new File ID on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_StartNewFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); //... } }

### `updateFileStatus`

```java
public static int updateFileStatus(int recon_file_id, int recon_file_status_id) throws OException
```

No description documented.

**Parameters**
- recon_file_id -
- recon_file_status_id -

**Throws**
- OException

**AvsFunction:** RECON_UpdateFileStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt()); //... } }

### `updateFileStatus`

```java
public static int updateFileStatus(int recon_file_id, int recon_file_status_id, java.lang.String additional_info) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for reconciliation. This function should be called in each Import Script to set a particular status on a file. The following status values are currently supported: RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED RECON_FILE_STATUS.RECON_FILE_STATUS_LOADED RECON_FILE_STATUS.RECON_FILE_STATUS_REJECTED RECON_FILE_STATUS.RECON_FILE_STATUS_DUPLICATE The Import Script should update the file status appropriately as processing is done. Security privilege 48102 (ACCESS_RECON_AVS_IMPORT_UPDATE_STATUS) is required. Toolkit function has been added to versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_status_id - The status value to set. Valid values are RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED, RECON_FILE_STATUS.RECON_FILE_STATUS_LOADED, RECON_FILE_STATUS.RECON_FILE_STATUS_REJECTED, RECON_FILE_STATUS.RECON_FILE_STATUS_DUPLICATE.
- additional_info - A text field which may be used to save additional data.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_UpdateFileStatus

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); //... } }

### `deleteImportFile`

```java
public static int deleteImportFile(int recon_file_id) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for reconciliation. This function can be used to delete an import file and all of its associated data from the Import Tables. Security: Security privilege 48103 (ACCESS_RECON_AVS_IMPORT_DELETE_FILE) is required. Toolkit function has been added to versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_DeleteImportFile

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteImportFile(20003); OConsole.oprint(retval); } }

### `deleteImportRow`

```java
public static int deleteImportRow(int recon_file_id, int recon_file_row_nbr) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for reconciliation. This function can be used to delete a single row of data from the Import Tables. In this context, a "row" means a row in the original incoming file. Security privilege 48104 (ACCESS_RECON_AVS_IMPORT_DELETE_ROW) is required. Toolkit function has been added to versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_row_nbr - The row number in the original incoming file.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_DeleteImportRow

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteImportRow(20003, 8); OConsole.oprint(retval); } }

### `saveImportData`

```java
public static int saveImportData(int recon_file_id, int recon_file_row_nbr, int recon_import_field_id, int data_value_int) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for Reconciliation. This function should be called by each Import Script to save (or update) a specific value in the Import Tables. After validating the data, the Import Script loops through the incoming file and then calls this function for each data element of each row. The recon_file_row_nbr refers to the row number in the original file. The recon_import_field_id refers to the value from the recon_import_field table. This table has certain system-defined values, for which enumerated values are defined (RECON_IMPORT_FIELD_...). The user may also add additional fields using the GUI. These can be referenced by number. Security privilege 48101 (ACCESS_RECON_AVS_IMPORT_SAVE_DATA) is required. Toolkit function added in versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_row_nbr - The row number from the original incoming file.
- recon_import_field_id - The enumerated field id value (or the number for user-added fields).
- data_value_int - The date/time data value to save.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_SaveImportDataInt

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; ODateTime dt; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); dt = ODateTime.dtNew(); if (FileID < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NUMBER.toInt(), "20001"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NAME.toInt(), "USD Account"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_ID.toInt(), 20001); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_AMOUNT.toInt(), 37.89); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_CREATION_DATE.toInt(), dt); } }

### `saveImportData`

```java
public static int saveImportData(int recon_file_id, int recon_file_row_nbr, int recon_import_field_id, double data_value_double) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for Reconciliation. This function should be called by each Import Script to save (or update) a specific value in the Import Tables. After validating the data, the Import Script loops through the incoming file and then calls this function for each data element of each row. The recon_file_row_nbr refers to the row number in the original file. The recon_import_field_id refers to the value from the recon_import_field table. This table has certain system-defined values, for which enumerated values are defined (RECON_IMPORT_FIELD_...). The user may also add additional fields using the GUI. These can be referenced by number. Security privilege 48101 (ACCESS_RECON_AVS_IMPORT_SAVE_DATA) is required. Toolkit function added in versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_row_nbr - The row number from the original incoming file.
- recon_import_field_id - The enumerated field id value (or the number for user-added fields).
- data_value_double -

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_SaveImportDataDouble

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; ODateTime dt; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); dt = ODateTime.dtNew(); if (FileID < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NUMBER.toInt(), "20001"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NAME.toInt(), "USD Account"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_ID.toInt(), 20001); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_AMOUNT.toInt(), 37.89); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_CREATION_DATE.toInt(), dt); } }

### `saveImportData`

```java
public static int saveImportData(int recon_file_id, int recon_file_row_nbr, int recon_import_field_id, java.lang.String data_value_string) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for Reconciliation. This function should be called by each Import Script to save (or update) a specific value in the Import Tables. After validating the data, the Import Script loops through the incoming file and then calls this function for each data element of each row. The recon_file_row_nbr refers to the row number in the original file. The recon_import_field_id refers to the value from the recon_import_field table. This table has certain system-defined values, for which enumerated values are defined (RECON_IMPORT_FIELD_...). The user may also add additional fields using the GUI. These can be referenced by number. Security privilege 48101 (ACCESS_RECON_AVS_IMPORT_SAVE_DATA) is required. Toolkit function added in versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_row_nbr - The row number from the original incoming file.
- recon_import_field_id - The enumerated field id value (or the number for user-added fields).
- data_value_string - The string data value to save.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_SaveImportDataString

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; ODateTime dt; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); dt = ODateTime.dtNew(); if (FileID < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NUMBER.toInt(), "20001"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NAME.toInt(), "USD Account"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_ID.toInt(), 20001); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_AMOUNT.toInt(), 37.89); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_CREATION_DATE.toInt(), dt); } }

### `saveImportData`

```java
public static int saveImportData(int recon_file_id, int recon_file_row_nbr, int recon_import_field_id, ODateTime data_value_datetime) throws OException
```

In the Reconciliation Module, an Import Script is used to import data for Reconciliation. This function should be called by each Import Script to save (or update) a specific value in the Import Tables. After validating the data, the Import Script loops through the incoming file and then calls this function for each data element of each row. The recon_file_row_nbr refers to the row number in the original file. The recon_import_field_id refers to the value from the recon_import_field table. This table has certain system-defined values, for which enumerated values are defined (RECON_IMPORT_FIELD_...). The user may also add additional fields using the GUI. These can be referenced by number. Security privilege 48101 (ACCESS_RECON_AVS_IMPORT_SAVE_DATA) is required. Toolkit function added in versions 70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_file_id - The file id returned by startNewFile ().
- recon_file_row_nbr - The row number from the original incoming file.
- recon_import_field_id - The enumerated field id value (or the number for user-added fields).
- data_value_datetime - The double data value to save.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_SaveImportDataDateTime

**Example:** package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; ODateTime dt; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); dt = ODateTime.dtNew(); if (FileID < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NUMBER.toInt(), "20001"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NAME.toInt(), "USD Account"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_ID.toInt(), 20001); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_AMOUNT.toInt(), 37.89); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_CREATION_DATE.toInt(), dt); } }

### `runDefinition`

```java
public static int runDefinition(int recon_def_id) throws OException
```

No description documented.

**Parameters**
- recon_def_id -

**Throws**
- OException

**AvsFunction:** RECON_RunDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.runDefinition(20003); OConsole.oprint(retval); } }

### `runDefinition`

```java
public static int runDefinition(int recon_def_id, Table MatchDetails) throws OException
```

This function is used to automate processing in the Reconciliation Module. In order to use this capability, a Reconciliation Definition must be set up and all of the required data present. For example, there must be defined Import and System Queries and a Matching Script. The following steps (from the GUI) are followed in sequence: select the Definition, run the queries, align the data, match the data, and commit the matches. If the optional parameter MatchDetails is supplied, it will be filled with the match detail data. This table is in the same format as the Edit Match Details window shows, except for all alignment numbers. Security privilege 48120 (ACCESS_RECON_AVS_RUNDEFINITION) is required. Toolkit function has been added to V70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_def_id - The Definition id to run.
- MatchDetails - If present, this table will be filled in with the match detail data during processing.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_RunDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table matchDetails; matchDetails = table.tableNew(); retval = Recon.runDefinition(20003, matchDetails); OConsole.oprint(retval); matchDetails.viewTable(); matchDetails.destroy(); } }

### `runDefinitionQueries`

```java
public static int runDefinitionQueries(int recon_def_id, Table RefSideData, Table TgtSideData) throws OException
```

This function runs the queries from the specified Reconciliation Module Definition and returns the data to the script. In order to use this capability, a Reconciliation Definition must be set up. At a minimum, there must be defined Reference and Target side queries. If set up in the Definition, the Dataload script(s) will be run. The data returned in the two supplied tables is the same as the data that would appear on the GUI. Toolkit function has been added to V70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_def_id - The Definition id to use.
- RefSideData - This table will be filled in with data from the Reference Side query specified in the Definition.
- TgtSideData - This table will be filled in with data from the Target Side query specified in the Definition.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_RunDefinitionQueries

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table RefData, TgtData; RefData = Table.tableNew(); TgtData = Table.tableNew(); Recon.runDefinitionQueries(20003, RefData, TgtData); RefData.viewTable(); TgtData.viewTable(); RefData.destroy(); TgtData.destroy(); } }

### `deleteDefinition`

```java
public static int deleteDefinition(int recon_def_id) throws OException
```

This function is associated with the Reconciliation Module. The function can be used to delete a Reconciliation Definition from the database. A check will be made before deleting to ensure that this definition is not on any match detail records. Security: Security privilege 48013 (ACCESS_RECON_DEF_DELETE) is required. Toolkit function has been added to V70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_def_id - The Definition id to delete.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_DeleteDefinition

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteDefinition(20003); OConsole.oprint(retval); } }

### `updateInputMessageFileID`

```java
public static int updateInputMessageFileID(java.lang.String recon_filename, int recon_file_id) throws OException
```

This function is used to update the recon_file_id column in the recon_input_messages table. It is used when processing messages into the Recon Import Tables and will be called with the file id returned from startNewFile (). Security privilege 48150 (ACCESS_RECON_AVS_UPDATE_INPUTMSG_FILEID) is required. Toolkit function has been added to V70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- recon_filename - The unique key used to access the row in the recon_input_messages table.
- recon_file_id - The file id returned by startNewFile ().

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_UpdateInputMessageFileID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fieldrow, document_num, doc_output_seqnum, recon_file_id, recon_row_id, recon_import_field_id; String msg, msg_data1, filename; Table table, swiftdata, fieldlist; table = Util.NULL_TABLE; swiftdata = Util.NULL_TABLE; fieldlist = Util.NULL_TABLE; // get the list of import data fields fieldlist = Table.tableNew(); DBaseTable.loadFromDbWithSQL(fieldlist, "recon_import_field_id, recon_field_name", "recon_import_field", "recon_import_field_id > 95"); // get the messages from the output message table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "document_num, doc_output_seqnum, msg_data1, msg_text", "stldoc_output_messages", "1 = 1"); for (int row = 1; row <= table.getNumRows(); row++){ OConsole.oprint("processing row " + row + "\n"); msg = table.getClob( "msg_text", row); swiftdata = Recon.parseSwiftMessage(msg); if (swiftdata != Util.NULL_TABLE){ if (swiftdata.getNumRows() > 0){ // generate a filename document_num = table.getInt("document_num", row); doc_output_seqnum = table.getInt("doc_output_seqnum", row); msg_data1 = table.getString("msg_data1", row); filename = msg_data1 + "_" + document_num + "X" + doc_output_seqnum; OConsole.oprint("filename = " + filename + "\n"); // start the 'file' recon_file_id = Recon.startNewFile(filename, "", 20007, "Test Data"); if (recon_file_id < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } // save the document number Recon.saveImportData(recon_file_id, 1, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_DOCUMENT_NUM.toInt(), document_num); // loop through the columns to save the data for (int col = 1; col <= swiftdata.getNumCols(); col++){ fieldrow = fieldlist.unsortedFindString(2, swiftdata.getColName(col), SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (fieldrow > 0){ recon_import_field_id = fieldlist.getInt(1, fieldrow); Recon.saveImportData(recon_file_id, 1, recon_import_field_id, swiftdata.getString( col, 1)); } } // update the input message table with the file id Recon.updateInputMessageFileID(filename, recon_file_id); } swiftdata.destroy(); } } table.destroy(); fieldlist.destroy(); } }

### `updateOutputMessageFileID`

```java
public static int updateOutputMessageFileID(int document_num, int doc_output_seqnum, int recon_file_id) throws OException
```

This function is used to update the recon_file_id column in the stldoc_output_messages table. It is used when processing messages into the Recon Import Tables and will be called with the file id returned from startNewFile (). Security privilege 48151 (ACCESS_RECON_AVS_UPDATE_OUTPUTMSG_FILEID) is required. Toolkit finction has been added to V70R6+ In V70R6 and above, this function has been moved from scr_mlfuncs_notes.ml to scr_mlfuncs_services.ml

**Parameters**
- document_num - The document number part of the unique key used to access the row in the stldoc_output_messages table.
- doc_output_seqnum - The output sequence number part of the unique key used to access the row in the stldoc_output_messages table.
- recon_file_id - The file id returned by startNewFile ().

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED on success, and any OLF failure code on failure as appropriate.

**Throws**
- OException

**AvsFunction:** RECON_UpdateOutputMessageFileID

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fieldrow, document_num, doc_output_seqnum, recon_file_id, recon_row_id, recon_import_field_id; String msg, msg_data1, filename; Table table, swiftdata, fieldlist; table = Util.NULL_TABLE; swiftdata = Util.NULL_TABLE; fieldlist = Util.NULL_TABLE; // get the list of import data fields fieldlist = Table.tableNew(); DBaseTable.loadFromDbWithSQL(fieldlist, "recon_import_field_id, recon_field_name", "recon_import_field", "recon_import_field_id > 95"); // get the messages from the output message table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "document_num, doc_output_seqnum, msg_data1, msg_text", "stldoc_output_messages", "1 = 1"); for (int row = 1; row <= table.getNumRows(); row++){ OConsole.oprint("processing row " + row + "\n"); msg = table.getClob( "msg_text", row); swiftdata = Recon.parseSwiftMessage(msg); if (swiftdata != Util.NULL_TABLE){ if (swiftdata.getNumRows() > 0){ // generate a filename document_num = table.getInt("document_num", row); doc_output_seqnum = table.getInt("doc_output_seqnum", row); msg_data1 = table.getString("msg_data1", row); filename = msg_data1 + "_" + document_num + "X" + doc_output_seqnum; OConsole.oprint("filename = " + filename + "\n"); // start the 'file' recon_file_id = Recon.startNewFile(filename, "", 20007, "Test Data"); if (recon_file_id < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } // save the document number Recon.saveImportData(recon_file_id, 1, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_DOCUMENT_NUM.toInt(), document_num); // loop through the columns to save the data for (int col = 1; col <= swiftdata.getNumCols(); col++){ fieldrow = fieldlist.unsortedFindString(2, swiftdata.getColName(col), SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (fieldrow > 0){ recon_import_field_id = fieldlist.getInt(1, fieldrow); Recon.saveImportData(recon_file_id, 1, recon_import_field_id, swiftdata.getString( col, 1)); } } // update the output message table with the file id Recon.updateOutputMessageFileID(document_num, doc_output_seqnum, recon_file_id); } swiftdata.destroy(); } } table.destroy(); fieldlist.destroy(); } }

### `parseSwiftMessage`

```java
public static Table parseSwiftMessage(java.lang.String Message, Table Results) throws OException
```

No description documented.

**Throws**
- OException

### `parseSwiftMessage`

```java
public static Table parseSwiftMessage(java.lang.String Message) throws OException
```

No description documented.

**Throws**
- OException

### `saveImportField`

```java
public static int saveImportField(int recon_import_field_id, java.lang.String recon_field_name, java.lang.String recon_field_title, java.lang.String recon_field_desc, int ddata_data_type_id) throws OException
```

No description documented.

**Parameters**
- recon_import_field_id -
- recon_field_name -
- recon_field_title -
- recon_field_desc -
- ddata_data_type_id -

**Throws**
- OException

**AvsFunction:** RECON_SaveImportField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Recon.saveImportField(0, "Test2Name", "Test2Title", "Test2desc", DDATA_DATA_TYPE.DDATA_DATA_TYPE_STRING.toInt()); if (retval < 1){ Util.exitFail(); } } }

### `saveImportField`

```java
public static int saveImportField(int recon_import_field_id, java.lang.String recon_field_name, java.lang.String recon_field_title, java.lang.String recon_field_desc, int ddata_data_type_id, int amount_col_flag) throws OException
```

This function is called to insert or update a row in the recon_import_field table. If recon_import_field_id = 0, a new row is created. This function does not modify any of its arguments. The OpenJVS function allows the user to insert or update rows in the Recon Import Data Field table. This functionality is also available in the Ops Manager (Ops Manager => Reconciliation => Setup => Import Data Fields). In this window the user can set an additional parameter, "Reference," that cannot be set via the OpenJVS function. Security Privilege 48021 is required to run saveImportField . Ops Manager => Reconciliation => Setup => Import Data Fields. This window lets the user add, delete, or modify rows. In this window the user can set an additional parameter, "Reference," that cannot be set via the OpenJVS function.

**Parameters**
- recon_import_field_id - field id. If set to 0, a new row is created in recon_import_field. If set to an existing id, the corresponding row in the table will be updated. In this case, recon_import_field_id must be greater than or equal to 20000, because lesser values are system_defined and cannot be modified.
- recon_field_name - name. Maximum length is 32.
- recon_field_title - title. Maximum length is 32. recon_field_desc, - description. Maximum length is 255.
- recon_field_desc -
- ddata_data_type_id - data type. Valid values are: DDATA_DATA_TYPE.DDATA_DATA_TYPE_INT = 1, DDATA_DATA_TYPE.DDATA_DATA_TYPE_DOUBLE = 2, DDATA_DATA_TYPE.DDATA_DATA_TYPE_STRING = 3, DDATA_DATA_TYPE.DDATA_DATA_TYPE_DATE = 4, DDATA_DATA_TYPE.DDATA_DATA_TYPE_DATETIME = 5,
- amount_col_flag - optional - default value is 0. Valid values are TRUE(1) or FALSE (0).

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED and OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** RECON_SaveImportField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Recon.saveImportField(0, "Test2Name", "Test2Title", "Test2desc", DDATA_DATA_TYPE.DDATA_DATA_TYPE_STRING.toInt(), 1); if (retval < 1){ Util.exitFail(); } } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; FileID = Recon.startNewFile(FileName, FilePath, 20002); //no source if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); //... } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); //... } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt()); //... } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); if (FileID < 0) { OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); //... } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteImportFile(20003); OConsole.oprint(retval); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteImportRow(20003, 8); OConsole.oprint(retval); } }
```

```java
package com.customer.rkoche; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int FileID; String FileName, FilePath, Source; ODateTime dt; // start the file FileName = "Testfile_1.csv"; FilePath = "testdir"; Source = "Test Data"; FileID = Recon.startNewFile(FileName, FilePath, 20002, Source); dt = ODateTime.dtNew(); if (FileID < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } OConsole.oprint("Processing File ID " + FileID + "\n"); Recon.updateFileStatus(FileID, RECON_FILE_STATUS.RECON_FILE_STATUS_STARTED.toInt(), "Loading file"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NUMBER.toInt(), "20001"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_NAME.toInt(), "USD Account"); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_ACCOUNT_ID.toInt(), 20001); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_AMOUNT.toInt(), 37.89); Recon.saveImportData(FileID, 2, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_CREATION_DATE.toInt(), dt); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.runDefinition(20003); OConsole.oprint(retval); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; Table matchDetails; matchDetails = table.tableNew(); retval = Recon.runDefinition(20003, matchDetails); OConsole.oprint(retval); matchDetails.viewTable(); matchDetails.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table RefData, TgtData; RefData = Table.tableNew(); TgtData = Table.tableNew(); Recon.runDefinitionQueries(20003, RefData, TgtData); RefData.viewTable(); TgtData.viewTable(); RefData.destroy(); TgtData.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = Recon.deleteDefinition(20003); OConsole.oprint(retval); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fieldrow, document_num, doc_output_seqnum, recon_file_id, recon_row_id, recon_import_field_id; String msg, msg_data1, filename; Table table, swiftdata, fieldlist; table = Util.NULL_TABLE; swiftdata = Util.NULL_TABLE; fieldlist = Util.NULL_TABLE; // get the list of import data fields fieldlist = Table.tableNew(); DBaseTable.loadFromDbWithSQL(fieldlist, "recon_import_field_id, recon_field_name", "recon_import_field", "recon_import_field_id > 95"); // get the messages from the output message table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "document_num, doc_output_seqnum, msg_data1, msg_text", "stldoc_output_messages", "1 = 1"); for (int row = 1; row <= table.getNumRows(); row++){ OConsole.oprint("processing row " + row + "\n"); msg = table.getClob( "msg_text", row); swiftdata = Recon.parseSwiftMessage(msg); if (swiftdata != Util.NULL_TABLE){ if (swiftdata.getNumRows() > 0){ // generate a filename document_num = table.getInt("document_num", row); doc_output_seqnum = table.getInt("doc_output_seqnum", row); msg_data1 = table.getString("msg_data1", row); filename = msg_data1 + "_" + document_num + "X" + doc_output_seqnum; OConsole.oprint("filename = " + filename + "\n"); // start the 'file' recon_file_id = Recon.startNewFile(filename, "", 20007, "Test Data"); if (recon_file_id < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } // save the document number Recon.saveImportData(recon_file_id, 1, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_DOCUMENT_NUM.toInt(), document_num); // loop through the columns to save the data for (int col = 1; col <= swiftdata.getNumCols(); col++){ fieldrow = fieldlist.unsortedFindString(2, swiftdata.getColName(col), SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (fieldrow > 0){ recon_import_field_id = fieldlist.getInt(1, fieldrow); Recon.saveImportData(recon_file_id, 1, recon_import_field_id, swiftdata.getString( col, 1)); } } // update the input message table with the file id Recon.updateInputMessageFileID(filename, recon_file_id); } swiftdata.destroy(); } } table.destroy(); fieldlist.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int fieldrow, document_num, doc_output_seqnum, recon_file_id, recon_row_id, recon_import_field_id; String msg, msg_data1, filename; Table table, swiftdata, fieldlist; table = Util.NULL_TABLE; swiftdata = Util.NULL_TABLE; fieldlist = Util.NULL_TABLE; // get the list of import data fields fieldlist = Table.tableNew(); DBaseTable.loadFromDbWithSQL(fieldlist, "recon_import_field_id, recon_field_name", "recon_import_field", "recon_import_field_id > 95"); // get the messages from the output message table table = Table.tableNew(); DBaseTable.loadFromDbWithSQL(table, "document_num, doc_output_seqnum, msg_data1, msg_text", "stldoc_output_messages", "1 = 1"); for (int row = 1; row <= table.getNumRows(); row++){ OConsole.oprint("processing row " + row + "\n"); msg = table.getClob( "msg_text", row); swiftdata = Recon.parseSwiftMessage(msg); if (swiftdata != Util.NULL_TABLE){ if (swiftdata.getNumRows() > 0){ // generate a filename document_num = table.getInt("document_num", row); doc_output_seqnum = table.getInt("doc_output_seqnum", row); msg_data1 = table.getString("msg_data1", row); filename = msg_data1 + "_" + document_num + "X" + doc_output_seqnum; OConsole.oprint("filename = " + filename + "\n"); // start the 'file' recon_file_id = Recon.startNewFile(filename, "", 20007, "Test Data"); if (recon_file_id < 0){ OConsole.oprint("Error starting new file\n"); Util.exitFail(); } // save the document number Recon.saveImportData(recon_file_id, 1, RECON_IMPORT_FIELD.RECON_IMPORT_FIELD_DOCUMENT_NUM.toInt(), document_num); // loop through the columns to save the data for (int col = 1; col <= swiftdata.getNumCols(); col++){ fieldrow = fieldlist.unsortedFindString(2, swiftdata.getColName(col), SEARCH_CASE_ENUM.CASE_INSENSITIVE); if (fieldrow > 0){ recon_import_field_id = fieldlist.getInt(1, fieldrow); Recon.saveImportData(recon_file_id, 1, recon_import_field_id, swiftdata.getString( col, 1)); } } // update the output message table with the file id Recon.updateOutputMessageFileID(document_num, doc_output_seqnum, recon_file_id); } swiftdata.destroy(); } } table.destroy(); fieldlist.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Recon.saveImportField(0, "Test2Name", "Test2Title", "Test2desc", DDATA_DATA_TYPE.DDATA_DATA_TYPE_STRING.toInt()); if (retval < 1){ Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval = Recon.saveImportField(0, "Test2Name", "Test2Title", "Test2desc", DDATA_DATA_TYPE.DDATA_DATA_TYPE_STRING.toInt(), 1); if (retval < 1){ Util.exitFail(); } } }
```

## Provenance

Embedded pages: `Recon.html`, `Recon_1.html`
