# DataMaint

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DataMaint extends java.lang.Object`

This class contains methods for archiving and purging of data in Endur/Findur.

## Constructors

### `DataMaint`

```java
public DataMaint()
```

No description documented.

## Methods

### `archiveDB`

```java
public static int archiveDB(int archive_data_type, int archive_op_type, int retain_date) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type -
- archive_op_type -
- retain_date -

**Throws**
- OException

**AvsFunction:** ARCHIVE_ArchiveDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `archiveDB`

```java
public static int archiveDB(int archive_data_type, int archive_op_type, int retain_date, int no_op_mode) throws OException
```

Moves data to an archive database table if older than the retain_date. In V80R1 and higher, a new OpenJVS function databaseData has been created to only purge data from the database table. Conversely, archiveDB can be used to archive and purge data from the database by specifying the Archive Operation Type. If all that is required is to purge data from the database, then use the function databaseData in lieu of archiveDB . There comes a point in the lifetime of a deal where it is no longer useful. It is at this point where it would be beneficial to purge the deal from the database and reclaim its space. Endur/Findur now supports the purging of these deals via a script function archiveDB (). The previous methods of purging deals from the database are no longer supported. There are four Archive Operation Types (AOT): 1. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD 2. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_ARCHIVE 3. ARCHIVE_OP_TYPES.AOT_RECOVER_FROM_ARCHIVE 4. ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE Not all AOTs can be used with all ADTs. In V6.0 and below, check the Archive Configuration window in Admin > Static data for a version-specific list of which data types are present, and the valid operation types for each. In V6.0R1 and above, check the Archive Configuration window in Admin --> General Administration Tab-->Archive/Purge Configuration button for a version-specific list of which data types are present, and the valid operation types for each. Archiving is allowed in a subset of purging entries. Typical items that can be archived include: Account Balance History (ARCHIVE_DATA_TYPES.ADT_ACC_BALANCE_HISTORY) Account Incremental History (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY) Account Sub Entries (ARCHIVE_DATA_TYPES.ADT_ACC_SUB_ENTRIES) IDX Market Data Accounting (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_ACCOUNTING) IDX Market Data Closing (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_CLOSING) Purge Closing Correlation Data (ARCHIVE_DATA_TYPES.ADT_COR_DATA_CLOSING) Purge Closing Volatility Data (ARCHIVE_DATA_TYPES.ADT_VOL_DATA_CLOSING) An example of the function archiving Account Incremental History is shown below: archiveDB (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, iteration) Requires security privilege, STATIC_DATA_PURGE_ARCHIVE_DATA_TYPES. For a list of data type enumerations on a given version of Endur/Findur, open the Archive/Purge Configuration window, using the following procedure: Admin Manager --> General Administration tab --> Archive/Purge Configuration All ab_tran records that are purged are copied into the ab_tran_purged database table. Their last_update and user_id fields are updated to represent the time and the user that performed the archive operation. All deal purging operations are logged to the archive_log database table. The following stored procedures have been removed from the database. Any scripts that call these stored procedures will need to be addressed. purge_amended_tran_num purge_authorization_tran purge_deleted_deal_num purge_cancelled_deal_num purge_matured_deal_num It is recommended to make AND MAINTAIN a database dump before any purge operation. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type - could be any of the ADT_... values (see enumerations that begin with ADT_, as listed in this glossary).
- archive_op_type - this should always be ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD for data types that affect deals.
- retain_date - is a Julian date representing the date from which data should be retained. Any deals earlier than this date will be purged. NOTE: retain_date does not apply to authorization transactions. Any authorization transactions that are no longer at a validation status and whose last update is less than the system configuration date, will be purged.
- no_op_mode -

**Throws**
- OException

**AvsFunction:** ARCHIVE_ArchiveDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today(), 0); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `isOperationValid`

```java
public static int isOperationValid(int archive_data_type, int archive_op_type) throws OException
```

Determines if a particular archive operation type is valid for a particular archive operation data type. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type - The archive data type.
- archive_op_type - The archive operation type.

**Throws**
- OException

**AvsFunction:** ARCHIVE_IsOperationValid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE //DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), // ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `databaseData`

```java
public static int databaseData(int archive_data_type, int retain_date) throws OException
```

