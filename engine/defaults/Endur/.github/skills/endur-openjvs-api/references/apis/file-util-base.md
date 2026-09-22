# FileUtilBase

**Package:** `com.olf.openjvs.fnd`  
**Kind:** class  
**Declaration:** `public class FileUtilBase extends java.lang.Object`

No class-level description documented.

## Constructors

### `FileUtilBase`

```java
public FileUtilBase()
```

No description documented.

## Methods

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file) throws OException
```

No description documented.

**Parameters**
- source_file -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

No description documented.

**Parameters**
- source_file -
- dest_dir_node_path -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -
- comment -

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference, comment); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `importFileToDB`

```java
public static int importFileToDB(java.lang.String source_file, java.lang.String dest_dir_node_path, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Imports disk files into the database and allows them to be browsed via the Directory Manager window. Once stored these templates can be exported or deleted. See also FileUtilBase.ExportFileFileFromDB and FileUtilBase.DeleteFileFromDB. GUI: Window: Directory Manager, /User Directory MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: Security Privilege 23100 is required to run the ImportFileToDB function.

**Parameters**
- source_file - full path and name of the file to import
- dest_dir_node_path - path under the OLF "/User" directory to store the file. The file name will be extracted from the source_file name.
- owner - (optional) defaults to logged in user
- security_group - (optional) defaults to "None". Can insert multiple groups as well, ex. "Traders+Operations+Back Office".
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) reference
- comment - (optional) comment
- file_object_type - (optional) file_object_type

**Returns:** 1 = Success 0 = Failure

**Throws**
- OException

**AvsFunction:** FILE_ImportFileToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `exportFileFromDB`

```java
public static int exportFileFromDB(java.lang.String dir_node_location, java.lang.String dest_file_path) throws OException
```

No description documented.

**Parameters**
- dir_node_location -
- dest_file_path -

**Throws**
- OException

**AvsFunction:** FILE_ExportFileFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_version_1"); FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_current_version"); } }

### `exportFileFromDB`

```java
public static int exportFileFromDB(java.lang.String dir_node_location, java.lang.String dest_file_path, int file_object_version) throws OException
```

Exports files from the database to a disk file. GUI: Window: Directory Manager, /User Directory MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security Privilege 23101 "Allow Export File from DB" is required to run the FILE_ExportStoredFile function.

**Parameters**
- dir_node_location - path and file name of file in the database that is to be exported
- dest_file_path - full path to the location to export the file to. The filename will default to the name of the file in the database unless the last component of the destination path is an not an existing directory on the disk file system. In this case it will save the file with the name of the last component of the path.
- file_object_version - file object version of file in the database to be exported. 0 means the current file.

**Returns:** 1 = Success 0 = Failure

**Throws**
- OException

**AvsFunction:** FILE_ExportFileFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_version_1", 1); FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_current_version"); } }

### `deleteFileFromDB`

```java
public static int deleteFileFromDB(java.lang.String dir_node_location) throws OException
```

Deletes previously stored file from the database. GUI: Directory Manager, "/User" Directory MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: Security privilege 23102 "Allow Delete File from DB" is required to run the FILE_DeleteStoredFile function.

**Parameters**
- dir_node_location - full path and file name of the database file that is to be deleted.

**Returns:** 1 = Success 0 = Failure

**Throws**
- OException

**AvsFunction:** FILE_DeleteFileFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc"); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }

### `purgeFileObjectHistory`

```java
public static int purgeFileObjectHistory(int node_id) throws OException
```

All entries for the specified file object other than the current version will be purged from the database. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 23103 - FILE_PURGE_FILE_OBJECT_HISTORY is required to run this method

**Parameters**
- node_id - The node_id of the file object to purge from file_object_history

**Returns:** Success - OLF_RETURN_SUCCEED Failure - OLF_RETURN_APP_FAILURE

**Throws**
- OException - An OException is thrown when the specified path does not uniquely identify a User File Object or on an update failure.

**AvsFunction:** FILE_PurgeFileObjectHistory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( 12456 ); // node id of file object to be purged } }

### `purgeFileObjectHistory`

```java
public static int purgeFileObjectHistory(int node_id, int version) throws OException
```

If no version number is specified, all entries for the specified file object other than the current version will be purged from the database. If a version number is specified, only that specific version will be purged. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 23103 - FILE_PURGE_FILE_OBJECT_HISTORY is required to run this method

**Parameters**
- node_id - The node_id of the file object to purge from file_object_history
- version - The version number to purge.

**Returns:** Success - OLF_RETURN_SUCCEED Failure - OLF_RETURN_APP_FAILURE

**Throws**
- OException - An OException is thrown when the node_id is invalid or not associated with a User File or on an update failure.

**AvsFunction:** FILE_PurgeFileObjectHistory

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( 12456, 1 ); } }

### `purgeFileObjectHistory`

```java
public static int purgeFileObjectHistory(java.lang.String full_path_specification) throws OException
```

All entries for the specified file object other than the current version will be purged from the database. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 23103 - FILE_PURGE_FILE_OBJECT_HISTORY is required to run this method

**Parameters**
- full_path_specification - The full path name for file object to purge starting with Root "/"

**Returns:** Success - OLF_RETURN_SUCCEED Failure - OLF_RETURN_APP_FAILURE

**Throws**
- OException - An OException is thrown when the specified path does not uniquely identify a User File Object or on an update failure.

**AvsFunction:** FILE_PurgeFileObjectHistoryByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( "/User/docs/Alerts.doc" ); // Full directory path where file object is located } }

### `purgeFileObjectHistory`

```java
public static int purgeFileObjectHistory(java.lang.String full_path_specification, int version) throws OException
```

If no version number is specified, all entries for the specified file object other than the current version will be purged from the database. If a version number is specified, only that specific version will be purged. MINIMUM_SYSTEM_VERSION: V10 SECURITY: Security Privilege 23103 - FILE_PURGE_FILE_OBJECT_HISTORY is required to run this method

**Parameters**
- full_path_specification - The full path name for file object to purge starting with Root "/"
- version - The version number to purge.

**Returns:** Success - OLF_RETURN_SUCCEED Failure - OLF_RETURN_APP_FAILURE

**Throws**
- OException - An OException is thrown when the specified path does not uniquely identify a User File Object or on an update failure.

**AvsFunction:** FILE_PurgeFileObjectHistoryByName

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( "/User/docs/Alerts.doc", 1 ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory) throws OException
```

Creates a subdirectory under /User for User defined files in the directory file system and can be viewed in the Directory Browser. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory -

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory, java.lang.String owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory, java.lang.String owner, java.lang.String security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm, group_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryCreate`

```java
public static int userDirectoryCreate(java.lang.String new_directory, java.lang.String owner, java.lang.String security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

Creates a subdirectory under /User for User defined files in the directory file system and can be viewed in the Directory Browser. All subdirectories will be created below /User whether you specify it or not in the New_directory string parameter Gui Window -- Directory Browser can be used to view new /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- new_directory - directory path to create. Directory will be created under /User. If you specify a path with more than one directory, the entire path will be created under /User.
- owner - (optional) defaults to logged in user
- security_group - (optional) defaults to "None". Can insert multiple groups as well, ex. "Traders+Operations+Back Office".
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RWX"

**Returns:** Success -- returns Directory_id of new directory created. Failure -- returns -1.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryCreate

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm, group_perm, public_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryDelete`

```java
public static int userDirectoryDelete(java.lang.String directory_name) throws OException
```

Removes a previously created User File Directory that was created in a /User subdirectory in the Directory File System. If the directory is not empty, the delete will fail. If you try to delete /User or any other restricted directories, the delete will fail. Gui Window - Directory Browser can be used to view /User directories Both script examples will do exactly the same thing. Specifying /User is not necessary in the directory path because /User will be assumed. MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: FILE_DELETE_FROM_DB - privilege 23102 needed. You also must have write privilege on the specified directory in order to delete.

**Parameters**
- directory_name - directory path of directory to delete.

**Returns:** Success - 1 Failure - 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryDelete

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created"); if(FilUtil.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } } // Simple usage: FileUtilBase.userDirectoryCreate("reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }

### `userDirectoryDeleteContents`

```java
public static int userDirectoryDeleteContents(java.lang.String directory_name) throws OException
```

Deletes the User Files under a specified /User subdirectory. If the directory has subdirectories below, you must delete them first. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: FILE_DELETE_FROM_DB - privilege 23102 needed You must have write permission on each entry in directory to delete it.

**Parameters**
- directory_name - directory path of directory to delete contents.

**Returns:** Success - 1 Failure - 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectory_DeleteContents

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.userDirectoryCreate("/User/reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report2.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report3.doc", "reports"); FileUtilBase.userDirectoryDeleteContents( "reports"); } }

