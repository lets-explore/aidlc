# FileStore

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class FileStore extends java.lang.Object`

Class for handling FileStore methods. These methods allow the user to import and retrieve files.

## Constructors

### `FileStore`

```java
public FileStore()
```

No description documented.

## Methods

### `newRefTable`

```java
public static com.olf.openjvs.Table newRefTable() throws com.olf.openjvs.OException
```

Create table used as input for method updateInputFileReference(). MINIMUM_SYSTEM_VERSION: V14

**Returns:** Returns table with following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** SCRIPT_FILESTORE_NewInputFileRefTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `newWarningsTable`

```java
public static com.olf.openjvs.Table newWarningsTable() throws com.olf.openjvs.OException
```

Create table used as input for method importWarningsTable(). MINIMUM_SYSTEM_VERSION: V14

**Returns:** Table with following columns: file_ref_id INT64 file_warn_seq_id INTEGER file_warn_id INTEGER file_warn_text STRING file_warn_level_id INTEGER

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** SCRIPT_FILESTORE_NewInputFileWarningsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); // update file t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_level_id", row, 0); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); // mark file as deleted FileStore.deleteFile(file_ref_id, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFile`

```java
public static com.olf.openjvs.Table importFile(java.lang.String file_path, int file_type, int file_priority_id, boolean loadFileFlag) throws com.olf.openjvs.OException
```

Import external document into database. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000236

**Parameters**
- file_path - full pathname of file
- file_type - value from ref table INPUT_FILE_TYPE_TABLE
- file_priority_id - value from ref table INPUT_FILE_PRIORITY_TABLE
- loadFileFlag - if TRUE, actual file is imported into database. If FALSE, only the filename is stored.

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportInputFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importBuffer`

```java
public static com.olf.openjvs.Table importBuffer(java.lang.String dataBuffer, int dataBufferLength, INPUT_FILE_TYPE_ENUM file_type, INPUT_FILE_PRIORITY_ENUM file_priority_id) throws com.olf.openjvs.OException
```

Import external data buffer into the database. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000236

**Parameters**
- dataBuffer - Data Buffer containing the information to be stored in the database
- dataBufferLength - The length in bytes of the Data Buffer
- file_type - value from ref table INPUT_FILE_TYPE_TABLE
- file_priority_id - value from ref table INPUT_FILE_PRIORITY_TABLE

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportInputBuffer

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { String dataBuffer = "This is a test for the storage of a Data Buffer in the database"; int dataBufferLen = dataBuffer.length(); Table t = FileStore.newRefTable(); Table t1 = FileStore.importBuffer(dataBuffer, dataBufferLength INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_TXT, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importBuffer`

```java
public static com.olf.openjvs.Table importBuffer(java.lang.String dataBuffer, int dataBufferLength, MTS_FILE_STORE_TYPE_ENUM file_type, MTS_FILE_STORE_PRIORITY_ENUM file_priority_id) throws com.olf.openjvs.OException
```

Import external data buffer into the database. MINIMUM_SYSTEM_VERSION: V18 SECURITY: 1000236