This function purges all records prior to the given retain_date argument from the database table uniquely associated with the archive_data_type argument. A person would use this function if they wish to purge a database table using an OpenJVS script. The function does not manipulate any of its arguments. Requires security privilege, STATIC_DATA_PURGE_ARCHIVE_DATA_TYPES. From V8.0R1 and up this function should be used for purging database tables. The end user should no longer call the OpenJVS function, archiveDB () for this purpose. When creating a script calling this function, the end user should first call the function isPurgeValid () to see if purging is even possible. Also the user should first launch the Purge Configuration application from the Administration Manager, and ensure that they belong to the 'Purge from Production Security Group' listed for the table they wish to purge, else the databaseData () function will fail. Prerequisites: The end user must belong to the security group that has been given permission to purge this table. To make sure this is the case, the end user should launch the Purge Configuration application from the Administration Manager, and select the 'Purge from Production Security Group' to which they belong. Security: The user must belong to the security group that has been given permission to purge this table. To make sure this is the case, the end user should launch the Purge Configuration application from the Administration Manager, and select the "Purge from Production Security Group" to which they belong. GUI: From the Administration Manager in the General Administration tab click on the Purge Configuration button. When that application is launched select the row in the table displayed containing the 'Purge Code' corresponding to the table to be purged. Once that row is selected click on the 'Purge from Production' button. Follow the displayed instructions from there, namely selecting a retain date from a displayed calendar. For example if we wish to purge the database table, tran_field_nfy_h, use the search button in the Purge Configuration application to search for Tran. We are eventually led to the row containing "Tran Field Notifications Hist" in the column, 'Purge Data Type Name'. Select this row and then click on the 'Purge from Production' button. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type - is an integer uniquely associated with the database table to be purged. Permitted values are found in the file scr_mlfuncs_enum.ml, having the prefix ADT_.
- retain_date - is an integer representing the number of days since January 1, 1990. Records prior to this date will be purged from the database table. The exception to this, is that if the database table to be purged has versions for each unique key, then the last version for each key will never be deleted, regardless of the retain date.

**Throws**
- OException

**AvsFunction:** PURGE_DatabaseData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. int adt_type = ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY.toInt(); // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(adt_type) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(adt_type, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }

### `isPurgeValid`

```java
public static int isPurgeValid(int archive_data_type) throws OException
```

Given an archive data type, this function determines if it is possible to purge records in this table from the database. This function would be used by someone wishing to purge some records from the table with the given archive data type, to see if purging was even possible. This function does not manipulate its argument. This function is meant to be used before actually purging records from a database table, to see if indeed the purging can take place. It is meant to be called inside a function that is to do the actual purging. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type - this argument represents the unique ARCHIVE DATA TYPE associated with a database table. It can be found in the file scr_mlfuncs_enum.ml which shows in addition all the permitted values, namely those values with the prefix, ADT_ .

**Throws**
- OException

**AvsFunction:** PURGE_IsPurgeValid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. int adt_type = ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY.toInt(); // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(adt_type) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(adt_type, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }

### `tranPurge`

```java
public static int tranPurge(int archive_data_type, int tran_num) throws OException
```

Purges the deal/transaction given the deal_tracking_number/tran_num and the archive data type. This function uses either the deal number or the tranasction number to purge the deal/transaction depending on the archive data type defined in the first argument (i.e., ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL would use the deal number to purge the deal). Please refer to the argument section to see the various archive data types/ that are used. One of the following securities is required: 1650 Purge Amended Transaction 1651 Purge Authorization Transaction 1652 Purge Deleted Deal 1653 Purge Cancelled Deal 1654 Purge Matured Deal 1655 Purge Composer Deal MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- archive_data_type - the archive data type of the deal which is one of the following: ARCHIVE_DATA_TYPES.ADT_PURGE_AMENDED_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_AUTHORIZATION_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_DELETED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_MATURED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_COMPOSER_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_MATURED_HOLDING_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_AMENDED_HOLDING_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_CLOSEOUT_DEAL (uses the Deal Num)
- tran_num - transaction number on the deal to be purged, or, Deal Num on the deal

**Throws**
- OException

**AvsFunction:** TRAN_Purge

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String msg; int retVal, dealNum = 12345; retVal = DataMaint.tranPurge(ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL.toInt(), dealNum); if (retVal != 1){ msg = DBUserTable.dbretrieveErrorInfo(retVal, " Unable to purge deal " + dealNum); OConsole.oprint(msg); } else { msg = "Purged deal " + dealNum; OConsole.oprint(msg); } } }