### `userDirectoryDeleteContentsAndDirectory`

```java
public static int userDirectoryDeleteContentsAndDirectory(java.lang.String directory_name) throws OException
```

Deletes the Files in a specified /User subdirectory and then deletes the subdirectory If the directory has subdirectories below, you must delete them first. /User is restricted and will not be deleted. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: FILE_DELETE_FROM_DB - privilege 23102 needed You must have write permission on each entry in directory to delete it and you must also have write permission on the directory to delete it as well.

**Parameters**
- directory_name - directory path of directory to delete.

**Returns:** Success - 1 Failure - 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectory_DeleteContentsAndDirectory

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.userDirectoryCreate("/User/reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report2.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report3.doc", "reports"); FileUtilBase.userDirectoryDeleteContentsAndDirectory( "reports"); } }

### `userDirectoryRename`

```java
public static int userDirectoryRename(java.lang.String old_directory_name, java.lang.String new_directory_name) throws OException
```

Renames the Directory in a specified /User subdirectory. All other properties remain the same. If the directory already exists under the same directory parent, renaming will fail. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: You must have write access on the directory to change the name.

**Parameters**
- old_directory_name - name of directory that will be renamed. /User is assumed to be the parent directory.
- new_directory_name - new name, currently holds only up to 32 characters.

**Returns:** Success = 1 Failure = 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryRename

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; // Simple usage: FileUtilBase.userDirectoryCreate("test_reports" ); FileUtilBase.importFileToDB("C:\\Documents and Settings\\ellen\\My Documents\\DIR_HowTo.doc", "test_reports"); FileUtilBase.userDirectoryRename("test_reports", "prod_reports" ); ret = FileUtilBase.userDirectoryExists( "prod_reports" ); if( ret == 1 ) { FileUtilBase.importFileToDB("C:\\Documents and Settings\\ellen\\My Documents\\DIR_HowTo.doc","prod_reports"); } } }

### `userDirectoryExists`

```java
public static int userDirectoryExists(java.lang.String directory_name) throws OException
```

Checks whether the specified Directory exists. Function only applies to directories under /User. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Success = 1 Failure = 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryExists

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir = FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted\n"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created\n"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir = FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } } }

### `userDirectoryContents`

```java
public static Table userDirectoryContents(java.lang.String directory_name) throws OException
```

No description documented.

**Throws**
- OException

### `userDirectoryContents`

```java
public static Table userDirectoryContents(java.lang.String directory_name, int include_directories) throws OException
```

Retrieves a listing of all user defined files stored in specified directory. Only applies to /User or subdirectories thereof. If optional include_directories is set, the table will include the subdirectories along with the User Files found in the specified directory. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- include_directories - Wether to include listing directories in the contents. If include directories is 1, the contents will include User Files and Directories and if the include directories is 0, the contents will include only User Files. Defaults to not include directories.

**Returns:** Success -- returns tableptr to a table of results. The first two columns in the returned table are the id and name of the user defined files and are of the most interest. The rest of the columns are provided for information purposes and can be ignored, if necessary. A column IsParent is on the table and will be set if the parameter 'include_directories' is set and there are subdirectories with data in them. Column 1 - File Id - integer Column 2 - Name -string Column 3 - Type - int (node_type) will be User Defined or Directory Column 4 " Owner " personnel id Column 5 - Security Groups Table Column 6 - User File Type ( one of the DIR_USERFILE_TYPES ie -- Binary, Table, Xml, Stored as a integer and displayed as a reference string ) Column 7 - Directory (the full path of the user defined File) Column 8 - Owner Permissions Column 9 - Group Permissions Column 10 - Public Permissions Column 11 " Updated by " personnel to make last changes on the file Column 12 " last update " date time of last changes Column 13 " version " current version Column 14 - not applicable Column 15 - int IsParent - set if the entry is a directory with data in it Failure - NULL

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryContents

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir, tblDirAndFiles; int retval=0; tblDir = Table.tableNew(); if(FileUtilBase.userDirectoryExists(path) != 0) { tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1) { FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDirAndFiles=FileUtilBase.userDirectoryContents("Extra", 1 ); // list user files and directories tblDirAndFiles.viewTable(); } } }

### `userDirectoryGetOwnerName`

```java
public static java.lang.String userDirectoryGetOwnerName(java.lang.String directory_name) throws OException
```

Returns the owner for the directory (or null if not found). This applies to /User or subdirectories thereof. GUI Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Owner in a string if the directory_name is a directory or subdirectory of /User. Empty string if not found.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetOwnerName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; String ownerstr; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "testingrename is owned by" + ownerstr + "\n" ); } } }

### `userDirectoryGetOwnerId`

```java
public static int userDirectoryGetOwnerId(java.lang.String directory_name) throws OException
```

Returns the owner for the directory. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Owner id_number from personnel table if the directory_name is a directory or subdirectory of /User. 0 if not found

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetOwnerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; int owner; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { owner = FileUtilBase.userDirectoryGetOwnerId( "testingrename" ); OConsole.oprint("the owner id of testingrename is" + owner + "\n"); } } }

### `userDirectoryGetSecurityGroupName`

```java
public static java.lang.String userDirectoryGetSecurityGroupName(java.lang.String directory_name) throws OException
```

Returns the security group for the directory. This applies to /User or subdirectories thereof Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Security group of the directory specified in a string if the directory_name is a directory or subdirectory of /User. NULL if not found.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetSecurityGroupName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; String groupstr; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { groupstr = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); OConsole.oprint( "testingrename: security group is " + groupstr + "\n" ); } } }

### `userDirectoryGetSecurityGroupId`

```java
public static int userDirectoryGetSecurityGroupId(java.lang.String directory_name) throws OException
```

Returns the security group for the directory. This applies to /User or subdirectories thereof. GUI Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Security group id_number from groups table if the directory_name is a directory or subdirectory of /User. 0 if not found or unset

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int group; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { try { FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); } catch (OException oerr) { OConsole.oprint("Unable to get security group ID\n"); Util.exitFail(); } group = FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); OConsole.oprint("security group id for testingrename is " + group + "\n"); } } }

### `userDirectoryGetOwnerPermission`

```java
public static java.lang.String userDirectoryGetOwnerPermission(java.lang.String directory_name) throws OException
```

Retreives the owner/group/public permission that is set on the directory. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Returns the permission in a string if the directory_name is a directory or subdirectory of /User. NULL if not found or not a directory or not a subdirectory of /User

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetOwnerPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectoryGetGroupPermission`

```java
public static java.lang.String userDirectoryGetGroupPermission(java.lang.String directory_name) throws OException
```

Retreives the owner/group/public permission that is set on the directory. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Returns the permission in a string if the directory_name is a directory or subdirectory of /User. NULL if not found or not a directory or not a subdirectory of /User

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetGroupPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission("testingrename"); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission("testingrename"); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission("testingrename"); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectoryGetPublicPermission`

```java
public static java.lang.String userDirectoryGetPublicPermission(java.lang.String directory_name) throws OException
```

Retreives the owner/group/public permission that is set on the directory. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.

**Returns:** Returns the permission in a string if the directory_name is a directory or subdirectory of /User. NULL if not found or not a directory or not a subdirectory of /User

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetPublicPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectorySetOwnerPermission`

```java
public static int userDirectorySetOwnerPermission(java.lang.String directory_name, java.lang.String permission) throws OException
```

Sets the owner/group/public permission for the /User subdirectory specified. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- permission -

**Returns:** 1 -- if Successfully set the permission 0 " if couldn"t set the permission. The entry must be a directory and it must be a subdirectory of /User. You also must be the owner or administrator to change permissions.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetOwnerPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectorySetGroupPermission`

```java
public static int userDirectorySetGroupPermission(java.lang.String directory_name, java.lang.String permission) throws OException
```

Sets the owner/group/public permission for the /User subdirectory specified. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- permission -

**Returns:** 1 - if Successfully set the permission 0 - if couldn't set the permission. The entry must be a directory and it must be a subdirectory of /User. You also must be the owner or administrator to change permissions.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetGroupPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectorySetPublicPermission`

```java
public static int userDirectorySetPublicPermission(java.lang.String directory_name, java.lang.String permission) throws OException
```

Sets the owner/group/public permission for the /User subdirectory specified GUI Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- permission -