**Parameters**
- dataBuffer - Data Buffer containing the information to be stored in the database
- dataBufferLength - The length in bytes of the Data Buffer
- file_type - value from ref table MTS_FILE_STORE_TYPE_TABLE
- file_priority_id - value from ref table MTS_FILE_STORE_PRIORITY_TABLE

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportInputBufferX

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputFileTest implements IScript { public void execute(IContainerContext context) throws OException { try { String dataBuffer = "This is a test for the storage of a Data Buffer in the database"; int dataBufferLen = dataBuffer.length(); Table t = FileStore.newRefTable(); Table t1 = FileStore.importBuffer(dataBuffer, dataBufferLen, MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_TXT, MTS_FILE_STORE_PRIORITY_ENUM.MTS_FILE_STORE_PRIORITY_LOW); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `getRefTable`

```java
public static com.olf.openjvs.Table getRefTable(long FileRefId) throws com.olf.openjvs.OException
```

Retrieve table with 1 row containing fields for input file. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000240

**Parameters**
- FileRefId - file reference id

**Returns:** Table with 1 row containing following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error

**AvsFunction:** SCRIPT_FILESTORE_GetInputFileRefTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile4 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // retrieve record Table t3 = FileStore.getRefTable(file_ref_id); t3.viewTable(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateRefTable`

```java
public static int updateRefTable(com.olf.openjvs.Table inputFileRec) throws com.olf.openjvs.OException
```

Update entries in input_file_ref table with values in input table. Table can be created by newRefTable() method. The following fields will be updated: "file_path" "file_name" "file_type" "file_seq_num" "file_sub_seq_num" "record_count" "account_id" "file_status_id" "file_priority_id" "file_application_id" "file_value_date" "file_creation_date" "originator_system" "originator_reference" "job_id" "cross_ref_id" MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000239

**Parameters**
- inputFileRec - Table of entries to be updated.

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to validation error or database error

**AvsFunction:** SCRIPT_FILESTORE_UpdateInputFileRefTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importWarningsTable`

```java
public static int importWarningsTable(long FileRefId, com.olf.openjvs.Table warnings) throws com.olf.openjvs.OException
```

Import warnings for an associated file_ref_id. This overwrites existing warnings,Takes as input table created by method newWarningsTable(); MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000242

**Parameters**
- FileRefId - file ref id
- warnings - table of warnings

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to validation or database errors

**AvsFunction:** SCRIPT_FILESTORE_ImportInputFileWarningsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); // update file t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); // mark file as deleted FileStore.deleteFile(file_ref_id, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `getFileAsString`

```java
public static java.lang.String getFileAsString(long FileRefId) throws com.olf.openjvs.OException
```

Returns imported file data as a null-terminated character string. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000240

**Parameters**
- FileRefId - file_ref_id

**Returns:** pointer to character string on success, null on failure.

**Throws**
- com.olf.openjvs.OException - OException due to database error

**AvsFunction:** SCRIPT_FILESTORE_GetInputFileAsString

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class INPUTFILE3 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); String text = FileStore.getFileAsString(file_ref_id); OConsole.oprint("File contents: " + text); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `getFile`

```java
public static int getFile(long FileRefId, java.lang.String TemporaryFileName) throws com.olf.openjvs.OException
```

Save imported file to the file system using the specified filename MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000240

**Parameters**
- FileRefId - file_ref_id
- TemporaryFileName - new file name of file exported from database

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to error

**AvsFunction:** SCRIPT_FILESTORE_GetInputFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteFile`

```java
public static int deleteFile(long file_ref_id, int realDelete) throws com.olf.openjvs.OException
```

Delete entry in input_file_ref table and corresponding data. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000238

**Parameters**
- file_ref_id - file_ref_id
- realDelete - If TRUE, entry is removed from database. IF FALSE, entry is marked with status 'Deleted'

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException

**AvsFunction:** SCRIPT_FILESTORE_DeleteInputFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); // update file t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); // mark file as deleted FileStore.deleteFile(file_ref_id, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteFilesByQid`

```java
public static int deleteFilesByQid(int QueryID, int realDelete) throws com.olf.openjvs.OException
```

Delete entries in input_file_ref table. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000238

**Parameters**
- QueryID - query unique id for a set of file_ref_id's to delete
- realDelete - if TRUE, delete entries from database. If FALSE, mark entries with status 'Deleted'

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to error

**AvsFunction:** SCRIPT_FILESTORE_DeleteInputFilesByQid

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile6 implements IScript { public void execute(IContainerContext context) throws OException { try { int queryID = Query.run("InputFilesForDeletion"); FileStore.deleteFilesByQid(queryID, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `purge`

```java
public static int purge(com.olf.openjvs.ODateTime retain_date) throws com.olf.openjvs.OException
```

Purge rows from input_file_ref_h, input_file_warnings, and input_file_data tables. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000237

**Parameters**
- retain_date - date specifies which rows to retain in input_file_ref_h table.

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to database error

**AvsFunction:** SCRIPT_FILESTORE_PurgeInputFiles

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile5 implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime retain_date = ODateTime.strToDateTime("01-31-1999"); FileStore.purge(retain_date); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `newExpFileDefinitionTable`

```java
public static com.olf.openjvs.Table newExpFileDefinitionTable() throws com.olf.openjvs.OException
```

Create table with columns: exp_def_id Y INTEGER exp_def_name Y STRING exp_def_desc STRING exp_def_directory BIGSTRING exp_def_filename STRING exp_def_file_type_id INTEGER exp_def_sender STRING exp_def_status INTEGER (member of INPUT_FILE_STATUS_ENUM) file_priority_id int file_application_id int personnel_id INTEGER last_update TIMESTAMP MINIMUM_SYSTEM_VERSION: V14

**Returns:** table

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** SCRIPT_FILESTORE_NewExpFileDefinitionTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `newExpFileAccountsTable`

```java
public static com.olf.openjvs.Table newExpFileAccountsTable() throws com.olf.openjvs.OException
```

Create table with columns: exp_def_id INTEGER exp_account_seq_id INTEGER exp_account_number STRING exp_account_id INTEGER exp_account_status INTEGER (1 or 0) MINIMUM_SYSTEM_VERSION: V14

**Returns:** table

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** SCRIPT_FILESTORE_NewExpFileAccountsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, 1); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `getExpFileDefinitionTable`

```java
public static com.olf.openjvs.Table getExpFileDefinitionTable(java.lang.String ExpFileDefName) throws com.olf.openjvs.OException
```

Retrieve single row from input_exp_file table MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ExpFileDefName - expected file definition name

**Returns:** Table on success NULL on failure

**Throws**
- com.olf.openjvs.OException - OException on database error

**AvsFunction:** SCRIPT_FILESTORE_GetExpFileDefinitionTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `getExpFileAccountsTable`

```java
public static com.olf.openjvs.Table getExpFileAccountsTable(java.lang.String ExpFileDefName) throws com.olf.openjvs.OException
```

Retrieve table of entries in input_exp_account related to specified Expected Def name MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- ExpFileDefName - expected file definition name

**Returns:** Table on success, NULL on failure

**Throws**
- com.olf.openjvs.OException - OException on database error

**AvsFunction:** SCRIPT_FILESTORE_GetExpFileAccountsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateExpFileDefinition`

```java
public static int updateExpFileDefinition(com.olf.openjvs.Table DefinitionTable, com.olf.openjvs.Table AccountsTable) throws com.olf.openjvs.OException
```

Insert or update single row specified in input table DefinitionTable. Accounts Table is optional. Tables are created by methods newExpFileDefinitionTable() and newExpFileAccountsTable(). MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000243

**Parameters**
- DefinitionTable - table containing single entry to insert or update in input_exp_file table.
- AccountsTable - Optional table containing associated entries for input_exp_account. Previous entries will be deleted.

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException on database or validation error

**AvsFunction:** SCRIPT_FILESTORE_UpdateExpFileDefinition

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `deleteExpFileDefinition`

```java
public static int deleteExpFileDefinition(java.lang.String ExpFileDefName) throws com.olf.openjvs.OException
```

Delete entry in input_exp_file table. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 1000244

**Parameters**
- ExpFileDefName - Name of Expected File Definition

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException if function fails for any reason

**AvsFunction:** SCRIPT_FILESTORE_DeleteExpFileDefinition

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { // make unique name Table result_table = Table.tableNew(""); DBase.runSqlFillTable("select max(exp_def_id) from input_exp_file", result_table); int exp_def_id = result_table.getInt(1,1); exp_def_id++; Table t = FileStore.newExpFileDefinitionTable(); String name = "Expected File Def " + exp_def_id; t.addRow(); t.setString("exp_def_name", 1, name); t.setString("exp_def_desc", 1, "Desc for " + name); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 0); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable(name); Table t4 = FileStore.getExpFileAccountsTable(name); t3.viewTable(); t4.viewTable(); // delete FileStore.deleteExpFileDefinition(name); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateFileStatus`

```java
public static int updateFileStatus(long FileRefId, MTS_FILE_STORE_STATUS_ENUM FileStatusId) throws com.olf.openjvs.OException
```

Update the file status of a single entry in input_file_ref table. MINIMUM_SYSTEM_VERSION: V14 SECURITY: 1000239

**Parameters**
- FileRefId - file reference id
- FileStatusId - file status - member of INPUT_FILE_STATUS_ENUM

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException if method fails for any reason

**AvsFunction:** SCRIPT_FILESTORE_UpdateFileStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile8 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), false); long file_ref_id = t.getInt64(1, 1); // update status again FileStore.updateFileStatus(file_ref_id, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_VALIDATE); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V12.2 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V12.2 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate()); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V12.3 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate - Date use to indicate the data creation order (optional parameter).
- origSystem -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate()); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V14.2 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate - Date use to indicate the data creation order (optional parameter).
- origSystem - String use to indicate where the data originated from (optional parameter).
- origReference -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import"); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference, java.lang.String jobID) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V14.2 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate - Date use to indicate the data creation order (optional parameter).
- origSystem - String use to indicate where the data originated from (optional parameter).
- origReference - String use to indicate an originator reference (optional parameter).
- jobID -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_if INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC"); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, INPUT_FILE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, INPUT_FILE_PRIORITY_ENUM filePriority, INPUT_FILE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference, java.lang.String jobID, long crossRefId) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V15.0 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum INPUT_FILE_TYPE_ENUM
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum INPUT_FILE_PRIORITY_ENUM
- applicationId - value form enum INPUT_FILE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate - Date use to indicate the data creation order (optional parameter).
- origSystem - String use to indicate where the data originated from (optional parameter).
- origReference - String use to indicate an originator reference (optional parameter).
- jobID - String use to indicate an OpenConnect Job ID (optional parameter).
- crossRefId -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetail

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC", "testJobID", 20123); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference, java.lang.String jobID) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `importFileDetail`

```java
public static com.olf.openjvs.Table importFileDetail(java.lang.String fileFullPath, MTS_FILE_STORE_TYPE_ENUM fileType, int fileSeqNum, int fileSubSeq, int recordCount, int accountId, MTS_FILE_STORE_PRIORITY_ENUM filePriority, MTS_FILE_STORE_APP_ENUM applicationId, boolean loadFileFlag, int fileValueDate, int fileCreationDate, java.lang.String origSystem, java.lang.String origReference, java.lang.String jobID, long crossRefId) throws com.olf.openjvs.OException
```

Import external files into database for processing. MINIMUM_SYSTEM_VERSION: V18 SECURITY: 1000236

**Parameters**
- fileFullPath - full pathname of file
- fileType - value from enum MTS_FILE_STORE_TYPE_TABLE
- fileSeqNum - file sequence number
- fileSubSeq - file sub-sequence number
- recordCount - record count
- accountId - account id
- filePriority - value from enum MTS_FILE_STORE_PRIORITY_ENUM
- applicationId - value form enum MTS_FILE_STORE_APP_ENUM
- loadFileFlag - if TRUE, actual file is imported into database.
- fileValueDate - Date use to indicate the processing/value order (optional parameter).
- fileCreationDate - Date use to indicate the data creation order (optional parameter).
- origSystem - String use to indicate where the data originated from (optional parameter).
- origReference - String use to indicate an originator reference (optional parameter).
- jobID - String use to indicate an OpenConnect Job ID (optional parameter).
- crossRefId -

**Returns:** ON success, Table with 1 row containing the following columns: file_ref_id INT64 file_path BIG_STRING file_name STRING file_type INTEGER file_seq_num INTEGER file_sub_seq_num INTEGER official_business_date DATE_TIME record_count INTEGER account_id INTEGER file_status_id INTEGER file_priority_id INTEGER file_application STRING file_data_status_id INTEGER loaded_date DATE_TIME personnel_id INTEGER last_update DATE_TIME file_value_date DATE_TIME file_creation_date DATE_TIME originator_system STRING originator_reference STRING job_id STRING cross_ref_id INT64

**Throws**
- com.olf.openjvs.OException - OException if database error or validation error

**AvsFunction:** SCRIPT_FILESTORE_ImportFileDetailX

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_940, 1, 10, 10, 0, MTS_FILE_STORE_PRIORITY_ENUM.MTS_FILE_STORE_PRIORITY_LOW, MTS_FILE_STORE_APP_ENUM.MTS_FILE_STORE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC", "testJobID", 20123); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateExpFileAccount`

```java
public static int updateExpFileAccount(boolean deleteFlag, java.lang.String ExpFileDefName, java.lang.String AccountName, int AccountID, int AccountStatus) throws com.olf.openjvs.OException
```

Update or delete Expected File Account entry in input_exp_account table. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 1000243

**Parameters**
- deleteFlag - if TRUE, delete account entry, otherwise update it,
- ExpFileDefName - Expected File Definiton nam
- AccountName - Account name to be deleted or updated
- AccountID - Account ID
- AccountStatus - Account Status

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException

**AvsFunction:** SCRIPT_FILESTORE_UpdateExpFileAccount

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile10 implements IScript { public void execute(IContainerContext context) throws OException { try { // make unique name Table result_table = Table.tableNew(""); DBase.runSqlFillTable("select max(exp_def_id) from input_exp_file", result_table); int exp_def_id = result_table.getInt(1,1); exp_def_id++; Table t = FileStore.newExpFileDefinitionTable(); String name = "Expected File Def " + exp_def_id; t.addRow(); t.setString("exp_def_name", 1, name); t.setString("exp_def_desc", 1, "Desc for " + name); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); int row = t2.addRow(); t2.setString("exp_account_number", row, "acct 1001"); t2.setInt("exp_account_id", row, 0); t2.setInt("exp_account_status", row, 0); row = t2.addRow(); t2.setString("exp_account_number", row, "acct 1002"); t2.setInt("exp_account_id", row, 0); t2.setInt("exp_account_status", row, 0); // create definition and accounts FileStore.updateExpFileDefinition(t, t2); // update account FileStore.updateExpFileAccount(false, name, "acct 1002", 1, 1); FileStore.updateExpFileAccount(true, name, "acct 1001", 0, 0); Table t3 = FileStore.getExpFileAccountsTable(name); t3.viewTable(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `purgeByFileType`

```java
public static int purgeByFileType( MTS_FILE_STORE_TYPE_ENUM fileType, int retain_date) throws com.olf.openjvs.OException
```

Purge rows from input_file_ref_h, input_file_warnings, and input_file_data tables. MINIMUM_SYSTEM_VERSION: V12 SECURITY: 1000237

**Parameters**
- fileType - member of enum INPUT_FILE_TYPE_ENUM
- retain_date - Business Date of oldest records to keep

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException

**AvsFunction:** SCRIPT_FILESTORE_PurgeInputFilesByFileType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile11 implements IScript { public void execute(IContainerContext context) throws OException { try { int retain_date = ODateTime.strDateTimeToDate("01-31-1999"); FileStore.purgeByFileType(INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, retain_date); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `appendWarningsTable`

```java
public static int appendWarningsTable(long FileRefId, com.olf.openjvs.Table warnings) throws com.olf.openjvs.OException
```

Save warnings for an associated file_ref_id without overwriting existing warnings. Takes as input table created by method newWarningsTable(); MINIMUM_SYSTEM_VERSION: V12 SECURITY: 1000242

**Parameters**
- FileRefId - file ref id
- warnings - table of warnings

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException due to security failure or database error.

**AvsFunction:** SCRIPT_FILESTORE_AppendInputFileWarningsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class InputFile20 implements IScript { public void execute(IContainerContext context) throws OException { Table warningsTable = null; try { // import file Table importFileRef = FileStore.importFile("b:\\file.sql", 1, // file type 1, // file priority true); // import file into db long file_ref_id = importFileRef.getInt64(1, 1); // add warnings warningsTable = FileStore.newWarningsTable(); int row = warningsTable.addRow(); // save 1st set of warnings warningsTable.setInt("file_warn_id", row, 1); warningsTable.setString("file_warn_text", row, "Warning Msg"); warningsTable.setInt("file_warn_level_id", row, 2); FileStore.appendWarningsTable(file_ref_id, warningsTable); // append 2nd set of warnings warningsTable.setInt("file_warn_id", row, 1); warningsTable.setString("file_warn_text", row, "Warning Msg #2"); warningsTable.setInt("file_warn_level_id", row, 2); FileStore.appendWarningsTable(file_ref_id, warningsTable); OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); } catch(OException e) { if(warningsTable != null) warningsTable.viewTable(); OConsole.oprint("Error: " + e.getMessage()); } } }

### `swiftImportFile`

```java
@Deprecated public static long swiftImportFile(java.lang.String fileDir, java.lang.String fileName, INPUT_FILE_TYPE_ENUM fileType, INPUT_FILE_APP_ENUM applicationId, int fileDataLen, java.lang.String fileData) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- fileDir - file directory
- fileName - file name
- fileType - file type
- applicationId - application id
- fileDataLen - length of data
- fileData - data

**Returns:** Returns file_ref_id on success. Returns OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException due to security failure, parameter validatoin error, or database error.

**AvsFunction:** SCRIPT_FILESTORE_SwiftImportFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class filestore_swift implements IScript { public void execute(IContainerContext context) throws OException { try { long file_ref_id; int fileDataLen; String fileData; // import file however you want. This is test data. fileData = "TestFileData"; fileDataLen = fileData.length(); // import file file_ref_id = FileStore.swiftImportFile( "b:\\", "file.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, fileDataLen, fileData); OConsole.oprint("Created file ref id: " + file_ref_id); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `swiftImportFile`

```java
public static long swiftImportFile(java.lang.String fileDir, java.lang.String fileName, MTS_FILE_STORE_TYPE_ENUM fileType, MTS_FILE_STORE_APP_ENUM applicationId, int fileDataLen, java.lang.String fileData) throws com.olf.openjvs.OException
```

Import a string containing contents of an external document into database. MINIMUM_SYSTEM_VERSION: V18 SECURITY: 1000236

**Parameters**
- fileDir - file directory
- fileName - file name
- fileType - value from ref table MTS_FILE_STORE_TYPE_TABLE
- applicationId - value from ref table MTS_FILE_STORE_APP_TABLE
- fileDataLen - length of data
- fileData - data

**Returns:** Returns file_ref_id on success. Returns OLF_RETURN_APP_FAILURE on failure.

**Throws**
- com.olf.openjvs.OException - OException due to security failure, parameter validatoin error, or database error.

**AvsFunction:** SCRIPT_FILESTORE_SwiftImportFileX

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class filestore_swift implements IScript { public void execute(IContainerContext context) throws OException { try { long file_ref_id; int fileDataLen; String fileData; // import file however you want. This is test data. fileData = "TestFileData"; fileDataLen = fileData.length(); // import file file_ref_id = FileStore.swiftImportFile( "b:\\", "file.txt", MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_940, MTS_FILE_STORE_APP_ENUM.MTS_FILE_STORE_APP_SWIFT_STMT, fileDataLen, fileData); OConsole.oprint("Created file ref id: " + file_ref_id); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `lockFile`

```java
public static int lockFile(long FileRefId) throws com.olf.openjvs.OException
```

This function prevents a file from being accessed via the method FileStore.getFile(). While a file is locked, FileStore.getFile() will throw an exception when attempting to retrieve that file. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000272

**Parameters**
- FileRefId - file reference id

**Returns:** OLF_RETURN_SUCCEED, OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException if user doesn't have permission, or input is invalid, or file does not exist.

**AvsFunction:** SCRIPT_FILESTORE_LockFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class fileStoreLockFil_OTK_sample implements IScript { public void execute(IContainerContext context) throws OException { Table t1; long file_ref_id=0; try { OConsole.oprint("Attempt importFile:\n"); t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); file_ref_id = t1.getInt64("file_ref_id", 1); OConsole.oprint("New file ref id: " + file_ref_id + "\n"); } catch(OException e) { OConsole.oprint("Error: importFile: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt lockFile1:\n"); FileStore.lockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: lockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile1 (THIS WILL THROW EXCEPTION): \n"); FileStore.getFile(file_ref_id, "c:\\TestFile1"); } catch(OException e) { OConsole.oprint("Error: getFile1:" + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt unlockFile1: \n"); FileStore.unlockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: unlockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile2: \n"); FileStore.getFile(file_ref_id, "c:\\TestFile2"); } catch(OException e) { OConsole.oprint("Error: getFile2:" + e.getMessage() + "\n"); } } }

### `unlockFile`

```java
public static int unlockFile(long FileRefId) throws com.olf.openjvs.OException
```

This function unlocks a file that was locked by FileStore.lockFile(). It allows a file to be accessed via the method FileStore.getFile(). While a file is locked, FileStore.getFile() will throw an exception when attempting to retrieve that file. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000272

**Parameters**
- FileRefId - file reference id

**Returns:** OLF_RETURN_SUCCEED, OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - Throws exception if user doesn't have permission, or input is invalid, or file does not exist.

**AvsFunction:** SCRIPT_FILESTORE_UnlockFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class fileStoreLockFil_OTK_sample implements IScript { public void execute(IContainerContext context) throws OException { Table t1; long file_ref_id=0; try { OConsole.oprint("Attempt importFile:\n"); t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); file_ref_id = t1.getInt64("file_ref_id", 1); OConsole.oprint("New file ref id: " + file_ref_id + "\n"); } catch(OException e) { OConsole.oprint("Error: importFile: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt lockFile1:\n"); FileStore.lockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: lockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile1 (THIS WILL THROW EXCEPTION): \n"); FileStore.getFile(file_ref_id, "c:\\TestFile1"); } catch(OException e) { OConsole.oprint("Error: getFile1:" + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt unlockFile1: \n"); FileStore.unlockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: unlockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile2: \n"); FileStore.getFile(file_ref_id, "c:\\TestFile2"); } catch(OException e) { OConsole.oprint("Error: getFile2:" + e.getMessage() + "\n"); } } }

### `appendWarning`

```java
public static int appendWarning(long FileRefId, MTS_FILE_STORE_DATA_WARN_ENUM FileWarnId, MTS_FILE_STORE_WARN_LEVEL_ENUM FileWarnLevelId, java.lang.String WarningText) throws com.olf.openjvs.OException
```

This method will save a single warning message for an associated file_ref_id without overwriting any existing warnings MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- FileRefId - Unique ID for warning record
- FileWarnId - Warning code enumeration INPUT_DATA_WARN_ENUM
- FileWarnLevelId - Warning level enumeration INPUT_DATA_WARN_LEVEL_ENUM
- WarningText - Text for the warning message to be stored

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid or unsupported Warning Code. Invalid or unsupported Warning Level. Internal Error.

**AvsFunction:** SCRIPT_FILESTORE_AppendInputFileWarning

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestInputFile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table importFileRef = FileStore.importFile("c:\\swift\\file.sql", 1, // file type 1, // file priority true); // import file into db OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); long file_ref_id = importFileRef.getInt64(1, 1); // save example Information Message FileStore.appendWarning(file_ref_id, INPUT_DATA_WARN_ENUM.IDW_UNKNOWN_FILE_IMPORT_STATUS, INPUT_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_INFORMATION, "Info Msg - Unknown File Import Status"); // save example Warning Message FileStore.appendWarning(file_ref_id, INPUT_DATA_WARN_ENUM.IDW_TECHNICAL_ISSUES, INPUT_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_WARNING, "Warning Msg - Technical Issue"); OConsole.oprint("Created two (example) warning messages associated with the file import.\n"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateFileCrossRef`

```java
public static int updateFileCrossRef(long FileRefId, long FileCrossRefId) throws com.olf.openjvs.OException
```

Update the file cross reference id of a single entry in input_file_ref table. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- FileRefId - file reference id
- FileCrossRefId - file cross reference id

**Returns:** OLF_RETURN_SUCCEED OLF_RETURN_APP_FAILURE

**Throws**
- com.olf.openjvs.OException - OException if method fails for any reason

**AvsFunction:** SCRIPT_FILESTORE_UpdateFileCrossRef

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile8 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), false); long file_ref_id = t.getInt64(1, 1); // update cross reference id FileStore.updateFileCrossRef(file_ref_id, 99); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } }

### `insertFileStoreMessageType`

```java
public static int insertFileStoreMessageType(long FileRefId, MTS_FILE_STORE_TYPE_ENUM MessageTypeId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); // update file t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_level_id", row, 0); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); // mark file as deleted FileStore.deleteFile(file_ref_id, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { String dataBuffer = "This is a test for the storage of a Data Buffer in the database"; int dataBufferLen = dataBuffer.length(); Table t = FileStore.newRefTable(); Table t1 = FileStore.importBuffer(dataBuffer, dataBufferLength INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_TXT, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputFileTest implements IScript { public void execute(IContainerContext context) throws OException { try { String dataBuffer = "This is a test for the storage of a Data Buffer in the database"; int dataBufferLen = dataBuffer.length(); Table t = FileStore.newRefTable(); Table t1 = FileStore.importBuffer(dataBuffer, dataBufferLen, MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_TXT, MTS_FILE_STORE_PRIORITY_ENUM.MTS_FILE_STORE_PRIORITY_LOW); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile4 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // retrieve record Table t3 = FileStore.getRefTable(file_ref_id); t3.viewTable(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); // update file t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); // mark file as deleted FileStore.deleteFile(file_ref_id, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class INPUTFILE3 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); String text = FileStore.getFileAsString(file_ref_id); OConsole.oprint("File contents: " + text); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile1 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newRefTable(); Table t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); t1.copyTableToTable(t); t.setInt("file_seq_num", 1, 10); t.setInt("file_sub_seq_num", 1, 100); t.setInt("record_count", 1, 5); t.setInt("file_application_id", 1, 1); FileStore.updateRefTable(t); long file_ref_id = t.getInt64(1, 1); FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile6 implements IScript { public void execute(IContainerContext context) throws OException { try { int queryID = Query.run("InputFilesForDeletion"); FileStore.deleteFilesByQid(queryID, 0); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile5 implements IScript { public void execute(IContainerContext context) throws OException { try { ODateTime retain_date = ODateTime.strToDateTime("01-31-1999"); FileStore.purge(retain_date); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { Table t = FileStore.newExpFileDefinitionTable(); t.addRow(); t.setString("exp_def_name", 1, "Expected File Def 1"); t.setString("exp_def_desc", 1, "Expected File Def 1"); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, 1); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 1); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable("Expected File Def 1"); Table t4 = FileStore.getExpFileAccountsTable("Expected File Def 1"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile2 implements IScript { public void execute(IContainerContext context) throws OException { try { // make unique name Table result_table = Table.tableNew(""); DBase.runSqlFillTable("select max(exp_def_id) from input_exp_file", result_table); int exp_def_id = result_table.getInt(1,1); exp_def_id++; Table t = FileStore.newExpFileDefinitionTable(); String name = "Expected File Def " + exp_def_id; t.addRow(); t.setString("exp_def_name", 1, name); t.setString("exp_def_desc", 1, "Desc for " + name); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); t2.addRow(); t2.setString("exp_account_number", 1, "acct 1001"); t2.setInt("exp_account_id", 1, 0); t2.setInt("exp_account_status", 1, 0); FileStore.updateExpFileDefinition(t, t2); Table t3 = FileStore.getExpFileDefinitionTable(name); Table t4 = FileStore.getExpFileAccountsTable(name); t3.viewTable(); t4.viewTable(); // delete FileStore.deleteExpFileDefinition(name); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile8 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), false); long file_ref_id = t.getInt64(1, 1); // update status again FileStore.updateFileStatus(file_ref_id, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_VALIDATE); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate()); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate()); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import"); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC"); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, 1, 10, 10, 0, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC", "testJobID", 20123); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFileDetail("b:\\swift.txt", MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_940, 1, 10, 10, 0, MTS_FILE_STORE_PRIORITY_ENUM.MTS_FILE_STORE_PRIORITY_LOW, MTS_FILE_STORE_APP_ENUM.MTS_FILE_STORE_APP_SWIFT_STMT, true, Util.getBusinessDate(), Util.getBusinessDate(), "Manual File Import", "Manual Reference ABC", "testJobID", 20123); long file_ref_id = t.getInt64(1, 1); // save imported file under new file name FileStore.getFile(file_ref_id, "b:\\NEW_FILE.TXT"); // add warnings Table t2 = FileStore.newWarningsTable(); int row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg"); t2.setInt("file_warn_level_id", row, 2); row = t2.addRow(); t2.setInt("file_warn_id", row, 1); t2.setString("file_warn_text", row, "Warning Msg #2"); t2.setInt("file_warn_level_id", row, 2); FileStore.importWarningsTable(file_ref_id, t2); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile10 implements IScript { public void execute(IContainerContext context) throws OException { try { // make unique name Table result_table = Table.tableNew(""); DBase.runSqlFillTable("select max(exp_def_id) from input_exp_file", result_table); int exp_def_id = result_table.getInt(1,1); exp_def_id++; Table t = FileStore.newExpFileDefinitionTable(); String name = "Expected File Def " + exp_def_id; t.addRow(); t.setString("exp_def_name", 1, name); t.setString("exp_def_desc", 1, "Desc for " + name); t.setString("exp_def_directory", 1, "c:\\files"); t.setString("exp_def_filename", 1, "swift1.txt"); t.setInt("exp_def_file_type_id", 1, INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt()); t.setString("exp_def_sender", 1, "BankOfNarnia"); t.setInt("exp_def_status", 1, INPUT_FILE_STATUS_ENUM.INPUT_FILE_STATUS_GOOD_LOAD.toInt()); t.setInt("file_priority_id", 1, INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt()); t.setInt("file_application_id", 1, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT.toInt()); Table t2 = FileStore.newExpFileAccountsTable(); int row = t2.addRow(); t2.setString("exp_account_number", row, "acct 1001"); t2.setInt("exp_account_id", row, 0); t2.setInt("exp_account_status", row, 0); row = t2.addRow(); t2.setString("exp_account_number", row, "acct 1002"); t2.setInt("exp_account_id", row, 0); t2.setInt("exp_account_status", row, 0); // create definition and accounts FileStore.updateExpFileDefinition(t, t2); // update account FileStore.updateExpFileAccount(false, name, "acct 1002", 1, 1); FileStore.updateExpFileAccount(true, name, "acct 1001", 0, 0); Table t3 = FileStore.getExpFileAccountsTable(name); t3.viewTable(); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile11 implements IScript { public void execute(IContainerContext context) throws OException { try { int retain_date = ODateTime.strDateTimeToDate("01-31-1999"); FileStore.purgeByFileType(INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, retain_date); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class InputFile20 implements IScript { public void execute(IContainerContext context) throws OException { Table warningsTable = null; try { // import file Table importFileRef = FileStore.importFile("b:\\file.sql", 1, // file type 1, // file priority true); // import file into db long file_ref_id = importFileRef.getInt64(1, 1); // add warnings warningsTable = FileStore.newWarningsTable(); int row = warningsTable.addRow(); // save 1st set of warnings warningsTable.setInt("file_warn_id", row, 1); warningsTable.setString("file_warn_text", row, "Warning Msg"); warningsTable.setInt("file_warn_level_id", row, 2); FileStore.appendWarningsTable(file_ref_id, warningsTable); // append 2nd set of warnings warningsTable.setInt("file_warn_id", row, 1); warningsTable.setString("file_warn_text", row, "Warning Msg #2"); warningsTable.setInt("file_warn_level_id", row, 2); FileStore.appendWarningsTable(file_ref_id, warningsTable); OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); } catch(OException e) { if(warningsTable != null) warningsTable.viewTable(); OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class filestore_swift implements IScript { public void execute(IContainerContext context) throws OException { try { long file_ref_id; int fileDataLen; String fileData; // import file however you want. This is test data. fileData = "TestFileData"; fileDataLen = fileData.length(); // import file file_ref_id = FileStore.swiftImportFile( "b:\\", "file.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940, INPUT_FILE_APP_ENUM.INPUT_FILE_APP_SWIFT_STMT, fileDataLen, fileData); OConsole.oprint("Created file ref id: " + file_ref_id); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class filestore_swift implements IScript { public void execute(IContainerContext context) throws OException { try { long file_ref_id; int fileDataLen; String fileData; // import file however you want. This is test data. fileData = "TestFileData"; fileDataLen = fileData.length(); // import file file_ref_id = FileStore.swiftImportFile( "b:\\", "file.txt", MTS_FILE_STORE_TYPE_ENUM.FILE_STORE_TYPE_940, MTS_FILE_STORE_APP_ENUM.MTS_FILE_STORE_APP_SWIFT_STMT, fileDataLen, fileData); OConsole.oprint("Created file ref id: " + file_ref_id); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class fileStoreLockFil_OTK_sample implements IScript { public void execute(IContainerContext context) throws OException { Table t1; long file_ref_id=0; try { OConsole.oprint("Attempt importFile:\n"); t1 = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); file_ref_id = t1.getInt64("file_ref_id", 1); OConsole.oprint("New file ref id: " + file_ref_id + "\n"); } catch(OException e) { OConsole.oprint("Error: importFile: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt lockFile1:\n"); FileStore.lockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: lockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile1 (THIS WILL THROW EXCEPTION): \n"); FileStore.getFile(file_ref_id, "c:\\TestFile1"); } catch(OException e) { OConsole.oprint("Error: getFile1:" + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt unlockFile1: \n"); FileStore.unlockFile(file_ref_id); } catch(OException e) { OConsole.oprint("Error: unlockFile1: " + e.getMessage() + "\n"); } try { OConsole.oprint("Attempt getFile2: \n"); FileStore.getFile(file_ref_id, "c:\\TestFile2"); } catch(OException e) { OConsole.oprint("Error: getFile2:" + e.getMessage() + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestInputFile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table importFileRef = FileStore.importFile("c:\\swift\\file.sql", 1, // file type 1, // file priority true); // import file into db OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); long file_ref_id = importFileRef.getInt64(1, 1); // save example Information Message FileStore.appendWarning(file_ref_id, INPUT_DATA_WARN_ENUM.IDW_UNKNOWN_FILE_IMPORT_STATUS, INPUT_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_INFORMATION, "Info Msg - Unknown File Import Status"); // save example Warning Message FileStore.appendWarning(file_ref_id, INPUT_DATA_WARN_ENUM.IDW_TECHNICAL_ISSUES, INPUT_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_WARNING, "Warning Msg - Technical Issue"); OConsole.oprint("Created two (example) warning messages associated with the file import.\n"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class inputfile8 implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table t = FileStore.importFile("b:\\swift.txt", INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_940.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), false); long file_ref_id = t.getInt64(1, 1); // update cross reference id FileStore.updateFileCrossRef(file_ref_id, 99); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } }
```

## Provenance

Embedded pages: `FileStore.html`, `FileStore_1.html`