### `purgeIdxClosingData`

```java
public static int purgeIdxClosingData(int index_id) throws OException
```

This function will delete closing data from the idx_market_data table given and index_id. Security privileges needed: PURGE_MARKET_DATA, Security ID 1660. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index whose closing data will be deleted.

**Throws**
- OException

**AvsFunction:** PURGE_PurgeIdxClosingData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = DataMaint.purgeIdxClosingData(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }

### `purgeDeletedIdxDef`

```java
public static int purgeDeletedIdxDef(int index_id) throws OException
```

This function will delete data from the idx_def table that has a db_status of 3, which is deleted. Security privilege: PURGE_MARKET_DATA, Security ID 1660 is required. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index whose closing data will be deleted.

**Throws**
- OException

**AvsFunction:** PURGE_PurgeDeletedIdxDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = DataMaint.purgeDeletedIdxDef(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }

### `purgeAmendedIdxDef`

```java
public static int purgeAmendedIdxDef(int index_id) throws OException
```

This function will delete data from the idx_def table that has a db_status of 2, which is amended. All closing data for this index definition must first be purged. Must have security privileges: PURGE_MARKET_DATA, Security ID 1660. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- index_id - The id of the index definition to be deleted.

**Throws**
- OException

**AvsFunction:** PURGE_PurgeAmendedIdxDef

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; // First purge closing data retVal = DataMaint.purgeIdxClosingData(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform error checking } retVal = DataMaint.purgeAmendedIdxDef(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }

### `archiveDB`

```java
public static int archiveDB( ARCHIVE_DATA_TYPES archive_data_type, ARCHIVE_OP_TYPES archive_op_type, int retain_date) throws OException
```

Moves data to an archive database table if older than the retain_date. In V80R1 and higher, a new OpenJVS function databaseData has been created to only purge data from the database table. Conversely, archiveDB can be used to archive and purge data from the database by specifying the Archive Operation Type. If all that is required is to purge data from the database, then use the function databaseData in lieu of archiveDB . There comes a point in the lifetime of a deal where it is no longer useful. It is at this point where it would be beneficial to purge the deal from the database and reclaim its space. Endur/Findur now supports the purging of these deals via a script function archiveDB (). The previous methods of purging deals from the database are no longer supported. There are four Archive Operation Types (AOT): 1. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD 2. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_ARCHIVE 3. ARCHIVE_OP_TYPES.AOT_RECOVER_FROM_ARCHIVE 4. ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE Not all AOTs can be used with all ADTs. In V6.0 and below, check the Archive Configuration window in Admin > Static data for a version-specific list of which data types are present, and the valid operation types for each. In V6.0R1 and above, check the Archive Configuration window in Admin --> General Administration Tab-->Archive/Purge Configuration button for a version-specific list of which data types are present, and the valid operation types for each. Archiving is allowed in a subset of purging entries. Typical items that can be archived include: Account Balance History (ARCHIVE_DATA_TYPES.ADT_ACC_BALANCE_HISTORY) Account Incremental History (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY) Account Sub Entries (ARCHIVE_DATA_TYPES.ADT_ACC_SUB_ENTRIES) IDX Market Data Accounting (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_ACCOUNTING) IDX Market Data Closing (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_CLOSING) Purge Closing Correlation Data (ARCHIVE_DATA_TYPES.ADT_COR_DATA_CLOSING) Purge Closing Volatility Data (ARCHIVE_DATA_TYPES.ADT_VOL_DATA_CLOSING) An example of the function archiving Account Incremental History is shown below: archiveDB (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, iteration) Requires security privilege, STATIC_DATA_PURGE_ARCHIVE_DATA_TYPES. For a list of data type enumerations on a given version of Endur/Findur, open the Archive/Purge Configuration window, using the following procedure: Admin Manager --> General Administration tab --> Archive/Purge Configuration All ab_tran records that are purged are copied into the ab_tran_purged database table. Their last_update and user_id fields are updated to represent the time and the user that performed the archive operation. All deal purging operations are logged to the archive_log database table. The following stored procedures have been removed from the database. Any scripts that call these stored procedures will need to be addressed. purge_amended_tran_num purge_authorization_tran purge_deleted_deal_num purge_cancelled_deal_num purge_matured_deal_num It is recommended to make AND MAINTAIN a database dump before any purge operation.