**Returns:** 1 -- if Successfully set the permission 0 " if couldn"t set the permission. The entry must be a directory and it must be a subdirectory of /User. You also must be the owner or administrator to change permissions.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetPublicPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userDirectorySetOwnerId`

```java
public static int userDirectorySetOwnerId(java.lang.String directory_name, int owner) throws OException
```

Sets the owner on directory. Only applicable to subdirectories of /User. You have to be the current owner to change a owner on a directory Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- owner - id_number from personnel table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetOwnerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int owner; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { owner = FileUtilBase.userDirectoryGetOwnerId( "testingrename" ); OConsole.oprint("the owner id of testingrename is" + owner + "\n"); } } }

### `userDirectorySetOwnerName`

```java
public static int userDirectorySetOwnerName(java.lang.String directory_name, java.lang.String owner_str) throws OException
```

Sets the owner on directory. Only applicable to subdirectories of /User. You have to be the current owner of the directory to change a owner on a directory. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- owner_str - name from personnel table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetOwnerName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; String ownerstr; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "testingrename is owned by" + ownerstr + "\n"); } } }

### `userDirectorySetSecurityGroupId`

```java
public static int userDirectorySetSecurityGroupId(java.lang.String directory_name, int group) throws OException
```

Sets the security group on a directory. Only applicable to subdirectories of /User. You have to have write permission on the directory to change the security group on it. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- group - id_number from groups table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int group; String secgroup_str; ret = FileUtilBase.userDirectorySetSecurityGroupId( "testingrename", 1 ); secgroup_str = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); group = FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); OConsole.oprint( "\ntestingrename: SecurityGroup: " + secgroup_str ); OConsole.oprint( "\ntestingrename: SecurityGroupId: " + group ); OConsole.oprint( "\n\n"); } }

### `userDirectorySetSecurityGroupName`

```java
public static int userDirectorySetSecurityGroupName(java.lang.String directory_name, java.lang.String group_str) throws OException
```

Sets the security group on a directory. Only applicable to subdirectories of /User. You have to be have write permission on the directory to change it's security group. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- directory_name - name of directory. Name can have path in the string.
- group_str - name from groups table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserDirectorySetSecurityGroupName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group, ret; String secgroup_str; ret = FileUtilBase.userDirectorySetSecurityGroupName( "testingrename", "Traders" ); secgroup_str = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); OConsole.oprint("\ntestingrename:", "SecurityGroup: " + secgroup_str); OConsole.oprint("\n\n"); } }

### `userFileRename`

```java
public static int userFileRename(java.lang.String old_file_name, java.lang.String new_file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- old_file_name -
- new_file_name -

**Throws**
- OException

**AvsFunction:** FILE_UserFileRename

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.userFileRename("old_file_name","new_file_name"); } }

### `userFileCopy`

```java
public static int userFileCopy(java.lang.String existing_file_name, java.lang.String new_file_name) throws OException
```

Makes a copy of the file1 and saves it in file2. The contents will remain the same. The owner will be the current user, data and time of creation will be set. The parent directory will either be the same as the one in file 2 or will be set by path specified by file2. file2 is only allowed by be copied to /User or subdirectories thereof. You need read permission on file1 to copy it. Gui Window -- Directory Browser can be used to view the /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- existing_file_name - name of user file to be copied. Name can have path in the string. File must be in /User or subdirectory of /User
- new_file_name - name of file to be created.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileCopy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table contents; FileUtilBase.userFileCopy( "/User/documents/requirements.doc", "myobsoleteuserfile.doc" ); contents = FileUtilBase.userDirectoryContents( "/User/documents" ); contents.viewTable(); OConsole.oprint( "\n\n"); } }

### `userFileExists`

```java
public static int userFileExists(java.lang.String file_name) throws OException
```

Checks whether the specified User File exists. Function only applies to files in /User or subdirectory thereof. Gui Window -- Directory Browser can be used to view the lists of user files MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of file. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileExists

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) FileUtilBase.userFileCopy( "/User/documents/requirements.doc", "myobsoleteuserfile.doc" ); } }

### `userFileGetType`

```java
public static int userFileGetType(java.lang.String file_name) throws OException
```

Returns the user file type for the specified user file. Function only applies to user files in /User or subdirectory thereof. Gui Window -- Directory Browser can be used to view /User files MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of user file. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched for file_name.

**Returns:** A User File Type ( one of the DIR_USERFILE_TYPES ie -- DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML -1 if file not found

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int type = 0; if (FileUtilBase.userFileExists( "/User/documents/requirements.doc" ) != 0) type = FileUtilBase.userFileGetType("/User/documents/requirements.doc" ); } }

### `userFileGetOwnerName`

```java
public static java.lang.String userFileGetOwnerName(java.lang.String file_name) throws OException
```

Returns the owner for the user file. This applies to user files in /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of user file. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched for file_name.

**Returns:** Owner in a string if the file_name is a user file in /User directory or subdirectory of /User. NULL if not found.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetOwnerName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ownerstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0 ) { ownerstr = FileUtilBase.userFileGetOwnerName( "/User/documents/requirements.doc" ); OConsole.oprint( "File is owned by" + ownerstr + "\n" ); } } }

### `userFileGetOwnerId`

```java
public static int userFileGetOwnerId(java.lang.String file_name) throws OException
```

Returns the owner for the user file. This applies to user files in /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of user file. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched for file_name.

**Returns:** Owner id_number from personnel table if the file_name is a user file in /User or subdirectory of /User. 0 if not found

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetOwnerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int owner; String ownerstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0 ) { ownerstr = FileUtilBase.userFileGetOwnerName("/User/documents/requirements.doc"); owner = FileUtilBase.userFileGetOwnerId( "/User/documents/requirements.doc" ); OConsole.oprint( "File is owned by: " + ownerstr + ": " + "\n" ); } } }

### `userFileGetSecurityGroupName`

```java
public static java.lang.String userFileGetSecurityGroupName(java.lang.String file_name) throws OException
```

Returns the security group for the user file. This applies to user files in /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of directory. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched for file_name.

**Returns:** Security group in a string if the file_name is a user file in /User or subdirectory of /User. NULL if not found.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetSecurityGroupName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ownerstr; String groupstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) { ownerstr = FileUtilBase.userFileGetOwnerName( "/User/documents/requirements.doc" ); groupstr = FileUtilBase.userFileGetSecurityGroupName("/User/documents/requirements.doc"); OConsole.oprint( "File is owned by: " + ownerstr + " security group: " + groupstr + "\n" ); } } }

### `userFileGetSecurityGroupId`

```java
public static int userFileGetSecurityGroupId(java.lang.String file_name) throws OException
```

Returns the owner for the user file. This applies to user files in /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of user file. Filename can be specified with the full path, ie /User/documents/myfile.doc. If no path is specified. The /User directory is searched for file_name.

**Returns:** id_number from groups table if the file_name is a user file in /User or subdirectory of /User. 0 if not found

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group; String groupstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) { groupstr = FileUtilBase.userFileGetSecurityGroupName( "/User/documents/requirements.doc" ); group = FileUtilBase.userFileGetSecurityGroupId( "/User/documents/requirements.doc" ); OConsole.oprint( "File has security group: " + groupstr + ": " group + "\n" ); } } }

### `userFileGetOwnerPermission`

```java
public static java.lang.String userFileGetOwnerPermission(java.lang.String file_name) throws OException
```

Retrieves the owner/group/public permission that is set on the User File. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.

**Returns:** Returns the permission in a string if the file_name is an User File in /User or subdirectory of /User. NULL if not found or not an User File.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetOwnerPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileGetGroupPermission`

```java
public static java.lang.String userFileGetGroupPermission(java.lang.String file_name) throws OException
```

Retrieves the owner/group/public permission that is set on the User File. This applies to /User or subdirectories thereof. GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.

**Returns:** Returns the permission in a string if the file_name is an User File in /User or subdirectory of /User. NULL if not found or not an User File.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetGroupPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileGetPublicPermission`

```java
public static java.lang.String userFileGetPublicPermission(java.lang.String file_name) throws OException
```

Retrieves the owner/group/public permission that is set on the User File. This applies to /User or subdirectories thereof. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.

