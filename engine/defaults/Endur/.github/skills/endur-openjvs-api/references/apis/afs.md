# Afs

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Afs extends java.lang.Object`

This class provides functionality for dealing with AFS (OpenLink Application File System that uses the database as its storage)

## Constructors

### `Afs`

```java
public Afs()
```

No description documented.

## Methods

### `retrieveTable`

```java
public static int retrieveTable( Table table, java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- filename -

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_RetrieveTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTable(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions"); test.viewTable(); test.destroy(); } }

### `retrieveTable`

```java
public static int retrieveTable( Table table, java.lang.String filename, int full_pathname) throws OException
```

Retrieves into retrieve_table the table data that was saved as an AFS file named file_name. The full_path_flag controls whether or not "SCRIPT/" is prepended to file_name before retrieving the table data. For example, if file_name="USER:trader1:/MY_TABLE", and full_path_flag=1, the table data saved as an AFS file named "USER:trader1:/MY_TABLE" will be retrieved. If full_path_flag=0, the table data saved as an AFS file named "SCRIPT/USER:trader1:/MY_TABLE" will be retrieved. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table in which the retrieved table data will be placed.
- filename - The name of the AFS file from which table data will be retrieved.
- full_pathname - (optional, default=0) A flag to control whether "SCRIPT/" will be prepended to file_name or not. If full_path_flag=0, "SCRIPT/" will be prepended to file_name. If full_path_flag=1, nothing will be prepended to file_name."

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_RetrieveTable

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTable(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions", 1); test.viewTable(); test.destroy(); } }

### `saveTable`

```java
public static int saveTable( Table table, java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table -
- filename -

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_SaveTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tables_needed_for_var_update_file_name = ""; Table raw_table = Util.NULL_TABLE; Table matrix_table = Util.NULL_TABLE; Table tables_needed_for_var_update = Util.NULL_TABLE; Table var_config_table = Util.NULL_TABLE; tables_needed_for_var_update = Table.tableNew(); tables_needed_for_var_update.addCol("raw_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("matrix_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("var_config_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addRow(); tables_needed_for_var_update.setTable("raw_table", 1, raw_table); tables_needed_for_var_update.setTable("matrix_table", 1, matrix_table); tables_needed_for_var_update.setTable("var_config_table", 1, var_config_table); // Save the raw data to the database Afs.saveTable(tables_needed_for_var_update, tables_needed_for_var_update_file_name); // *Set the tables_needed_for_var_update to Util.NULL_TABLE to avoid bogus message* // // *when the script engine would try to double destroy these subtables* tables_needed_for_var_update.setTable("raw_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("matrix_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("var_config_table", 1, Util.NULL_TABLE); } }

### `saveTable`

```java
public static int saveTable( Table table, java.lang.String filename, int full_pathname) throws OException
```

Saves the data in save_table to an AFS file named file_name. The full_path_flag controls whether or not "SCRIPT/" is prepended to file_name before saving. For example, if file_name="USER:trader1:/MY_FILE", and full_path_flag=1, the table will be saved as the AFS file named "USER:trader1:/MY_FILE". If full_path_flag=0, it will be saved as"SCRIPT/USER:trader1:/MY_FILE". The user id of the session running the script is assigned as the owner of the new file. Security Privilege 4009 (Save Full Path AFS File) is required to use the option where full_path_flag=1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - The table to be saved as an AFS file.
- filename - The name of the AFS file to be saved.
- full_pathname - (optional, default=0) A flag to control whether "SCRIPT/" will be prepended to file_name or not. If full_path_flag=0, "SCRIPT/" will be prepended to file_name. If full_path_flag=1, nothing will be prepended to file_name.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_SaveTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tables_needed_for_var_update_file_name = ""; Table raw_table = Util.NULL_TABLE; Table matrix_table = Util.NULL_TABLE; Table tables_needed_for_var_update = Util.NULL_TABLE; Table var_config_table = Util.NULL_TABLE; tables_needed_for_var_update = Table.tableNew(); tables_needed_for_var_update.addCol("raw_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("matrix_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("var_config_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addRow(); tables_needed_for_var_update.setTable("raw_table", 1, raw_table); tables_needed_for_var_update.setTable("matrix_table", 1, matrix_table); tables_needed_for_var_update.setTable("var_config_table", 1, var_config_table); // Save the raw data to the database Afs.saveTable(tables_needed_for_var_update, tables_needed_for_var_update_file_name, 0); // *Set the tables_needed_for_var_update to Util.NULL_TABLE to avoid bogus message* // // *when the script engine would try to double destroy these subtables* tables_needed_for_var_update.setTable("raw_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("matrix_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("var_config_table", 1, Util.NULL_TABLE); } }

### `deleteTable`

```java
public static int deleteTable(java.lang.String filename) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename -

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_Delete

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fname; Table tbl; // do something ... // Create or populate a table. tbl = Table.tableNew(); tbl.addCols("S(label), F(num)"); tbl.addRowsWithValues("(first), 1.0"); // Now you want to save it to a file. fname = "mydata01"; Afs.saveTable(tbl, fname); // Do something else ... // Later on you want to get the data back into the table. Afs.retrieveTable(tbl, fname); // Do something else ... // Finally, you don't need the data any more, and want to erase them. Afs.deleteTable(fname); // If the table was created by you or a script function, not just // a table pointer that was returned by a function, don't forget to // destroy it using Table.destroy(). } }

### `deleteTable`

```java
public static int deleteTable(java.lang.String filename, int full_pathname) throws OException
```

Deletes the AFS file named file_name. The full_path_flag controls whether or not "SCRIPT/" is prepended to file_name before deleting. For example, if file_name="USER:trader1:/MY_FILE", and full_path_flag=1, the AFS file named "USER:trader1:/MY_FILE" will be deleted. If full_path_flag=0, the file named"SCRIPT/USER:trader1:/MY_FILE" will be deleted. Security Privilege 4009 (Save Full Path AFS File) is required to use the option where full_path_flag=1. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- filename - The name of the AFS file to be deleted.
- full_pathname - (optional, default=0) A flag to control whether "SCRIPT/" is to be prepended to file_name or not. If full_path_flag=0, "SCRIPT/" will be prepended to file_name. If full_path_flag=1, nothing will be prepended to file_name.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_Delete

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fname; Table tbl; // do something ... // Create or populate a table. tbl = Table.tableNew(); tbl.addCols("S(label), F(num)"); tbl.addRowsWithValues("(first), 1.0"); // Now you want to save it to a file. fname = "mydata01"; Afs.saveTable(tbl, fname); // Do something else ... // Later on you want to get the data back into the table. Afs.retrieveTable(tbl, fname); // Do something else ... // Finally, you don't need the data any more, and want to erase them. Afs.deleteTable(fname, 0); // If the table was created by you or a script function, not just // a table pointer that was returned by a function, don't forget to // destroy it using Table.destroy(). } }

### `deleteFileNames`

```java
public static int deleteFileNames( Table table, int full_pathname) throws OException
```

deleteFileNames will delete all AFS files whose names are contained in the rows of the parameter delete_table. The security priviledge SAVE_FULL_PATH_AFS_FILE must be set positive for the use of this function. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- table - Table , A Table whose first column must be a string. This column should contain the names of the AFS files to be deleted. Note that there may be other columns in the Table as long as the first column contains the AFS file names. The file name column can have any name. This function will not modify this Table.
- full_pathname - int , This parameter is an integer flag represented by 1 or 0. If set to 1 then the file names in the first column of the delete_table represent a full AFS path name. If full_pathname is set to 0 then this function will append the string 'SCRIPT/' to the filename before performing the delete.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_DeleteFileNames

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename1="test1Link"; String filename2="USER:trader3:/copiedFile"; Table delete_table; OConsole.oprint("\nSTART of Afs.deleteFileNames Script"); //Setup Delete Table delete_table = Table.tableNew("AFS_DELETE_TABLE"); delete_table.addCol("file_names", COL_TYPE_ENUM.COL_STRING); delete_table.addRow(); delete_table.setString("file_names", 1, filename1); delete_table.addRow(); delete_table.setString("file_names", 1, filename2); //Perform delete and check if successful try { Afs.deleteFileNames(delete_table, 1); } catch (OException exception) { OConsole.oprint("\nUnsuccessful in attempt to delete files"); if (Table.isTableValid(delete_table) == 1) { delete_table.destroy(); } OConsole.oprint("\nEND of SCRIPT\n"); Util.exitFail(); } OConsole.oprint("\nNo problems encountered while deleting files"); if (Table.isTableValid(delete_table) == 1) { delete_table.destroy(); } OConsole.oprint("\nEnd of SCRIPT\n"); Util.exitSucceed(); } }

### `copyAllUserFiles`

```java
public static int copyAllUserFiles(java.lang.String from_user, java.lang.String to_user) throws OException
```

Copies all AFS files from from_user to to_user. Each AFS filename starting with "USER:<from_user>:/" will be copied and the new files will begin with "USER:<to_user>:/". The new files will have the same filename as the files they were copied from except for the user name portion. For example, if from_user = "trader1"and to_user = "trader2", all AFS files starting with "USER:trader1:/" will be copied and the new files will start with"USER:trader2:/". If the function attempts to copy to a file that already exists in the AFS file structure, the file will be overwritten. The first failed file copy will terminate the function. Any files copied prior to the first failure will remain. After a failure occurs, no additional files will be copied. The user id of the session running the script will be assigned as the owner of the new files. The from_user and to_user parameters must be supplied and must be different for the copy operation to take place. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_user - The name of the user from which AFS files will be copied.
- to_user - The name of the user to which AFS files will be copied.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_CopyAllUserFiles

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int delete_old_files, num_rows, retval; String from_user, message_string, tab = " ", to_user = ""; Table ask_table = Table.tableNew(), rv_table, yes_default = Table.tableNew(); yes_default.addCol("Default", COL_TYPE_ENUM.COL_STRING); yes_default.addRow(); yes_default.setString(1, 1, "Yes"); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "From User", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 2, Util.NULL_TABLE, "This is the user to copy configuration files from", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "To Users", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, Util.NULL_TABLE, "These are the users to copy configuration files to", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.YES_NO_TABLE.toInt(), "Delete Old Files?", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 1, yes_default, "'Yes' will delete all existing files for the 'to' user before beginning copy", 1); retval = Ask.viewTable(ask_table, "Copy User Config Files", "Enter the Indicated Parameters\n* =Required\nPlace Mouse on Input Areas for More Details"); if (ask_table.getColNum("return_value") < 1) { Util.exitSucceed();// Probably Canceled by User } rv_table = ask_table.getTable("return_value", 1); from_user = rv_table.getString("return_val", 1); rv_table = ask_table.getTable("return_value", 3); delete_old_files = rv_table.getInt("return_val", 1); rv_table = ask_table.getTable("return_value", 2); num_rows = rv_table.getNumRows(); // Create message String to confirm with user message_string = "Are you sure you want to copy all configuration files\n\nfrom:\n" + tab + from_user + "\n\nto:\n" + tab; for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (row > 1) { message_string += ", "; if (row == num_rows) { message_string += "and "; } else if (row % 5 == 0) { message_string += "\n" + tab; } } message_string += to_user; } message_string += ",\n\n"; if (delete_old_files != 0) { message_string += "wiping out ALL "; } else { message_string += "overwriting "; } message_string += "preexisting configuration files for "; if (num_rows > 1) { message_string += "these users?"; } else { message_string += to_user + "?"; } if (Ask.okCancel(message_string) == 0) { Util.exitSucceed(); } for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (delete_old_files != 0) { OConsole.oprint("Deleting User " + to_user + "'s Files..."); Afs.deleteAllUserFiles(to_user); OConsole.oprint("done\n"); } OConsole.oprint("Copying User " + from_user + " to " + to_user + "..."); Afs.copyAllUserFiles(from_user, to_user); OConsole.oprint("done\n"); } yes_default.destroy(); ask_table.destroy(); } }

### `copyUserFile`

```java
public static int copyUserFile(java.lang.String from_user, java.lang.String from_file, java.lang.String to_user, java.lang.String to_file) throws OException
```

Copies one or more AFS files from from_user to to_user. It is important to note that the user name, as shown in the following examples, should not be specified by the user in the file to be copied path. In this example, the user name and forward slash (USER:trader3:/) is automatically added by the system. User name entries manually inserted by the user will result in a process failure. For example, specifying USER:trader3:/BUTTON_SET_CONFIG/Tw_Listing_Button_Set_Config.7 is incorrect. The proper file path is BUTTON_SET_CONFIG/Tw_Listing_Button_Set_Config.7. USER;trader3:/ is automatically added by the System. If both from_file and to_file are specified, the AFS file named "USER:<from_user> (assigned by System):/<from_file>" will be copied and the new file will be named "USER:<to_user>:/<to_file>". If from_file="", all files starting with "USER:<from_user>:/" will be copied. If to_file="", the new files will be given the same filename as the files they were copied from except for the user name portion. For example, if from_user="trader1", from_file="MY_FILE", to_user="trader2", and to_file="", the file named"USER:trader1:/MY_FILE" will be copied and the new file will be named "USER:trader2:/MY_FILE". If the function attempts to copy to a file that already exists, the file will be overwritten. The first failed file copy will terminate the function. Any files copied prior to the first failure will remain. After a failure occurs, no additional files will be copied. The user id of the session running the script will be assigned as the owner of the new files. The resulting source filename and destination filename must be different for the file copy operation to take place. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_user - The name of the user from which AFS files will be copied. (This value is automatically added by the System)
- from_file - The name of the AFS file to be copied from. If from_file="", all files starting with "USER:<from_user>:/" will be copied.
- to_user - The name of the user to which AFS files will be copied.
- to_file - The name to be given to the AFS file that is created or overwritten. If to_file="", the new files will be given the same filename as the files they were copied from except for the user name portion.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_CopyUserFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String from_user, to_user, from_file, to_file; OConsole.oprint("\nStart of Afs.copyUserFile script"); //Define source user from_user = "trader1"; //Define source files or leave blank for entire directory from_file = "idx_default"; // Using AFS File USER:trader1/idx_default //Define destination user to_user = "trader3"; //Define filename of copied file, if blank use same name as source to_file = "copiedFile"; //Copying file to USER:trader3/copiedFile if (to_file == "") { OConsole.oprint("\nCopying all files in directory from " + from_user); } else { OConsole.oprint("\nCopying " + from_file + " from " + from_user); } try { Afs.copyUserFile(from_user, from_file, to_user, to_file); } catch (OException exception) { OConsole.oprint("\nERROR: Problem copying file to another user"); OConsole.oprint("\nEnd of Afs.copyUserFile script\n"); Util.exitFail(); } OConsole.oprint("\nSuccessful copying"); OConsole.oprint("\nEnd of Afs.copyUserFile script\n"); Util.exitSucceed(); } }

### `createLink`

```java
public static int createLink(java.lang.String from_filename, java.lang.String to_filename) throws OException
```

Creates a symbolic link named to_filename that points to from_filename. Link files are usually found in the user directory within AFS. The linked-to-file usually is located in the PUBLIC directory, which is shared among multiple users. Most of the window configurations access an AFS filename using the user name. This file in turn can be linked to another AFS file found in the PUBLIC folder. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- from_filename - the file to which the new link will point.
- to_filename - the name of the new link.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_CreateSymlink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fromFilename, toFilename; OConsole.oprint("\nStart Afs.createLink script"); //File to linked to fromFilename = "PUBLIC/CommPricingFormula/test1"; //Access this file will in turn access the test1 file in //PUBLIC/CommPricingFormula folder from now on. toFilename = "test1Link"; try { Afs.createLink(fromFilename, toFilename); } catch (OException exception) { OConsole.oprint("\nERROR: Unable to create link"); OConsole.oprint("\nEnd Afs.createLink script"); Util.exitFail(); } OConsole.oprint("\nSuccessfully created AFS link"); OConsole.oprint("\nEnd Afs.createLink script"); Util.exitSucceed(); } }

### `deleteAllUserFiles`

```java
public static int deleteAllUserFiles(java.lang.String user) throws OException
```

Deletes all AFS files for the specified user. All AFS files starting with "USER:<user_name>:/" will be deleted. For example, if user_name="trader1", all AFS files starting with "USER:trader1:/" will be deleted. The first failed file deletion will terminate the function. Any files deleted prior to the first failed deletion will remain deleted. After a failure occurs, no additional files will be deleted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user - The name of the user for which AFS files will be deleted.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_DeleteAllUserFiles

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int delete_old_files, num_rows, retval; String from_user, message_string, tab = " ", to_user = ""; Table ask_table = Table.tableNew(), rv_table, yes_default = Table.tableNew(); yes_default.addCol("Default", COL_TYPE_ENUM.COL_STRING); yes_default.addRow(); yes_default.setString(1, 1, "Yes"); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "From User", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 2, Util.NULL_TABLE, "This is the user to copy configuration files from", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "To Users", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, Util.NULL_TABLE, "These are the users to copy configuration files to", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.YES_NO_TABLE.toInt(), "Delete Old Files?", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 1, yes_default, "'Yes' will delete all existing files for the 'to' user before beginning copy", 1); retval = Ask.viewTable(ask_table, "Copy User Config Files", "Enter the Indicated Parameters\n* =Required\nPlace Mouse on Input Areas for More Details"); if (ask_table.getColNum("return_value") < 1) { Util.exitSucceed();// Probably Canceled by User } rv_table = ask_table.getTable("return_value", 1); from_user = rv_table.getString("return_val", 1); rv_table = ask_table.getTable("return_value", 3); delete_old_files = rv_table.getInt("return_val", 1); rv_table = ask_table.getTable("return_value", 2); num_rows = rv_table.getNumRows(); // Create message String to confirm with user message_string = "Are you sure you want to copy all configuration files\n\nfrom:\n" + tab + from_user + "\n\nto:\n" + tab; for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (row > 1) { message_string += ", "; if (row == num_rows) { message_string += "and "; } else if (row % 5 == 0) { message_string += "\n" + tab; } } message_string += to_user; } message_string += ",\n\n"; if (delete_old_files != 0) { message_string += "wiping out ALL "; } else { message_string += "overwriting "; } message_string += "preexisting configuration files for "; if (num_rows > 1) { message_string += "these users?"; } else { message_string += to_user + "?"; } if (Ask.okCancel(message_string) == 0) { Util.exitSucceed(); } for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (delete_old_files != 0) { OConsole.oprint("Deleting User " + to_user + "'s Files..."); Afs.deleteAllUserFiles(to_user); OConsole.oprint("done\n"); } OConsole.oprint("Copying User " + from_user + " to " + to_user + "..."); Afs.copyAllUserFiles(from_user, to_user); OConsole.oprint("done\n"); } yes_default.destroy(); ask_table.destroy(); } }

### `deleteUserFile`

```java
public static int deleteUserFile(java.lang.String user, java.lang.String file) throws OException
```

Deletes one or more AFS files for the specified user. The AFS file named "USER:<user_name>:/<file_name>" will be deleted. For example, if user_name="trader1", and file_name="MY_FILE", the AFS file named "USER:trader1:/MY_FILE" will be deleted. If file_name="", all files starting with "USER:trader1:/" will be deleted. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- user - The name of the user for which AFS files will be deleted.
- file - The name of the AFS file to be deleted. If file_name="", all files for the specified user will be deleted.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_DeleteUserFile

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String user, file; int retval; OConsole.oprint("\nStart of AFS_DeleteUserFile script"); //Define source user user = "trader3"; //WARNING: If file is left blank, it will delete ALL files in username directory file = "copiedFile"; if (file == "") { retval = Ask.okCancel("\nAre you sure you want to delete all files?"); if (retval == 1) { OConsole.oprint("\nUser chose to delete all files"); } else { OConsole.oprint("\nUser cancelled choice to delete all files, EXITING...\n"); Util.exitFail(); } } else { retval = Ask.okCancel("\nAre you sure you want to delete " + file + "?"); if (retval == 1) { OConsole.oprint("\nUser chose to proceed to delete file"); } else { OConsole.oprint("\nUser cancelled choice to delete file, EXITING...\n"); Util.exitFail(); } OConsole.oprint("\nDeleting " + file + " from " + user); } try { Afs.deleteUserFile(user, file); } catch (OException exception) { OConsole.oprint("\nERROR: Problem deleting file"); OConsole.oprint("\nEnd of AFS_DeleteUserFile script\n"); Util.exitFail(); } OConsole.oprint("\nSuccessful deletion"); OConsole.oprint("\nEnd of AFS_DeleteUserFile script\n"); Util.exitSucceed(); } }

### `retrieveTables`

```java
public static int retrieveTables( Table table, java.lang.String filename) throws OException
```

Retrieves into retrieve_table the table data that matches an AFS file named file_name. The wildcard can be used in the file_name for retrieving the table data. For example, if file_name="USER:%:/MY_TABLE", This will retrieve all users MY_TABLE entries. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- table - The table in which the retrieved table data will be placed.
- filename - The name of the AFS file with wildcard, from which table data will be retrieved.

**Throws**
- OException

**AvsFunction:** SCRIPT_AFS_RetrieveTables

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTables(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions/" + "%"); test.viewTable(); test.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTable(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions"); test.viewTable(); test.destroy(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTable(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions", 1); test.viewTable(); test.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tables_needed_for_var_update_file_name = ""; Table raw_table = Util.NULL_TABLE; Table matrix_table = Util.NULL_TABLE; Table tables_needed_for_var_update = Util.NULL_TABLE; Table var_config_table = Util.NULL_TABLE; tables_needed_for_var_update = Table.tableNew(); tables_needed_for_var_update.addCol("raw_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("matrix_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("var_config_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addRow(); tables_needed_for_var_update.setTable("raw_table", 1, raw_table); tables_needed_for_var_update.setTable("matrix_table", 1, matrix_table); tables_needed_for_var_update.setTable("var_config_table", 1, var_config_table); // Save the raw data to the database Afs.saveTable(tables_needed_for_var_update, tables_needed_for_var_update_file_name); // *Set the tables_needed_for_var_update to Util.NULL_TABLE to avoid bogus message* // // *when the script engine would try to double destroy these subtables* tables_needed_for_var_update.setTable("raw_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("matrix_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("var_config_table", 1, Util.NULL_TABLE); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String tables_needed_for_var_update_file_name = ""; Table raw_table = Util.NULL_TABLE; Table matrix_table = Util.NULL_TABLE; Table tables_needed_for_var_update = Util.NULL_TABLE; Table var_config_table = Util.NULL_TABLE; tables_needed_for_var_update = Table.tableNew(); tables_needed_for_var_update.addCol("raw_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("matrix_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addCol("var_config_table", COL_TYPE_ENUM.COL_TABLE); tables_needed_for_var_update.addRow(); tables_needed_for_var_update.setTable("raw_table", 1, raw_table); tables_needed_for_var_update.setTable("matrix_table", 1, matrix_table); tables_needed_for_var_update.setTable("var_config_table", 1, var_config_table); // Save the raw data to the database Afs.saveTable(tables_needed_for_var_update, tables_needed_for_var_update_file_name, 0); // *Set the tables_needed_for_var_update to Util.NULL_TABLE to avoid bogus message* // // *when the script engine would try to double destroy these subtables* tables_needed_for_var_update.setTable("raw_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("matrix_table", 1, Util.NULL_TABLE); tables_needed_for_var_update.setTable("var_config_table", 1, Util.NULL_TABLE); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fname; Table tbl; // do something ... // Create or populate a table. tbl = Table.tableNew(); tbl.addCols("S(label), F(num)"); tbl.addRowsWithValues("(first), 1.0"); // Now you want to save it to a file. fname = "mydata01"; Afs.saveTable(tbl, fname); // Do something else ... // Later on you want to get the data back into the table. Afs.retrieveTable(tbl, fname); // Do something else ... // Finally, you don't need the data any more, and want to erase them. Afs.deleteTable(fname); // If the table was created by you or a script function, not just // a table pointer that was returned by a function, don't forget to // destroy it using Table.destroy(). } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fname; Table tbl; // do something ... // Create or populate a table. tbl = Table.tableNew(); tbl.addCols("S(label), F(num)"); tbl.addRowsWithValues("(first), 1.0"); // Now you want to save it to a file. fname = "mydata01"; Afs.saveTable(tbl, fname); // Do something else ... // Later on you want to get the data back into the table. Afs.retrieveTable(tbl, fname); // Do something else ... // Finally, you don't need the data any more, and want to erase them. Afs.deleteTable(fname, 0); // If the table was created by you or a script function, not just // a table pointer that was returned by a function, don't forget to // destroy it using Table.destroy(). } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String filename1="test1Link"; String filename2="USER:trader3:/copiedFile"; Table delete_table; OConsole.oprint("\nSTART of Afs.deleteFileNames Script"); //Setup Delete Table delete_table = Table.tableNew("AFS_DELETE_TABLE"); delete_table.addCol("file_names", COL_TYPE_ENUM.COL_STRING); delete_table.addRow(); delete_table.setString("file_names", 1, filename1); delete_table.addRow(); delete_table.setString("file_names", 1, filename2); //Perform delete and check if successful try { Afs.deleteFileNames(delete_table, 1); } catch (OException exception) { OConsole.oprint("\nUnsuccessful in attempt to delete files"); if (Table.isTableValid(delete_table) == 1) { delete_table.destroy(); } OConsole.oprint("\nEND of SCRIPT\n"); Util.exitFail(); } OConsole.oprint("\nNo problems encountered while deleting files"); if (Table.isTableValid(delete_table) == 1) { delete_table.destroy(); } OConsole.oprint("\nEnd of SCRIPT\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int delete_old_files, num_rows, retval; String from_user, message_string, tab = " ", to_user = ""; Table ask_table = Table.tableNew(), rv_table, yes_default = Table.tableNew(); yes_default.addCol("Default", COL_TYPE_ENUM.COL_STRING); yes_default.addRow(); yes_default.setString(1, 1, "Yes"); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "From User", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 2, Util.NULL_TABLE, "This is the user to copy configuration files from", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.PERSONNEL_TABLE.toInt(), "To Users", 2, ASK_SELECT_TYPES.ASK_MULTI_SELECT.toInt(), 2, Util.NULL_TABLE, "These are the users to copy configuration files to", 1); Ask.setRefTable(ask_table, SHM_USR_TABLES_ENUM.YES_NO_TABLE.toInt(), "Delete Old Files?", 2, ASK_SELECT_TYPES.ASK_SINGLE_SELECT.toInt(), 1, yes_default, "'Yes' will delete all existing files for the 'to' user before beginning copy", 1); retval = Ask.viewTable(ask_table, "Copy User Config Files", "Enter the Indicated Parameters\n* =Required\nPlace Mouse on Input Areas for More Details"); if (ask_table.getColNum("return_value") < 1) { Util.exitSucceed();// Probably Canceled by User } rv_table = ask_table.getTable("return_value", 1); from_user = rv_table.getString("return_val", 1); rv_table = ask_table.getTable("return_value", 3); delete_old_files = rv_table.getInt("return_val", 1); rv_table = ask_table.getTable("return_value", 2); num_rows = rv_table.getNumRows(); // Create message String to confirm with user message_string = "Are you sure you want to copy all configuration files\n\nfrom:\n" + tab + from_user + "\n\nto:\n" + tab; for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (row > 1) { message_string += ", "; if (row == num_rows) { message_string += "and "; } else if (row % 5 == 0) { message_string += "\n" + tab; } } message_string += to_user; } message_string += ",\n\n"; if (delete_old_files != 0) { message_string += "wiping out ALL "; } else { message_string += "overwriting "; } message_string += "preexisting configuration files for "; if (num_rows > 1) { message_string += "these users?"; } else { message_string += to_user + "?"; } if (Ask.okCancel(message_string) == 0) { Util.exitSucceed(); } for (int row = 1; row <= num_rows; row++) { to_user = rv_table.getString("return_val", row); if (delete_old_files != 0) { OConsole.oprint("Deleting User " + to_user + "'s Files..."); Afs.deleteAllUserFiles(to_user); OConsole.oprint("done\n"); } OConsole.oprint("Copying User " + from_user + " to " + to_user + "..."); Afs.copyAllUserFiles(from_user, to_user); OConsole.oprint("done\n"); } yes_default.destroy(); ask_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String from_user, to_user, from_file, to_file; OConsole.oprint("\nStart of Afs.copyUserFile script"); //Define source user from_user = "trader1"; //Define source files or leave blank for entire directory from_file = "idx_default"; // Using AFS File USER:trader1/idx_default //Define destination user to_user = "trader3"; //Define filename of copied file, if blank use same name as source to_file = "copiedFile"; //Copying file to USER:trader3/copiedFile if (to_file == "") { OConsole.oprint("\nCopying all files in directory from " + from_user); } else { OConsole.oprint("\nCopying " + from_file + " from " + from_user); } try { Afs.copyUserFile(from_user, from_file, to_user, to_file); } catch (OException exception) { OConsole.oprint("\nERROR: Problem copying file to another user"); OConsole.oprint("\nEnd of Afs.copyUserFile script\n"); Util.exitFail(); } OConsole.oprint("\nSuccessful copying"); OConsole.oprint("\nEnd of Afs.copyUserFile script\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String fromFilename, toFilename; OConsole.oprint("\nStart Afs.createLink script"); //File to linked to fromFilename = "PUBLIC/CommPricingFormula/test1"; //Access this file will in turn access the test1 file in //PUBLIC/CommPricingFormula folder from now on. toFilename = "test1Link"; try { Afs.createLink(fromFilename, toFilename); } catch (OException exception) { OConsole.oprint("\nERROR: Unable to create link"); OConsole.oprint("\nEnd Afs.createLink script"); Util.exitFail(); } OConsole.oprint("\nSuccessfully created AFS link"); OConsole.oprint("\nEnd Afs.createLink script"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String user, file; int retval; OConsole.oprint("\nStart of AFS_DeleteUserFile script"); //Define source user user = "trader3"; //WARNING: If file is left blank, it will delete ALL files in username directory file = "copiedFile"; if (file == "") { retval = Ask.okCancel("\nAre you sure you want to delete all files?"); if (retval == 1) { OConsole.oprint("\nUser chose to delete all files"); } else { OConsole.oprint("\nUser cancelled choice to delete all files, EXITING...\n"); Util.exitFail(); } } else { retval = Ask.okCancel("\nAre you sure you want to delete " + file + "?"); if (retval == 1) { OConsole.oprint("\nUser chose to proceed to delete file"); } else { OConsole.oprint("\nUser cancelled choice to delete file, EXITING...\n"); Util.exitFail(); } OConsole.oprint("\nDeleting " + file + " from " + user); } try { Afs.deleteUserFile(user, file); } catch (OException exception) { OConsole.oprint("\nERROR: Problem deleting file"); OConsole.oprint("\nEnd of AFS_DeleteUserFile script\n"); Util.exitFail(); } OConsole.oprint("\nSuccessful deletion"); OConsole.oprint("\nEnd of AFS_DeleteUserFile script\n"); Util.exitSucceed(); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int ret; Table test; test = Table.tableNew(); ret = Afs.retrieveTables(test, "PUBLIC/PIVOT_CONFIG/POS_SHAREABLE_M/Security Positions/" + "%"); test.viewTable(); test.destroy(); } }
```

## Provenance

Embedded pages: `Afs.html`, `Afs_1.html`