**Parameters**
- archive_data_type - The type of data to archive.
- archive_op_type - The type of archiving operations. This should always be ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD for data types that affect deals.
- retain_date - is a Julian date representing the date from which data should be retained. Any deals earlier than this date will be purged. NOTE: retain_date does not apply to authorization transactions. Any authorization transactions that are no longer at a validation status and whose last update is less than the system configuration date, will be purged.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and throws OException on failure.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** SCRIPT_ARCHIVE_ArchiveDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, OCalendar.today(), 0); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `archiveDB`

```java
public static int archiveDB( ARCHIVE_DATA_TYPES archive_data_type, ARCHIVE_OP_TYPES archive_op_type, int retain_date, int no_op_mode_param) throws OException
```

Moves data to an archive database table if older than the retain_date. In V80R1 and higher, a new OpenJVS function databaseData has been created to only purge data from the database table. Conversely, archiveDB can be used to archive and purge data from the database by specifying the Archive Operation Type. If all that is required is to purge data from the database, then use the function databaseData in lieu of archiveDB . There comes a point in the lifetime of a deal where it is no longer useful. It is at this point where it would be beneficial to purge the deal from the database and reclaim its space. Endur/Findur now supports the purging of these deals via a script function archiveDB (). The previous methods of purging deals from the database are no longer supported. There are four Archive Operation Types (AOT): 1. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD 2. ARCHIVE_OP_TYPES.AOT_PURGE_FROM_ARCHIVE 3. ARCHIVE_OP_TYPES.AOT_RECOVER_FROM_ARCHIVE 4. ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE Not all AOTs can be used with all ADTs. In V6.0 and below, check the Archive Configuration window in Admin > Static data for a version-specific list of which data types are present, and the valid operation types for each. In V6.0R1 and above, check the Archive Configuration window in Admin --> General Administration Tab-->Archive/Purge Configuration button for a version-specific list of which data types are present, and the valid operation types for each. Archiving is allowed in a subset of purging entries. Typical items that can be archived include: Account Balance History (ARCHIVE_DATA_TYPES.ADT_ACC_BALANCE_HISTORY) Account Incremental History (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY) Account Sub Entries (ARCHIVE_DATA_TYPES.ADT_ACC_SUB_ENTRIES) IDX Market Data Accounting (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_ACCOUNTING) IDX Market Data Closing (ARCHIVE_DATA_TYPES.ADT_IDX_MARKET_DATA_CLOSING) Purge Closing Correlation Data (ARCHIVE_DATA_TYPES.ADT_COR_DATA_CLOSING) Purge Closing Volatility Data (ARCHIVE_DATA_TYPES.ADT_VOL_DATA_CLOSING) An example of the function archiving Account Incremental History is shown below: archiveDB (ARCHIVE_DATA_TYPES.ADT_ACC_INCREMENTAL_HISTORY, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, iteration) Requires security privilege, STATIC_DATA_PURGE_ARCHIVE_DATA_TYPES. For a list of data type enumerations on a given version of Endur/Findur, open the Archive/Purge Configuration window, using the following procedure: Admin Manager --> General Administration tab --> Archive/Purge Configuration All ab_tran records that are purged are copied into the ab_tran_purged database table. Their last_update and user_id fields are updated to represent the time and the user that performed the archive operation. All deal purging operations are logged to the archive_log database table. The following stored procedures have been removed from the database. Any scripts that call these stored procedures will need to be addressed. purge_amended_tran_num purge_authorization_tran purge_deleted_deal_num purge_cancelled_deal_num purge_matured_deal_num It is recommended to make AND MAINTAIN a database dump before any purge operation. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- archive_data_type - The type of data to archive.
- archive_op_type - The type of archiving operations. This should always be ARCHIVE_OP_TYPES.AOT_PURGE_FROM_PROD for data types that affect deals.
- retain_date - is a Julian date representing the date from which data should be retained. Any deals earlier than this date will be purged. NOTE: retain_date does not apply to authorization transactions. Any authorization transactions that are no longer at a validation status and whose last update is less than the system configuration date, will be purged.
- no_op_mode_param - A flag to indicate if the process should commit the changes, 0 = commit changes 1 = don't commit changes.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and throws OException on failure.

**Throws**
- OException - This method throws an OException on a failure.

**AvsFunction:** SCRIPT_ARCHIVE_ArchiveDB

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, OCalendar.today(), 0); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `isOperationValid`