**Returns:** Returns the permission in a string if the file_name is an User File in /User or subdirectory of /User. NULL if not found or not an User File.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetPublicPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileSetOwnerId`

```java
public static int userFileSetOwnerId(java.lang.String file_name, int owner) throws OException
```

Sets the owner on the User File. Only applicable to /User and subdirectories of /User. You have to be the current owner to change a owner on an User File. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- owner - id_number from personnel table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetOwnerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int owner; String owner_str; ret = FileUtilBase.userFileSetOwnerId("/User/documents/requirements.doc", 20001 ); owner_str = FileUtilBase.userFileGetOwnerName("/User/documents/requirements.doc" ); owner = FileUtilBase.userFileGetOwnerId( "testingrename" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: Owner: " + owner_str ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: OwnerId: " + owner ); OConsole.oprint( "\n\n"); } }

### `userFileSetOwnerName`

```java
public static int userFileSetOwnerName(java.lang.String file_name, java.lang.String owner_str) throws OException
```

Sets the owner on an User File. Only applicable to /User or subdirectories of /User. You have to be the current owner of the User File to change a owner on a File. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- owner_str - name from personnel table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetOwnerName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; String owner_str; ret = FileUtilBase.userFileSetOwnerName( "/User/mydocuments/requirements.doc", "ellen" ); owner_str = FileUtilBase.userFileGetOwnerName( "/User/mydocuments/requirements.doc" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: Owner: " + owner_str ); OConsole.oprint( "\n\n"); } }

### `userFileSetSecurityGroupId`

```java
public static int userFileSetSecurityGroupId(java.lang.String file_name, int group) throws OException
```

Sets the security group on an User File. Only applicable to /User or subdirectories of /User. You have to have write permission on the User File to change the security group on it. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- group - id_number from groups table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int group; String secgroup_str; ret = FileUtilBase.userFileSetSecurityGroupId( "/User/mydocuments/requirements.doc", 1 ); secgroup_str = FileUtilBase.userFileGetSecurityGroupName( "/User/mydocuments/requirements.doc" ); group = FileUtilBase.userFileGetSecurityGroupId( "/User/mydocuments/requirements.doc" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: SecurityGroup: " + secgroup_str ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: SecurityGroupId: " + group ); OConsole.oprint( "\n\n"); } }

### `userFileSetSecurityGroupName`

```java
public static int userFileSetSecurityGroupName(java.lang.String file_name, java.lang.String group_str) throws OException
```

Sets the security group on an User File. Only applicable to /User and subdirectories of /User. You have to be have write permission on the User File to change it's security group. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- group_str - name from groups table

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetSecurityGroupName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group; String secgroup_str; ret = FileUtilBase.userFileSetSecurityGroupName( "/User/mydocuments/requirements.doc", "Traders" ); secgroup_str = FileUtilBase.userFileGetSecurityGroupName( "/User/mydocuments/requirements.doc" ); OConsole.oprint("\n\User\mydocuments\requirements.doc:" "SecurityGroup:" + secgroup_str ); OConsole.oprint("\n\n"); } }

### `userFileSetOwnerPermission`

```java
public static int userFileSetOwnerPermission(java.lang.String file_name, java.lang.String permission) throws OException
```

Retrieves the owner/group/public permission that is set on the User File. This applies to /User or subdirectories thereof. GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- permission -

**Returns:** Returns the permission in a string if the file_name is an User File in /User or subdirectory of /User. Empty string if not found or not an User File.

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetOwnerPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileSetGroupPermission`

```java
public static int userFileSetGroupPermission(java.lang.String file_name, java.lang.String permission) throws OException
```

Sets the owner/group/public permission for the /User subdirectory specified. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- permission -

**Returns:** 1 -- if Successfully set the permission 0 " if couldn"t set the permission. The entry must be an User File and it must be a in /User or subdirectory of /User. You also must be the owner or administrator to change permissions.

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetGroupPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; FileUtilBase.userFileSetOwnerPermission("testingrename", "RWX"); FileUtilBase.userFileSetGroupPermission("testingrename", "RWX"); FileUtilBase.userFileSetPublicPermission("testingrename", "RW"); permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileSetPublicPermission`

```java
public static int userFileSetPublicPermission(java.lang.String file_name, java.lang.String permission) throws OException
```

Sets the owner/group/public permission for the /User subdirectory specified. Gui Window -- Directory Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. Name can have path in the string.
- permission -

**Returns:** 1 -- if Successfully set the permission 0 " if couldn"t set the permission. The entry must be an User File and it must be a in /User or subdirectory of /User. You also must be the owner or administrator to change permissions.

**Throws**
- OException

**AvsFunction:** FILE_UserFileSetPublicPermission

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; FileUtilBase.userFileSetOwnerPermission("testingrename", "RWX"); FileUtilBase.userFileSetGroupPermission("testingrename", "RWX"); FileUtilBase.userFileSetPublicPermission("testingrename", "RW"); permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -
- comment -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - (optional) id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed. You can user DIR_UserFileSetOwner to change owner on existing user files.
- security_group - (optional) id from groups of which security group is associated with this new user file. This optional argument will default to none. If the user file already exists in the directory with the same name, the security group will be changed only if there is no security group already assigned. You can use DIR_UserFileSetSecurityGroupId to change the security group on existing user files.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference -
- comment -
- file_object_type -

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -
- comment -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- text -
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - (optional) id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed. You can user DIR_UserFileSetOwner to change owner on existing user files.
- security_group - (optional) id from groups of which security group is associated with this new user file. This optional argument will default to none. If the user file already exists in the directory with the same name, the security group will be changed only if there is no security group already assigned. You can use DIR_UserFileSetSecurityGroupId to change the security group on existing user files.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference -
- comment -
- file_object_type -

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -
- comment -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- xml_text -
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - (optional) id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed. You can use DIR_UserFileSetOwner to change owner on existing user files.
- security_group - (optional) id from groups of which security group is associated with this new user file. This optional argument will default to none. If the user file already exists in the directory with the same name, the security group will be changed only if there is no security group already assigned. You can use DIR_UserFileSetSecurityGroupId to change the security group on existing user files.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference -
- comment -
- file_object_type -

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name -
- owner -
- security_group -
- owner_perm -
- group_perm -
- public_perm -
- reference -
- comment -

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, int security_group, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - (optional) id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed. You can user DIR_UserFileSetOwner to change owner on existing user files.
- security_group - (optional) id from groups of which security group is associated with this new user file. This optional argument will default to none. If the user file already exists in the directory with the same name, the security group will be changed only if there is no security group already assigned. You can use DIR_UserFileSetSecurityGroupId to change the security group on existing user files.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference -
- comment -
- file_object_type -

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `getFileSuffix`

```java
public static java.lang.String getFileSuffix(java.lang.String file_name) throws OException
```

Searches the file name for the extension, characters following the last ".", and returns it to you in a string. GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of file

**Returns:** Success -- a string holding the extension. Failure -- NULL

**Throws**
- OException

**AvsFunction:** FILE_GetFileSuffix

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sfx; int num; int i; Table t; String filename; t = FileUtilBase.userDirectoryContents("/User" ); num = t.getNumRows(); for (i = 1; i <= num; i++ ) { filename = t.getString( 2, i ); sfx = FileUtilBase.getFileSuffix( filename ); OConsole.oprint ( "filename is " + filename + " sfx is " + sfx + "\n\n"); } } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag, java.lang.String owner_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -
- owner_perm -

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", ""); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -
- owner_perm -
- group_perm -

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -
- owner_perm -
- group_perm -
- public_perm -

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String owner) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -
- owner_perm -
- group_perm -
- public_perm -
- owner -

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!", 0 ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `save`

```java
public static int save(java.lang.String pzNodeSpec, int iNodeID, int iParentNodeID, int dir_userfile_type, java.lang.String pzFilePathName, java.lang.String file_object_name, java.lang.String file_object_reference, java.lang.String file_object_comment, int file_object_type, int import_flag, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String owner, java.lang.String security_group) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- pzNodeSpec -
- iNodeID -
- iParentNodeID -
- dir_userfile_type -
- pzFilePathName -
- file_object_name -
- file_object_reference -
- file_object_comment -
- file_object_type -
- import_flag -
- owner_perm -
- group_perm -
- public_perm -
- owner -
- security_group - Can support multiple security groups as well using a + operator. ex. "Traders + Operations + Back Office"

**Throws**
- OException

**AvsFunction:** FILE_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!", 0, 1 ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }

### `getFileNameFromDirNode`

```java
public static java.lang.String getFileNameFromDirNode(int dir_node_id) throws OException
```

No description documented.

**Throws**
- OException

### `userDirectoryAddSecurityGroupId`

```java
public static int userDirectoryAddSecurityGroupId(java.lang.String directory_name, int group_id) throws OException
```

Allows you to associate an additional security group to a User Directory. This method is only applicable to subdirectories of /User. Any security groups already associated with this directory remain unchanged. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- directory_name - Name of the directory. It can include a path. Ex. "/User/mysubdirectory". /User will be prepended if you do not supply it.
- group_id - Id of a security group.

**Throws**
- OException - An Oexception will be thrown: If the directory is not a subdirectory of /User or it cannot be found, If you do not have write privilege to write on the directory If the group_id is invalid.

**AvsFunction:** FILE_UserDirectoryAddSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userDirectorySetSecurityGroups( "/User/mysubdirectory", groups); FileUtilBase.userDirectoryAddSecurityGroupId("/User/mysubdirectory", 3); groups.destroy(); groups = FileUtilBase.userDirectoryGetSecurityGroups("/User/mysubdirectory" ); groups.viewTable(); groups.destroy(); } }

### `userDirectoryGetSecurityGroups`

```java
public static Table userDirectoryGetSecurityGroups(java.lang.String directory_name) throws OException
```