```java
public static int isOperationValid( ARCHIVE_DATA_TYPES archive_data_type, ARCHIVE_OP_TYPES archive_op_type) throws OException
```

Determines if a particular archive operation type is valid for a particular archive operation data type. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- archive_data_type - The type of data to archive.
- archive_op_type - The type of archive operation to perform.

**Returns:** This method returns one if it is valid and zero if it is not valid.

**Throws**
- OException

**AvsFunction:** SCRIPT_ARCHIVE_IsOperationValid

**Example:** [import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG,ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE //DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), // ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }

### `databaseData`

```java
public static int databaseData( ARCHIVE_DATA_TYPES archive_data_type, int retain_date) throws OException
```

This function purges all records prior to the given retain_date argument from the database table uniquely associated with the archive_data_type argument. A person would use this function if they wish to purge a database table using an OpenJVS script. The function does not manipulate any of its arguments. Requires security privilege, STATIC_DATA_PURGE_ARCHIVE_DATA_TYPES. From V8.0R1 and up this function should be used for purging database tables. The end user should no longer call the OpenJVS function, archiveDB () for this purpose. When creating a script calling this function, the end user should first call the function isPurgeValid () to see if purging is even possible. Also the user should first launch the Purge Configuration application from the Administration Manager, and ensure that they belong to the 'Purge from Production Security Group' listed for the table they wish to purge, else the databaseData () function will fail. Prerequisites: The end user must belong to the security group that has been given permission to purge this table. To make sure this is the case, the end user should launch the Purge Configuration application from the Administration Manager, and select the 'Purge from Production Security Group' to which they belong. Security: The user must belong to the security group that has been given permission to purge this table. To make sure this is the case, the end user should launch the Purge Configuration application from the Administration Manager, and select the "Purge from Production Security Group" to which they belong. GUI: From the Administration Manager in the General Administration tab click on the Purge Configuration button. When that application is launched select the row in the table displayed containing the 'Purge Code' corresponding to the table to be purged. Once that row is selected click on the 'Purge from Production' button. Follow the displayed instructions from there, namely selecting a retain date from a displayed calendar. For example if we wish to purge the database table, tran_field_nfy_h, use the search button in the Purge Configuration application to search for Tran. We are eventually led to the row containing "Tran Field Notifications Hist" in the column, 'Purge Data Type Name'. Select this row and then click on the 'Purge from Production' button. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- archive_data_type - The type of data to archive.
- retain_date - is an integer representing the number of days since January 1, 1990. Records prior to this date will be purged from the database table. The exception to this, is that if the database table to be purged has versions for each unique key, then the last version for each key will never be deleted, regardless of the retain date.

**Returns:** This method returns OLF_RETURN_SUCCEED on success or throws an OException on a failure.

**Throws**
- OException - An OException on a failure.

**AvsFunction:** SCRIPT_PURGE_DatabaseData

**Example:** [import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }

### `isPurgeValid`

```java
public static int isPurgeValid( ARCHIVE_DATA_TYPES archive_data_type) throws OException
```

Given an archive data type, this function determines if it is possible to purge records in this table from the database. This function would be used by someone wishing to purge some records from the table with the given archive data type, to see if purging was even possible. This function does not manipulate its argument. This function is meant to be used before actually purging records from a database table, to see if indeed the purging can take place. It is meant to be called inside a function that is to do the actual purging. MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- archive_data_type - The type of data to archive.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and throws an OException on a failure

**Throws**
- OException - This method throws an OException on any failure

**AvsFunction:** SCRIPT_PURGE_IsPurgeValid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }

### `tranPurge`

```java
public static int tranPurge( ARCHIVE_DATA_TYPES archive_data_type, int tran_num) throws OException
```

Purges the deal/transaction given the deal_tracking_number/tran_num and the archive data type. This function uses either the deal number or the tranasction number to purge the deal/transaction depending on the archive data type defined in the first argument (i.e., ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL would use the deal number to purge the deal). Please refer to the argument section to see the various archive data types/ that are used. One of the following securities is required: 1650 Purge Amended Transaction 1651 Purge Authorization Transaction 1652 Purge Deleted Deal 1653 Purge Cancelled Deal 1654 Purge Matured Deal 1655 Purge Composer Deal the archive data type of the deal which is one of the following: ARCHIVE_DATA_TYPES.ADT_PURGE_AMENDED_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_AUTHORIZATION_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_DELETED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_MATURED_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_COMPOSER_DEAL (uses the Deal Num) ARCHIVE_DATA_TYPES.ADT_PURGE_MATURED_HOLDING_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_AMENDED_HOLDING_TRAN (uses the Tran Num) ARCHIVE_DATA_TYPES.ADT_PURGE_CLOSEOUT_DEAL (uses the Deal Num) MINIMUM_SYSTEM_VERSION: V15

**Parameters**
- archive_data_type - The type of data to archive. Only types related to deals will be processed.
- tran_num - The deal number of transaction number to purge, depending on the type.

**Returns:** This method returns OLF_RETURN_SUCCEED on success and throws an OException on a failure.

**Throws**
- OException - This method throws an OException on any error.

**AvsFunction:** SCRIPT_TRAN_Purge

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String msg; int retVal, dealNum = 12345; retVal = DataMaint.tranPurge(ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL, dealNum); if (retVal != 1){ msg = DBUserTable.dbretrieveErrorInfo(retVal, " Unable to purge deal " + dealNum); OConsole.oprint(msg); } else { msg = "Purged deal " + dealNum; OConsole.oprint(msg); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today(), 0); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt()); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE //DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), // ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. int adt_type = ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY.toInt(); // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(adt_type) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(adt_type, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String msg; int retVal, dealNum = 12345; retVal = DataMaint.tranPurge(ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL.toInt(), dealNum); if (retVal != 1){ msg = DBUserTable.dbretrieveErrorInfo(retVal, " Unable to purge deal " + dealNum); OConsole.oprint(msg); } else { msg = "Purged deal " + dealNum; OConsole.oprint(msg); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = DataMaint.purgeIdxClosingData(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; retVal = DataMaint.purgeDeletedIdxDef(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retVal; // First purge closing data retVal = DataMaint.purgeIdxClosingData(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform error checking } retVal = DataMaint.purgeAmendedIdxDef(1020004); if (retVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // Perform Error Processing } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG, ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE, OCalendar.today(), 0); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }
```

```java
[import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { //DO NOT RUN EXAMPLE, AFFECTS CURRENT DB int retval; //Check if archiving data from Production to Archives is valid operation retval = DataMaint.isOperationValid(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG,ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nArchive operation is valid"); //ARCHIVING CODE //DataMaint.archiveDB(ARCHIVE_DATA_TYPES.ADT_WORKFLOW_LOG.toInt(), // ARCHIVE_OP_TYPES.AOT_PROD_TO_ARCHIVE.toInt(), OCalendar.today()); } else { OConsole.oprint("\nArchive operation is not valid, Archive will not be processed!"); } } }
```

```java
[import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // This is a demonstration OpenJvs script which uses the function // DataMaint.databaseData() to purge a database table. In this example // we purge the database history table, tran_field_nfy_h. Because this table // contains version numbers, the latest version for each unique key is never // deleted regardless of the retain date. int julian_date = OCalendar.today(); // the number of days since Jan. 1, 1900 String str = OCalendar.formatJdForDbAccess(julian_date); // The following is the archive data type for the database history table, // tran_field_nfy_h. This table is updated by the Instrument Builder // application. // Display today's date. OConsole.oprint("\n Today: " + str + "\n"); // First we check that purging this table from production is supported. if (DataMaint.isPurgeValid(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY) != 0){ OConsole.oprint ("The database table can be purged.\n"); // Since purging is supported we now purge all records prior to today // from this table. However as mentioned above, the last version for // each individual tran field notification type will be retained. if (OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() != DataMaint.databaseData(ARCHIVE_DATA_TYPES.ADT_TRAN_FIELD_NFY_HISTORY, julian_date)){ OConsole.oprint ("The database table was not purged.\n"); } } else { OConsole.oprint ("The database table cannot be purged.\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { String msg; int retVal, dealNum = 12345; retVal = DataMaint.tranPurge(ARCHIVE_DATA_TYPES.ADT_PURGE_CANCELLED_DEAL, dealNum); if (retVal != 1){ msg = DBUserTable.dbretrieveErrorInfo(retVal, " Unable to purge deal " + dealNum); OConsole.oprint(msg); } else { msg = "Purged deal " + dealNum; OConsole.oprint(msg); } } }
```

## Provenance

Embedded pages: `DataMaint.html`, `DataMaint_1.html`