This method will return a table of security groups associated with the User Directory. This method is only applicable on subdirectories of /User. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- directory_name - The name or path of the User Defined directory. Ex: "/User/mysubdirectory". '/User' will be prepended it not supplied.

**Returns:** Will return the Group Table that is found. Null if there are no groups. The first column in the table is an integer column with a group_id on each row.

**Throws**
- OException

**AvsFunction:** FILE_UserDirectoryGetSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups, directory_groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userDirectorySetSecurityGroups( "/User/mysubdirectory", groups); groups.destroy(); FileUtilBase.userDirectoryAddSecurityGroupId("/User/mysubdirectory", 3); directory_groups = FileUtilBase.userDirectoryGetSecurityGroups( "/User/mysubdirectory" ); directory_groups.viewTable(); directory_groups.destroy(); } }

### `userDirectorySetSecurityGroups`

```java
public static int userDirectorySetSecurityGroups(java.lang.String directory_name, Table groups) throws OException
```

This method allows you to replace the security groups associated with an User Directory. This method only applies to subdirectories of /User. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- directory_name - Name of the User Directory. It can include a path. Ex. "/User/mysubdirectory". /User will be prepended if not supplied.
- groups - Table that has the first column of integer type. One row for each group.

**Throws**
- OException - An Oexception will be thrown if the directory name is not a user directory or doesn't exist, if you do not have write permission on the directory or if the groups in the table are not valid.

**AvsFunction:** FILE_UserDirectorySetSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userDirectorySetSecurityGroups( "/User/mysubdirectory", groups); FileUtilBase.userDirectoryAddSecurityGroupId("/User/mysubdirectory", 3); groups.destroy(); groups = FileUtilBase.userDirectoryGetSecurityGroups("/User/mysubdirectory" ); groups.viewTable(); groups.destroy(); } }

### `userFileAddSecurityGroupId`

```java
public static int userFileAddSecurityGroupId(java.lang.String file_name, int group_id) throws OException
```

Allows you to associate an additional security group with an User File. This method is only applicable to files in /User or one of it's subdirectories. Any security groups already associated with this User File remain unchanged. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- file_name - Name of the user file. It can include a path. Ex. "/User/TRANF.doc".
- group_id - Id of a security group.

**Throws**
- OException - An Oexception will be thrown: If the file is not a user file and cannot be found in /User or it's subdirectories. If you do not have write privilege to write to this user file If the group_id is invalid.

**AvsFunction:** FILE_UserFileAddSecurityGroupId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userFileSetSecurityGroups( "/User/TRANF.doc", groups); FileUtilBase.userFileAddSecurityGroupId("/User/TRANF.doc", 3); groups.destroy(); } }

### `userFileGetSecurityGroups`

```java
public static Table userFileGetSecurityGroups(java.lang.String file_name) throws OException
```

This method will return a table of security groups associated with the User File. This method is only applicable to User Files in the directory /User or one of it's subdirectories. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- file_name - The name or path of the User File. Ex: "/User/TRANF.doc". '/User' will be prepended it not supplied.

**Returns:** Will return the Group table that is associated with this User File . Null if there are no groups. The first column in the table is an integer column with group_id on each row that is found.

**Throws**
- OException

**AvsFunction:** FILE_UserFileGetSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups, user_file_groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userFileSetSecurityGroups( "/User/TRANF.doc", groups); groups.destroy(); FileUtilBase.userFileAddSecurityGroupId("/User/TRANF.doc", 3); user_file_groups = FileUtilBase.userFileGetSecurityGroups( "/User/TRANF.doc" ); user_file_groups.viewTable(); } }

### `userFileSetSecurityGroups`

```java
public static int userFileSetSecurityGroups(java.lang.String file_name, Table groups) throws OException
```

This method allows you to replace the security groups associated with an User File. This method only applies to User Files located in /User or one of it's subdirectories. Gui Window -- Directory Browser can be used to view /User directories

**Parameters**
- file_name - Name of the User File. It can include a path. Ex. "/User/TRANF.doc". /User will be prepended if not supplied.
- groups - Table that has the first column of integer type. One row for each group.

**Throws**
- OException - An Oexception will be throw: Iif the file is not a user file or cannot be found in /User or one of it's subdirectories. Iif you do not have write permission on this User File Iif the groups in the table are not valid.

**AvsFunction:** FILE_UserFileSetSecurityGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userFileSetSecurityGroups( "/User/TRANF.doc", groups); FileUtilBase.userFileAddSecurityGroupId("/User/TRANF.doc", 3); groups.destroy(); } }

### `userFileLoadXMLFromDB`

```java
public static java.lang.String userFileLoadXMLFromDB(java.lang.String file_name) throws OException
```

Loads the user file from the database into a string. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML The user file must be in /User or subdirectory of. If you have read permission, the user file is loaded and a string holding the text is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.

**Returns:** Success -- a string holding the xml text. Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadXMLFromDB

**Example:** String xml_string; xml_string = FileUtilBase.UserFileLoadXMLFromDB( "/User/xml_sample.xml" ); OlfConsole.Oprint(xml_string); Str.PrintToFile(xml_string, "C:\\Junk\\XML_sample.xml");

### `userFileLoadXMLFromDB`

```java
public static java.lang.String userFileLoadXMLFromDB(java.lang.String file_name, int file_object_version) throws OException
```

Loads the user file from the database into a string. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML The user file must be in /User or subdirectory of. If you have read permission, the user file is loaded and a string holding the text is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.
- file_object_version - version of User File.

**Returns:** Success -- a string holding the xml text. Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadXMLFromDB

**Example:** String xml_string; xml_string = FileUtilBase.UserFileLoadXMLFromDB( "/User/xml_sample.xml" ); OlfConsole.Oprint(xml_string); Str.PrintToFile(xml_string, "C:\\Junk\\XML_sample.xml");

### `userFileLoadTextFromDB`

```java
public static java.lang.String userFileLoadTextFromDB(java.lang.String file_name) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT. The user file must be in /User or subdirectory of. If you have read permission, the user file is loaded and a string holding the text is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.

**Returns:** Success -- a string holding the text. Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadTextFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text; text = FileUtilBase.userFileLoadTextFromDB( "/User/mytextdir/world.txt" ); if(Str.isNotEmpty(text) != 0) { { OConsole.oprint( "text is " + text ); } } } }

### `userFileLoadTextFromDB`

```java
public static java.lang.String userFileLoadTextFromDB(java.lang.String file_name, int file_object_version) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT. The user file must be in /User or subdirectory of. If you have read permission, the user file is loaded and a string holding the text is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.
- file_object_version - version of User File.

**Returns:** Success -- a string holding the text. Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadTextFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text; text = FileUtilBase.userFileLoadTextFromDB( "/User/mytextdir/world.txt" ); if(Str.isNotEmpty(text) != 0) { { OConsole.oprint( "text is " + text ); } } } }

### `userFileLoadBinaryFromDB`

```java
public static Table userFileLoadBinaryFromDB(java.lang.String file_name) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY. The user file must be in /User or subdirectory of. If you have read permission, the user file data is loaded and a tableptr is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.

**Returns:** Success -- Table The table returned consists of 3 columns and one and has the following format: This table is the same format as the Table expected by tableWriteBinaryFile . "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadBinaryFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int ret; t = FileUtilBase.userFileLoadBinaryFromDB( "/User/alerts.doc" ); Util.tableWriteBinaryFile("C:\\local\\docs\\alerts.doc", t); } }

### `userFileLoadBinaryFromDB`

```java
public static Table userFileLoadBinaryFromDB(java.lang.String file_name, int file_object_version) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY. The user file must be in /User or subdirectory of. If you have read permission, the user file data is loaded and a tableptr is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.
- file_object_version - version of User File.

**Returns:** Success -- Table The table returned consists of 3 columns and one and has the following format: This table is the same format as the Table expected by tableWriteBinaryFile . "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT Failure -- NULL

**Throws**
- OException - An OException will be thrown in the event of an error.

**AvsFunction:** FILE_UserFileLoadBinaryFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int ret; t = FileUtilBase.userFileLoadBinaryFromDB( "/User/alerts.doc" ); Util.tableWriteBinaryFile("C:\\local\\docs\\alerts.doc", t); } }

### `userFileLoadTableFromDB`

```java
public static Table userFileLoadTableFromDB(java.lang.String file_name) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE. The user file must be in /User or subdirectory of. If you have read permission, the user file table is loaded and a tableptr is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.

**Returns:** Success -- Table Failure -- NULL

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** FILE_UserFileLoadTableFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = FileUtilBase.userFileLoadTableFromDB( "/User/simdefs" ); t.viewTable(); } }

### `userFileLoadTableFromDB`

```java
public static Table userFileLoadTableFromDB(java.lang.String file_name, int file_object_version) throws OException
```

Loads the user file from the database into a tableptr. The file must exist and be a user file with the category DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE. The user file must be in /User or subdirectory of. If you have read permission, the user file table is loaded and a tableptr is returned to you. Gui Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the user file will be searched for in /User or a subdirectory of /User.
- file_object_version - version of User file

**Returns:** Success -- Table Failure -- NULL

**Throws**
- OException - Throws an OException in case of error.

**AvsFunction:** FILE_UserFileLoadTableFromDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = FileUtilBase.userFileLoadTableFromDB( "/User/simdefs" ); t.viewTable(); } }

### `fileObjectRetrieveDataAsByteArray`

```java
public static OByteArray fileObjectRetrieveDataAsByteArray(int iNodeID, int file_object_version) throws OException
```

This method is used to retrieve a file for dir node as a byte arrary MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- iNodeID - Directory node id of the object to be returned
- file_object_version - version number of document object in file_object_h. Set to 0 for current version.

**Returns:** a byte array containing the file contents from dir node is returned on success. If an error occurs then NULL is returned

**Throws**
- OException

**AvsFunction:** DIR_FileObjectRetrieveDataAsByteArray

**Example:** package com.customer.mytesthello; import java.io.FileNotFoundException; import java.io.FileOutputStream; import java.io.IOException; import java.io.OutputStream; import com.olf.openjvs.*; import com.olf.openjvs.fnd.FileUtilBase; public class MyTestCode implements IScript { public void execute(IContainerContext context) throws OException { int dirNodeId = 36262; String fileName = "c:\\test.pdf"; // retrieve OByteArray from dirnode OByteArray byteArray = FileUtilBase.fileObjectRetrieveDataAsByteArray(dirNodeId, 0); // convert OByteArray to byte[] byte[] bytes = byteArray.toByteArray(); // destroy OByteArray byteArray.dispose(); // Write byte array to file OutputStream out = null; try { out = new FileOutputStream(fileName); out.write(bytes); out.close(); OConsole.oprint("wrote " + fileName); } catch (FileNotFoundException fileNotFoundException) { OConsole.oprint("Error : File not found."); } catch (IOException ioException) { OConsole.oprint("Error : IO Exception"); } } }

### `getExtensionFromDirNodeFileName`

```java
public static java.lang.String getExtensionFromDirNodeFileName(java.lang.String fileName) throws OException
```

This method takes a file name and returns the extension. The extension is identified by the portion of the filename after the last ".". If there is no "." then this method will also look for an extension enclosed in parenthesis at the end of the file. Ex: filename.txt would return "txt" and filename(txt) would also return "txt". MINIMUM_SYSTEM_VERSION: V102

**Parameters**
- fileName - A file name of the form abc.txt or abc (txt)

**Returns:** Returns NULL on failure.

**Throws**
- OException

**AvsFunction:** DIR_GetExtensionFromDirNodeFileName

**Example:** package com.customer.mytesthello; import com.olf.openjvs.*; import com.olf.openjvs.fnd.FileUtilBase; public class MyTestCode implements IScript { public void execute(IContainerContext context) throws OException { int dirNodeId = 36262; // Retrieve file name for item in dir node String fileName = FileUtilBase.getFileNameFromDirNode(dirNodeId); // parse extension from file name String extension = FileUtilBase.getExtensionFromDirNodeFileName(fileName); OConsole.oprint(extension); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - table must be 3 column table created by TABLE_ReadBinaryFile
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (optional) Comment

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveBinaryToDB`

```java
public static int userFileSaveBinaryToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the binary data that is in table to the database as an User File. Will place the binary data in the table into the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_BINARY and is displayed as "Binary". The table data must be in the correct format that is created from tableReadBinaryFile . The table must consist of 3 columns and must be in the following format: "file_name", COL_TYPE_ENUM.COL_STRING "file_data", COL_TYPE_ENUM.COL_BYTE_ARRAY "file_size", COL_TYPE_ENUM.COL_INT GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - table to save
- file_name - name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - id from personnel table of who should own this new user file. If you set it as 0, the current user_id is used.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (optional) Comment
- file_object_type - (optional) File object type

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveBinaryToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (Optional) Comment

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTableToDB`

```java
public static int userFileSaveTableToDB( Table table, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the table to the database as an User File. Will place the table in the directory /User or subdirectory (if the subdirectory already exists) and the subdirectory path is also specified in the file_name argrument. In either case, /User will always be prepended to your path. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TABLE and is displayed as "Table". Example: if you pass "/a/b/c/filename" as the path parameter, the routine will try to place it in "/User/a/b/c/filename". You can also pass in "/User/a/b/c/filename". The directories must exist ahead of time. GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - Input Table to Save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the table will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. If set to 0, the current user id will be used. .
- security_groups - Use to assign multiple security groups to associate with this user file. The table should have the first column of type COL_INT and each row is a security_group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (Optional) Comment
- file_object_type - (Optional) File Object Type

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTableToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Owner access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Owner access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Owner access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (Optional)Reference field. Defaults to empty.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Owner access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (Optional)Reference field. Defaults to empty.
- comment - (Optional)Comments

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveTextToDB`

```java
public static int userFileSaveTextToDB(java.lang.String text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the text string to the database as an User File. Will place the text string in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_TEXT and is displayed as "Text". GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- text - Input text to save
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the data will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If an user file already exists with this file_name, the owner will not be changed.
- security_groups - Multiple security groups can be assigned to this User File. The 1st column of the table should be of format COL_INT and each row should be a security group id.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Owner access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (Optional)Reference field. Defaults to empty.
- comment - (Optional)Comments
- file_object_type - (Optional) File Object Type - defaults to 0

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveTextToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (optional) Comments

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileSaveXMLToDB`

```java
public static int userFileSaveXMLToDB(java.lang.String xml_text, java.lang.String file_name, int owner, Table security_groups, java.lang.String owner_perm, java.lang.String group_perm, java.lang.String public_perm, java.lang.String reference, java.lang.String comment, int file_object_type) throws OException
```

Saves the xml string to the database as an User File. Will place the data in the directory /User or subdirectory therof if specified in the file_name argrument. The category for the user file will be DIR_USERFILE_TYPE.DIR_USERFILE_TYPE_XML and is displayed as "Xml". GUI Window -- File Browser can be used to view /User directories MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- xml_text - XML string to sav
- file_name - Name of User File. File_name can have the path in the string. The path can start with /User or the directory below /User. If there is no directory path in the file_name, the xml string will be placed in /User. If there is a user file already in the directory with the same name, the user file will be replaced with the new user file, providing the current user has write permission.
- owner - Id from personnel table of who should own this new user file. This optional arguments defaults to the current user. If a user file already exists with this file_name, the owner will not be changed.
- security_groups - Use this method to associate multiple security groups with a File. Table with first column of type COL_INT. Each row should have a security_group id groups of which security group is associated.
- owner_perm - (optional) Owner access rights, defaults to "RWX"
- group_perm - (optional) Group access rights, defaults to "RWX"
- public_perm - (optional) Public access rights, defaults to "RX"
- reference - (optional) Reference
- comment - (optional) Comments
- file_object_type - (optional) File Object Type. Defaults to 0.

**Returns:** Success -- 1 Failure -- 0

**Throws**
- OException

**AvsFunction:** FILE_UserFileSaveXMLToDBWithGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }

### `userFileGetPathFromNodeId`

```java
public static java.lang.String userFileGetPathFromNodeId(int node_id) throws OException
```

The method will build the path from the node_id and return it as a String MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- node_id - node_id of the directory object

**Returns:** NULL if the node_id is invalid.

**Throws**
- OException

**AvsFunction:** SCRIPT_FILE_UserFileGetPathFromNodeId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int node_id = 10025; String path; try { path = userFileGetPathFromNodeId( node_id ); } catch(OException e) { OConsole.print(e.getMessage()); } } }

### `userFileGetNodeIdFromPath`

```java
public static int userFileGetNodeIdFromPath(java.lang.String path) throws OException
```

Will convert the Path to a node_id if valid. If the path doesn't begin with the "/User", It will be prepended. The path must be a user file or a directory under /User. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- path - String Path to be converted. Path must be a /User file. "/User" will be prepended to path, if not there.

**Returns:** If the path doesn't convert to a valid node_id, -1 is returned.

**Throws**
- OException

**AvsFunction:** SCRIPT_FILE_UserFileGetNodeIdFromPath

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int nodeId = 0 try { nodeId = userFileGetNodeIdFromPath("/User/test_data.xml"); } catch(OException e) { OConsole.message(e.getMessage()); } } }

### `userFileGetNodeInfo`

```java
public static Table userFileGetNodeInfo(java.lang.String filename) throws OException
```

Will retrieve the node attributes for the user file or user directories returned in a table, including node_type, last update and verson number of the directory node. An additional col of IsParent represents whether a directory has children or not. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- filename - User File or Directory should include path. "/User/" will be prepended if not already there.

**Returns:** TablePtr with 1 row of data on success. NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_FILE_UserFileGetNodeInfo

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tab = Util.NULL_TABLE; String path = "/User/userfiles"; try { tab = FileUtilBase.userFileGetNodeInfo(path); } catch(OException e) { OConsole.message(e.getMessage()); } if( tab != Util.NULL_TABLE ) tab.viewTable(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference, comment); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String source_file; String dest_dir_node_path; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; // Simple usage: FileUtilBase.importFileToDB(source_file, dest_dir_node_path, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_version_1"); FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_current_version"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_version_1", 1); FileUtilBase.exportFileFromDB("/User/test/annual_report.doc", "C:\\tmp\\documents_out_current_version"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc"); FileUtilBase.exportFileFromDB("/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/annual_report.doc"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( 12456 ); // node id of file object to be purged } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( 12456, 1 ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( "/User/docs/Alerts.doc" ); // Full directory path where file object is located } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.purgeFileObjectHistory( "/User/docs/Alerts.doc", 1 ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm, group_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String new_directory; String owner; String security_group; String owner_perm; String group_perm; String public_perm; String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(new_directory, owner, security_group, owner_perm, group_perm, public_perm); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } // Simple usage: FileUtilBase.userDirectoryCreate("reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created"); if(FilUtil.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir=FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } } // Simple usage: FileUtilBase.userDirectoryCreate("reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.exportFileFromDB("/reports/annual_report.doc", "C:\\documents_out"); FileUtilBase.deleteFileFromDB("/reports/annual_report.doc"); FileUtilBase.userDirectoryDelete( "/reports" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.userDirectoryCreate("/User/reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report2.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report3.doc", "reports"); FileUtilBase.userDirectoryDeleteContents( "reports"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: FileUtilBase.userDirectoryCreate("/User/reports" ); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report2.doc", "reports"); FileUtilBase.importFileToDB("C:\\documents_in\\annual_report3.doc", "reports"); FileUtilBase.userDirectoryDeleteContentsAndDirectory( "reports"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; // Simple usage: FileUtilBase.userDirectoryCreate("test_reports" ); FileUtilBase.importFileToDB("C:\\Documents and Settings\\ellen\\My Documents\\DIR_HowTo.doc", "test_reports"); FileUtilBase.userDirectoryRename("test_reports", "prod_reports" ); ret = FileUtilBase.userDirectoryExists( "prod_reports" ); if( ret == 1 ) { FileUtilBase.importFileToDB("C:\\Documents and Settings\\ellen\\My Documents\\DIR_HowTo.doc","prod_reports"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir; int retval=0; if(FileUtilBase.userDirectoryExists(path) != 0){ tblDir = FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1){ FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted\n"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created\n"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDir = FileUtilBase.userDirectoryContents("Extra"); tblDir.viewTable(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String path="Miscellaneous_Files"; Table tblDir, tblDirAndFiles; int retval=0; tblDir = Table.tableNew(); if(FileUtilBase.userDirectoryExists(path) != 0) { tblDir=FileUtilBase.userDirectoryContents(path); tblDir.viewTable(); if(tblDir.getNumRows()<1) { FileUtilBase.userDirectoryDelete(path); OConsole.oprint("\nDirectory Found and deleted"); } } else{ retval=FileUtilBase.userDirectoryCreate(path); OConsole.oprint("\nDirectory Created"); if(FileUtilBase.userDirectoryExists("Extra") != 0) FileUtilBase.userDirectoryRename(path, "Extra"); tblDirAndFiles=FileUtilBase.userDirectoryContents("Extra", 1 ); // list user files and directories tblDirAndFiles.viewTable(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; String ownerstr; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "testingrename is owned by" + ownerstr + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; int owner; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { owner = FileUtilBase.userDirectoryGetOwnerId( "testingrename" ); OConsole.oprint("the owner id of testingrename is" + owner + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int ret = 0; String groupstr; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { groupstr = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); OConsole.oprint( "testingrename: security group is " + groupstr + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: int group; if(FileUtilBase.userDirectoryExists("testingrename" ) != 0); { try { FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); } catch (OException oerr) { OConsole.oprint("Unable to get security group ID\n"); Util.exitFail(); } group = FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); OConsole.oprint("security group id for testingrename is " + group + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Simple usage: String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission("testingrename"); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission("testingrename"); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission("testingrename"); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userDirectoryGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userDirectoryGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userDirectoryGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int owner; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { owner = FileUtilBase.userDirectoryGetOwnerId( "testingrename" ); OConsole.oprint("the owner id of testingrename is" + owner + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; String ownerstr; if(FileUtilBase.userDirectoryExists("testingrename") != 0); { ownerstr = FileUtilBase.userDirectoryGetOwnerName( "testingrename" ); OConsole.oprint( "testingrename is owned by" + ownerstr + "\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int group; String secgroup_str; ret = FileUtilBase.userDirectorySetSecurityGroupId( "testingrename", 1 ); secgroup_str = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); group = FileUtilBase.userDirectoryGetSecurityGroupId( "testingrename" ); OConsole.oprint( "\ntestingrename: SecurityGroup: " + secgroup_str ); OConsole.oprint( "\ntestingrename: SecurityGroupId: " + group ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group, ret; String secgroup_str; ret = FileUtilBase.userDirectorySetSecurityGroupName( "testingrename", "Traders" ); secgroup_str = FileUtilBase.userDirectoryGetSecurityGroupName( "testingrename" ); OConsole.oprint("\ntestingrename:", "SecurityGroup: " + secgroup_str); OConsole.oprint("\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { FileUtilBase.userFileRename("old_file_name","new_file_name"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table contents; FileUtilBase.userFileCopy( "/User/documents/requirements.doc", "myobsoleteuserfile.doc" ); contents = FileUtilBase.userDirectoryContents( "/User/documents" ); contents.viewTable(); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) FileUtilBase.userFileCopy( "/User/documents/requirements.doc", "myobsoleteuserfile.doc" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int type = 0; if (FileUtilBase.userFileExists( "/User/documents/requirements.doc" ) != 0) type = FileUtilBase.userFileGetType("/User/documents/requirements.doc" ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ownerstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0 ) { ownerstr = FileUtilBase.userFileGetOwnerName( "/User/documents/requirements.doc" ); OConsole.oprint( "File is owned by" + ownerstr + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int owner; String ownerstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0 ) { ownerstr = FileUtilBase.userFileGetOwnerName("/User/documents/requirements.doc"); owner = FileUtilBase.userFileGetOwnerId( "/User/documents/requirements.doc" ); OConsole.oprint( "File is owned by: " + ownerstr + ": " + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ownerstr; String groupstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) { ownerstr = FileUtilBase.userFileGetOwnerName( "/User/documents/requirements.doc" ); groupstr = FileUtilBase.userFileGetSecurityGroupName("/User/documents/requirements.doc"); OConsole.oprint( "File is owned by: " + ownerstr + " security group: " + groupstr + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group; String groupstr; if( FileUtilBase.userFileExists ( "/User/documents/requirements.doc" ) != 0) { groupstr = FileUtilBase.userFileGetSecurityGroupName( "/User/documents/requirements.doc" ); group = FileUtilBase.userFileGetSecurityGroupId( "/User/documents/requirements.doc" ); OConsole.oprint( "File has security group: " + groupstr + ": " group + "\n" ); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int owner; String owner_str; ret = FileUtilBase.userFileSetOwnerId("/User/documents/requirements.doc", 20001 ); owner_str = FileUtilBase.userFileGetOwnerName("/User/documents/requirements.doc" ); owner = FileUtilBase.userFileGetOwnerId( "testingrename" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: Owner: " + owner_str ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: OwnerId: " + owner ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; String owner_str; ret = FileUtilBase.userFileSetOwnerName( "/User/mydocuments/requirements.doc", "ellen" ); owner_str = FileUtilBase.userFileGetOwnerName( "/User/mydocuments/requirements.doc" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: Owner: " + owner_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret = 0; int group; String secgroup_str; ret = FileUtilBase.userFileSetSecurityGroupId( "/User/mydocuments/requirements.doc", 1 ); secgroup_str = FileUtilBase.userFileGetSecurityGroupName( "/User/mydocuments/requirements.doc" ); group = FileUtilBase.userFileGetSecurityGroupId( "/User/mydocuments/requirements.doc" ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: SecurityGroup: " + secgroup_str ); OConsole.oprint( "\n/User/mydocuments/requirements.doc: SecurityGroupId: " + group ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int group; String secgroup_str; ret = FileUtilBase.userFileSetSecurityGroupName( "/User/mydocuments/requirements.doc", "Traders" ); secgroup_str = FileUtilBase.userFileGetSecurityGroupName( "/User/mydocuments/requirements.doc" ); OConsole.oprint("\n\User\mydocuments\requirements.doc:" "SecurityGroup:" + secgroup_str ); OConsole.oprint("\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String permowner_str; String permpublic_str; String permgroup_str; String ownerstr; FileUtilBase.userFileSetOwnerPermission("testingrename", "RWX"); FileUtilBase.userFileSetGroupPermission("testingrename", "RWX"); FileUtilBase.userFileSetPublicPermission("testingrename", "RW"); permowner_str = FileUtilBase.userFileGetOwnerPermission( "testingrename" ); permgroup_str = FileUtilBase.userFileGetGroupPermission( "testingrename" ); permpublic_str = FileUtilBase.userFileGetPublicPermission( "testingrename" ); ownerstr = FileUtilBase.userFileGetOwnerName( "testingrename" ); OConsole.oprint( "\nOwner: " + ownerstr + "\nOwner Perm: " + permowner_str ); OConsole.oprint( "\nGroup Perm: " + permgroup_str + "\nPublic Perm: " + permpublic_str ); OConsole.oprint( "\n\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; int ret; table = Util.tableLoadSimDefList(); table.viewTable(); ret = FileUtilBase.userFileSaveTableToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type; FileUtilBase.userFileSaveTextToDB(text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sFile; String sXMLString; int ret; String xml_text = null; String file_name = null; int owner = 0; int security_group = 0; String owner_perm = null; String group_perm = null; String public_perm = null; String reference = null; String comment = null; int file_object_type = 0; OConsole.oprint("\n\n****** START of xml file read test *****\n"); sFile = "c:\\Junk\\XML_Sample.xml"; sXMLString = Str.readFromFile(sFile); OConsole.oprint(sXMLString); ret = FileUtilBase.userFileSaveXMLToDB( xml_text, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner; int security_group; String owner_perm; String group_perm; String public_perm; String reference; String comment; int file_object_type; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; String file_name; int owner = 0; int security_group = 0; String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; int ret; table = Util.tableReadBinaryFile( "C:\\local\\docs\\alertwrk.doc" ); ret = FileUtilBase.userFileSaveBinaryToDB( table, file_name, owner, security_group, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String sfx; int num; int i; Table t; String filename; t = FileUtilBase.userDirectoryContents("/User" ); num = t.getNumRows(); for (i = 1; i <= num; i++ ) { filename = t.getString( 2, i ); sfx = FileUtilBase.getFileSuffix( filename ); OConsole.oprint ( "filename is " + filename + " sfx is " + sfx + "\n\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", ""); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!" ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!", 0 ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int DIR_USERFILE_TYPE_BINARY = 0; try { FileUtilBase.save( "/user/test_data1", 0, 0, DIR_USERFILE_TYPE_BINARY, "c:\\test.doc", "", "Reference!", "Comment!", 0, 1 ); } catch (OException oerr) { OConsole.oprint("FILE_Save error: \n"); Util.exitFail(); } OConsole.oprint("FILE_Save success\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userDirectorySetSecurityGroups( "/User/mysubdirectory", groups); FileUtilBase.userDirectoryAddSecurityGroupId("/User/mysubdirectory", 3); groups.destroy(); groups = FileUtilBase.userDirectoryGetSecurityGroups("/User/mysubdirectory" ); groups.viewTable(); groups.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups, directory_groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userDirectorySetSecurityGroups( "/User/mysubdirectory", groups); groups.destroy(); FileUtilBase.userDirectoryAddSecurityGroupId("/User/mysubdirectory", 3); directory_groups = FileUtilBase.userDirectoryGetSecurityGroups( "/User/mysubdirectory" ); directory_groups.viewTable(); directory_groups.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userFileSetSecurityGroups( "/User/TRANF.doc", groups); FileUtilBase.userFileAddSecurityGroupId("/User/TRANF.doc", 3); groups.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table groups, user_file_groups; groups = Table.tableNew(); groups.addCol("group_id", COL_TYPE_ENUM.COL_INT); groups.addNumRows(2); groups.setInt(1, 1, 20001); groups.setInt(1, 2, 2); FileUtilBase.userFileSetSecurityGroups( "/User/TRANF.doc", groups); groups.destroy(); FileUtilBase.userFileAddSecurityGroupId("/User/TRANF.doc", 3); user_file_groups = FileUtilBase.userFileGetSecurityGroups( "/User/TRANF.doc" ); user_file_groups.viewTable(); } }
```

```java
String xml_string; xml_string = FileUtilBase.UserFileLoadXMLFromDB( "/User/xml_sample.xml" ); OlfConsole.Oprint(xml_string); Str.PrintToFile(xml_string, "C:\\Junk\\XML_sample.xml");
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String text; text = FileUtilBase.userFileLoadTextFromDB( "/User/mytextdir/world.txt" ); if(Str.isNotEmpty(text) != 0) { { OConsole.oprint( "text is " + text ); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; int ret; t = FileUtilBase.userFileLoadBinaryFromDB( "/User/alerts.doc" ); Util.tableWriteBinaryFile("C:\\local\\docs\\alerts.doc", t); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table t; t = FileUtilBase.userFileLoadTableFromDB( "/User/simdefs" ); t.viewTable(); } }
```

```java
package com.customer.mytesthello; import java.io.FileNotFoundException; import java.io.FileOutputStream; import java.io.IOException; import java.io.OutputStream; import com.olf.openjvs.*; import com.olf.openjvs.fnd.FileUtilBase; public class MyTestCode implements IScript { public void execute(IContainerContext context) throws OException { int dirNodeId = 36262; String fileName = "c:\\test.pdf"; // retrieve OByteArray from dirnode OByteArray byteArray = FileUtilBase.fileObjectRetrieveDataAsByteArray(dirNodeId, 0); // convert OByteArray to byte[] byte[] bytes = byteArray.toByteArray(); // destroy OByteArray byteArray.dispose(); // Write byte array to file OutputStream out = null; try { out = new FileOutputStream(fileName); out.write(bytes); out.close(); OConsole.oprint("wrote " + fileName); } catch (FileNotFoundException fileNotFoundException) { OConsole.oprint("Error : File not found."); } catch (IOException ioException) { OConsole.oprint("Error : IO Exception"); } } }
```

```java
package com.customer.mytesthello; import com.olf.openjvs.*; import com.olf.openjvs.fnd.FileUtilBase; public class MyTestCode implements IScript { public void execute(IContainerContext context) throws OException { int dirNodeId = 36262; // Retrieve file name for item in dir node String fileName = FileUtilBase.getFileNameFromDirNode(dirNodeId); // parse extension from file name String extension = FileUtilBase.getExtensionFromDirNodeFileName(fileName); OConsole.oprint(extension); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.OException; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = 0; String comment = 0; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table bintable = Util.tableReadBinaryFile("C:\\local\\docs\\Solving_Issues.pdf"); FileUtilBase.userFileSaveBinaryToDB(bintable, "/user/solving_issues.pdf", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); Table simlist = Util.tableLoadSimDefList(); FileUtilBase.userFileSaveTableToDB(simlist, "simtbl3.tbl", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type ); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.fnd.FileUtilBase; import com.olf.openjvs.Util; public class FileUtils implements IScript { @Override public void execute(IContainerContext arg0) throws OException { // TODO Auto-generated method stub String owner_perm = "RWX"; String group_perm = "RWX"; String public_perm = "RX"; String reference = null; String comment = null; int file_object_type = 0; Table tab = Table.tableNew(); tab.addCol("group_id", COL_TYPE_ENUM.COL_INT); tab.addRowsWithValues("1,2,3"); String file = "D:\\ab_root\\userdir\\trader1\\scripts_config_data.xml"; String XMLstring = Str.readFromFile(file); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, tab, owner_perm, group_perm, public_perm, reference, comment, file_object_type); FileUtilBase.userFileSaveXMLToDB(XMLstring, "xmlscripts3.xml", 0, -1); // -1 for security group keeps the values already associated. } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int node_id = 10025; String path; try { path = userFileGetPathFromNodeId( node_id ); } catch(OException e) { OConsole.print(e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int nodeId = 0 try { nodeId = userFileGetNodeIdFromPath("/User/test_data.xml"); } catch(OException e) { OConsole.message(e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table tab = Util.NULL_TABLE; String path = "/User/userfiles"; try { tab = FileUtilBase.userFileGetNodeInfo(path); } catch(OException e) { OConsole.message(e.getMessage()); } if( tab != Util.NULL_TABLE ) tab.viewTable(); } }
```

## Provenance

Embedded pages: `FileUtilBase.html`, `FileUtilBase_1.html`
