# MTSLibrary

**Package:** `com.olf.openjvs.mts`  
**Kind:** class  
**Declaration:** `public class MTSLibrary extends java.lang.Object`

This class provides access to MTSLibrary functionality

## Constructors

### `MTSLibrary`

```java
public MTSLibrary()
```

No description documented.

## Methods

### `getMessageTypeByName`

```java
public static int getMessageTypeByName(java.lang.String MsgTypeName) throws com.olf.openjvs.OException
```

This function will retrieve the MTS message type ID. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgTypeName - String containing the Message Type i.e. Common Message, Cash Advice, Balance Statement, Transaction Statement

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid Parameter. Unknown or unsupported Message Type. Internal Error.

**AvsFunction:** MtsApiGetMsgTypeByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MessageTypeId = 0; OConsole.print("\n\n"); OConsole.print("Retrieve MTS Message Type ID\n"); try { MessageTypeId = MTSLibrary.getMessageTypeByName("Common Message"); } catch (OException oex) { OConsole.print("Lookup - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `setMatchStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchStatusByRecordId(int MsgType, AMR_MATCH_STATUS MatchStatusId, long RecordId) throws com.olf.openjvs.OException
```

This static method will allow us to update the Match Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH
- RecordId - Individual Record ID

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Match Status. Invalid Record ID Internal Update Error.

**AvsFunction:** MtsApiSetMatchStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setMatchStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchStatusByRecordId(int MsgType, AMR_MATCH_STATUS MatchStatusId, long RecordId, int SequenceNumber) throws com.olf.openjvs.OException
```

This static method will allow us to update the Match Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH
- RecordId - Individual Record ID (identifying a sequence of data)
- SequenceNumber - Sub Sequence Number

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Match Status. Invalid Record ID Invalid or missing Sequence Number Internal Update Error.

**AvsFunction:** MtsApiSetMatchStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setReconStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setReconStatusByRecordId(int MsgType, MTS_RECON_STATUS_ENUM ReconStatusId, long RecordId) throws com.olf.openjvs.OException
```

This static method will allow us to update the Recon Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- RecordId - Individual Record ID

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Recon Status. Invalid Record ID Internal Update Error.

**AvsFunction:** MtsApiSetReconStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setReconStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setReconStatusByRecordId(int MsgType, MTS_RECON_STATUS_ENUM ReconStatusId, long RecordId, int SequenceNumber) throws com.olf.openjvs.OException
```

This static method will allow us to update the Recon Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- RecordId - Individual Record ID (identifying a sequence of data)
- SequenceNumber - Sub Sequence Number

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Recon Status. Invalid Record ID Invalid or missing Sequence Number Internal Update Error.

**AvsFunction:** MtsApiSetReconStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setRecordStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setRecordStatusByRecordId(int MsgType, MTS_RECORD_STATUS_ENUM RecordStatusId, long RecordId) throws com.olf.openjvs.OException
```

This static method will allow us to update the Record Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordStatusId - Permissable Record Status values are: [1] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_LOADED [2] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED [3] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_DELETED [4] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_PURGED
- RecordId - Individual Record ID

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetRecordStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setRecordStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setRecordStatusByRecordId(int MsgType, MTS_RECORD_STATUS_ENUM RecordStatusId, long RecordId, int SequenceNumber) throws com.olf.openjvs.OException
```

This static method will allow us to update the Record Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordStatusId - Permissable Record Status values are: [1] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_LOADED [2] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED [3] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_DELETED [4] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_PURGED
- RecordId - Individual Record ID (identifying a sequence of data)
- SequenceNumber - Sub Sequence Number

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetRecordStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setMatchStatusByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchStatusByQueryResultId(int MsgType, AMR_MATCH_STATUS MatchStatusId, int QueryResultId) throws com.olf.openjvs.OException
```

Swift Storage Access MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH
- QueryResultId -

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetMatchStatusByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setReconStatusByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setReconStatusByQueryResultId(int MsgType, MTS_RECON_STATUS_ENUM ReconStatusId, int QueryResultId) throws com.olf.openjvs.OException
```

Swift Storage Access MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- QueryResultId -

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetReconStatusByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `setRecordStatusByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setRecordStatusByQueryResultId(int MsgType, MTS_RECORD_STATUS_ENUM RecordStatusId, int QueryResultId) throws com.olf.openjvs.OException
```

Swift Storage Access MINIMUM_SYSTEM_VERSION: V16 SECURITY: The update Security Settings are: 2001360 - Update any message type 2001351 - Update Common Message 2001353 - Update Cash Advice 2001355 - Update Balance Statement 2001357 - Update Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordStatusId - Permissable Record Status values are: [1] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_LOADED [2] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED [3] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_DELETED [4] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_PURGED
- QueryResultId -

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetRecordStatusByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `purgeByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByRecordId(int MsgType, long RecordId) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and supplied Record ID. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Yes - based on Message Type

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - Specify the Record ID used to identify the data to be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type, invalid Record ID or security access violation

**AvsFunction:** MtsApiPurgeByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove single Balance Statement record based on Record ID [10001]\n"); MTSLibrary.purgeByRecordId(MsgType, 10001); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRecordId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }

### `purgeByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByRecordId(int MsgType, long RecordId, int SequenceNumber) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and supplied Record ID and Sequence ID. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The purge Security Settings are: 2001361 - Purge any message type 2001352 - Purge Common Message 2001354 - Purge Cash Advice 2001356 - Purge Balance Statement 2001358 - Purge Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - Specify the Record ID used to identify the data to be removed
- SequenceNumber - Specify the Sequence ID used to identify the data to be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type, invalid Record ID or security access violation

**AvsFunction:** MtsApiPurgeByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove single Balance Statement record based on Record ID [12001] and Sequence ID [3]\n"); MTSLibrary.purgeByRecordIdSequenceId(MsgType, 12001, 3); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRecordIdSequenceId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }

### `purgeByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByQueryResultId(int MsgType, int QueryResultId) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and supplied Query Result ID. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The purge Security Settings are: 2001361 - Purge any message type 2001352 - Purge Common Message 2001354 - Purge Cash Advice 2001356 - Purge Balance Statement 2001358 - Purge Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - Specify the Query Result Id used to identify records that will be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type, invalid Query Result or security access violation

**AvsFunction:** MtsApiPurgeByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); Table DeleteData = Table.tableNew("DELETE DATA"); int QueryResultId = 0; // Create a Query Result based on records that you want to remove DeleteData.addNumRows(3); DeleteData.setInt64("record_id", 1, 10001); DeleteData.setInt64("record_id", 2, 10002); DeleteData.setInt64("record_id", 3, 10003); // Create / Load / Populate the Query Result ID QueryResultId = Query.tableQueryInsert(DeleteData, "record_id", "query_result64_mts"); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Multiple Balance Statement records based on a Query Result ID [" + QueryResultId + "]\n"); MTSLibrary.purgeByQueryResultId(MsgType, QueryResultId); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryResultId Failed:\n" + e.getMessage() + "\n"); } // Clean up the Query Result if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("-------------\n"); } }

### `purgeByQueryId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByQueryId(int MsgType, int QueryId) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and supplied Query ID. The Query will be run to identity the data to be removed. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The purge Security Settings are: 2001361 - Purge any message type 2001352 - Purge Common Message 2001354 - Purge Cash Advice 2001356 - Purge Balance Statement 2001358 - Purge Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryId - Specify the Query Id used to identify records that will be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type, invalid Query or security access violation

**AvsFunction:** MtsApiPurgeByQueryId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); // Get a valid Query ID based on an existing Query Name QueryId = QueryRequest.getSavedQidFromName("Purge - Balance Statements"); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records based on Query ID [" + QueryId + "]\n"); MTSLibrary.purgeByQueryId(MsgType, QueryId); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }

### `purgeByQueryName`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByQueryName(int MsgType, java.lang.String QueryName) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and supplied Query Name. The Query will be run to identity the data to be removed. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The purge Security Settings are: 2001361 - Purge any message type 2001352 - Purge Common Message 2001354 - Purge Cash Advice 2001356 - Purge Balance Statement 2001358 - Purge Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryName - Specify the Query Name used to identify records that will be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type, invalid Query or security access violation

**AvsFunction:** MtsApiPurgeByQueryName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records based on Query Name [Purge - Balance Statements]\n"); MTSLibrary.purgeByQueryName(MsgType, "Purge - Balance Statements"); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryName Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }

### `purgeByRetainDate`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE purgeByRetainDate(int MsgType, int RetainDate) throws com.olf.openjvs.OException
```

Provide the ability to purge Swift Storage data based on Message Type and Date. The RetainDate will be tested against the Business Date found in the header record. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The purge Security Settings are: 2001361 - Purge any message type 2001352 - Purge Common Message 2001354 - Purge Cash Advice 2001356 - Purge Balance Statement 2001358 - Purge Transaction Statement

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RetainDate - Specify the Julian Date before which records will be removed

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on unsupported Message Type or security access violation

**AvsFunction:** MtsApiPurgeByRetainDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int RetainDate = OCalendar.parseString("01-Jan-2015"); int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records with a Business Date earlier than 01-Jan-2015 [" + RetainDate + "]\n"); MTSLibrary.purgeByRetainDate(MsgType, RetainDate); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRetainDate Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }

### `updateExtensionIntegerFieldByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionIntegerFieldByRecordId(int MsgType, long RecordId, java.lang.String FieldName, int IntegerValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set an integer value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - The Record ID value as a long (64bit integer).
- FieldName - The name of the integer field in the Extension Record on which to set the value.
- IntegerValue - The integer value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Record ID Invalid / unknown Field name. Non-Integer data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateIntegerExtensionFieldByRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionIntegerFieldByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionIntegerFieldByQueryResultId(int MsgType, int QueryResultId, java.lang.String FieldName, int IntegerValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a number of integer value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - The Query Result ID for the records that need to be updated.
- FieldName - The name of the integer field in the Extension Record on which to set the value.
- IntegerValue - The integer value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Query Result ID Invalid / unknown Field name. Non-Integer data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateIntegerExtensionFieldByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionLongFieldByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionLongFieldByRecordId(int MsgType, long RecordId, java.lang.String FieldName, long LongValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a long value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - The Record ID value as a long (64bit integer).
- FieldName - The name of the long field in the Extension Record on which to set the value.
- LongValue - The long value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Record ID Invalid / unknown Field name. Non-Long data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateLongExtensionFieldByRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionLongFieldByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionLongFieldByQueryResultId(int MsgType, int QueryResultId, java.lang.String FieldName, long LongValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a number of long value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - The Query Result ID for the records that need to be updated.
- FieldName - The name of the long field in the Extension Record on which to set the value.
- LongValue - The long value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Query Result ID Invalid / unknown Field name. Non-Long data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateLongExtensionFieldByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionDoubleFieldByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionDoubleFieldByRecordId(int MsgType, long RecordId, java.lang.String FieldName, double DoubleValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a double value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - The Record ID value as a long (64bit integer).
- FieldName - The name of the double field in the Extension Record on which to set the value.
- DoubleValue - The double value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Record ID Invalid / unknown Field name. Non-Double data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateDoubleExtensionFieldByRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionDoubleFieldByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionDoubleFieldByQueryResultId(int MsgType, int QueryResultId, java.lang.String FieldName, double DoubleValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a number of double value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - The Query Result ID for the records that need to be updated.
- FieldName - The name of the double field in the Extension Record on which to set the value.
- DoubleValue - The double value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Query Result ID Invalid / unknown Field name. Non-Double data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateDoubleExtensionFieldByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionStringFieldByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionStringFieldByRecordId(int MsgType, long RecordId, java.lang.String FieldName, java.lang.String StringValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a string value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - The Record ID value as a long (64bit integer).
- FieldName - The name of the string field in the Extension Record on which to set the value.
- StringValue - The string value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Record ID Invalid / unknown Field name. Non-String data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateStringExtensionFieldByRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionStringFieldByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionStringFieldByQueryResultId(int MsgType, int QueryResultId, java.lang.String FieldName, java.lang.String StringValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a number of string value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - The Query Result ID for the records that need to be updated.
- FieldName - The name of the string field in the Extension Record on which to set the value.
- StringValue - The string value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Query Result ID Invalid / unknown Field name. Non-String data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateStringExtensionFieldByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionDateFieldByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionDateFieldByRecordId(int MsgType, long RecordId, java.lang.String FieldName, int DateValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a date value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data.

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- RecordId - The Record ID value as a long (64bit integer).
- FieldName - The name of the Date field in the Extension Record on which to set the value.
- DateValue - The date value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Record ID Invalid / unknown Field name. Non-Date data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateDateExtensionFieldByRecordId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `updateExtensionDateFieldByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExtensionDateFieldByQueryResultId(int MsgType, int QueryResultId, java.lang.String FieldName, int DateValue) throws com.olf.openjvs.OException
```

This static method will allow the user to set a number of date value on a saved Extension record for the specified Message Type. MINIMUM_SYSTEM_VERSION: V16 SECURITY: Requires security privilege [2001359] Update Extension record data

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- QueryResultId - The Query Result ID for the records that need to be updated.
- FieldName - The name of the Date field in the Extension Record on which to set the value.
- DateValue - The date value to set in the specified Field on the Extension table.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Message Type. Invalid Query Result ID Invalid / unknown Field name. Non-Date data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiUpdateDateExtensionFieldByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `lookupCurrencyCode`

```java
public static int lookupCurrencyCode(java.lang.String CurrencyCode) throws com.olf.openjvs.OException
```

This method will lookup the configured Currency Code and return the ID used by the application. The Currency Codes are based on ISO4217, however clients can add their own/additional codes if requred. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- CurrencyCode - A three character currency code e.g. USD, GBP, EUR, JPY, AUD, etc.

**Returns:** This function will return a supported Currency ID (0-N) on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid syntax for Currency Code (expecting a 3 character code). Internal Error.

**AvsFunction:** MtsApiLookupCurrencyIdByCurrencyCode

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String CurrencyCode; int CurrencyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Currency Lookup\n"); OConsole.oprint("----------------------\n"); CurrencyCode = "GBP"; try { CurrencyId = MTSLibrary.lookupCurrencyCode(CurrencyCode); OConsole.oprint("Reference Check [Pass] Currency Code=[" + CurrencyCode + "] ID=[" + CurrencyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Currency Code=[" + CurrencyCode + "] ID=[" + CurrencyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupPartyByShortName`

```java
public static int lookupPartyByShortName(java.lang.String PartyName) throws com.olf.openjvs.OException
```

This method will lookup the configured Business Unit Short Name and return the Party ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- PartyName - Specified Business Unit short name

**Returns:** This function will return an internal Party ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Party Short Name. Internal Error.

**AvsFunction:** MtsApiLookupPartyIdByShortName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ShortName; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Short Name Lookup\n"); OConsole.oprint("------------------------\n"); ShortName = "OPENLINK - BU"; try { PartyId = MTSLibrary.lookupPartyByShortName(ShortName); OConsole.oprint("Reference Check [Pass] Short Name=[" + ShortName + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Short Name=[" + ShortName + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupPartyByLongName`

```java
public static int lookupPartyByLongName(java.lang.String PartyName) throws com.olf.openjvs.OException
```

This method will lookup the configured Business Unit Long Name and return the Party ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- PartyName - Specified Business Unit long name

**Returns:** This function will return an internal Party ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Party Long Name. Internal Error.

**AvsFunction:** MtsApiLookupPartyIdByLongName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String LongName; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Short Name Lookup\n"); OConsole.oprint("------------------------\n"); LongName = "OPENLINK Corporate Office"; try { PartyId = MTSLibrary.lookupPartyByLongName(LongName); OConsole.oprint("Reference Check [Pass] Long Name=[" + LongName + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Long Name=[" + LongName + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupPartyByBIC`

```java
public static int lookupPartyByBIC(java.lang.String BicCode) throws com.olf.openjvs.OException
```

This method will lookup the configured BIC Code and return the Party ID used by the application. The BIC Codes are based on ISO9362. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- BicCode - An eight or eleven character BIC code.

**Returns:** This function will return an internal Party ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank BIC Code (expecting a 8 or 11 character code). Internal Error.

**AvsFunction:** MtsApiLookupPartyIdByBicCode

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String BICCode; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - BIC Code Lookup\n"); OConsole.oprint("----------------------\n"); BICCode = "xxxxyyzz"; try { PartyId = MTSLibrary.lookupPartyByBIC(BICCode); OConsole.oprint("Reference Check [Pass] BIC Code=[" + BICCode + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] BIC Code=[" + BICCode + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupAccountByAccountName`

```java
public static int lookupAccountByAccountName(java.lang.String AccountName) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Name and return the Account ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountName - The specified Account Name.

**Returns:** This function will return an internal Account ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Name. Internal Error.

**AvsFunction:** MtsApiLookupAccountIdByAccountName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Name Lookup\n"); OConsole.oprint("--------------------------\n"); AccountNumber = "MY ACCOUNT NAME"; try { AccountId = MTSLibrary.lookupAccountByAccountName(AccountName); OConsole.oprint("Reference Check [Pass] Account Name=[" + AccountName + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Name=[" + AccountName + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------\n"); } }

### `lookupAccountByAccountNumber`

```java
public static int lookupAccountByAccountNumber(java.lang.String AccountNumber) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Number and return the Account ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountNumber - The specified Account Number.

**Returns:** This function will return an internal Account ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Number. Internal Error.

**AvsFunction:** MtsApiLookupAccountIdByAccountNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Number Lookup\n"); OConsole.oprint("----------------------------\n"); AccountNumber = "123456789"; try { AccountId = MTSLibrary.lookupAccountByAccountNumber(AccountNumber); OConsole.oprint("Reference Check [Pass] Account Number=[" + AccountNumber + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Number=[" + AccountNumber + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupAccountByIBAN`

```java
public static int lookupAccountByIBAN(java.lang.String IbanNumber) throws com.olf.openjvs.OException
```

This method will lookup the configured IBAN Number and return the Account ID used by the application. The IBAN Numbers are based on ISO13616. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- IbanNumber - The specified IBAN Number.

**Returns:** This function will return an internal Account ID on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank IBAN Number. Internal Error.

**AvsFunction:** MtsApiLookupAccountIdByIban

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String IbanNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - IBAN Number Lookup\n"); OConsole.oprint("-------------------------\n"); IbanNumber = "GB29NWBK60161331926819"; try { AccountId = MTSLibrary.lookupAccountByIBAN(IbanNumber); OConsole.oprint("Reference Check [Pass] IBAN Number=[" + IbanNumber + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] IBAN Number=[" + IbanNumber + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupAccountByAccountIdentifier`

```java
public static int lookupAccountByAccountIdentifier(java.lang.String AccountIdentifier) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Identifier and return the Account ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier.

**Returns:** This function will return an internal Account ID on success on failure MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier. Internal Error.

**AvsFunction:** MtsApiLookupAccountIdByAccountIdentifier

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { AccountId = MTSLibrary.lookupAccountByAccountIdentifier(AccountIdentifier); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupAccountByAccountIdentifierAndCurrencyCode`

```java
public static int lookupAccountByAccountIdentifierAndCurrencyCode(java.lang.String AccountIdentifier, java.lang.String CurrencyCode) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Identifier and Currency Code and return the Account ID used by the application. MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- AccountIdentifier - The specified Account Identifier.
- CurrencyCode - The specified Currency Code.

**Returns:** This function will return an internal Account ID on success on failure MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier. Internal Error.

**AvsFunction:** MtsApiLookupAccountIdByAccountIdentifierAndCurrencyCode

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier And Currency Code Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; Currency = "USD"; try { AccountId = MTSLibrary.lookupAccountByAccountIdentifierAndCurrencyCode(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency Code =[" + Currency + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency Code =[" + Currency + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupHoldingBankByAccountIdentifier`

```java
public static int lookupHoldingBankByAccountIdentifier(java.lang.String AccountIdentifier) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Identifier and return the Holding Bank ID set on the associated Account used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier.

**Returns:** This function will return an internal Holding Bank ID or zero on success on failure MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier. Internal Error.

**AvsFunction:** MtsApiLookupHoldingBankIdByAccountIdentifier

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int HoldingBankId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { HoldingBankId = MTSLibrary.lookupHoldingBankByAccountIdentifier(AccountIdentifier); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------------\n"); } }

### `lookupHoldingBankByAccountIdentifierAndCurrencyCode`

```java
public static int lookupHoldingBankByAccountIdentifierAndCurrencyCode(java.lang.String AccountIdentifier, java.lang.String CurrencyCode) throws com.olf.openjvs.OException
```

This method will lookup the configured Account Identifier and Currency and return the Holding Bank ID set on the associated Account used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier.
- CurrencyCode - The specified Currency Code.

**Returns:** This function will return an internal Holding Bank ID or zero on success on failure MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier. Internal Error.

**AvsFunction:** MtsApiLookupHoldingBankIdByAccountIdentifierAndCurrencyCode

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int HoldingBankId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { HoldingBankId = MTSLibrary.lookupHoldingBankByAccountIdentifierAndCurrencyCode(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------------\n"); } }

### `getInputFileTypeByText`

```java
public static int getInputFileTypeByText(java.lang.String InputFileTypeText) throws com.olf.openjvs.OException
```

This method will lookup the configured Input File Type Text and return the Input File Type ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- InputFileTypeText - The specified Input File Type.

**Returns:** This function will return an internal Input File Type ID on success on failure MTS_CONSTANTS.MTS_MSG_TYPE_UNKNOWN [0]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Message Type Text. Internal Error.

**AvsFunction:** MtsApiGetInputFileTypeIdByText

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String InputFileTypeText; int InputFileTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Input File Type Lookup\n"); OConsole.oprint("--------------------------\n"); MessageTypeText = "900"; try { InputFileTypeId = MTSLibrary.getInputFileTypeByText(InputFileTypeText); OConsole.oprint("Reference Check [Pass] Input File Type Text =[" + InputFileTypeText + "] Input File Type ID =[" + InputFileTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Pass] Input File Type Text =[" + InputFileTypeText + "] Input File Type ID =[" + InputFileTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); sso.dispose(); } }

### `getInputFileTypeName`

```java
public static java.lang.String getInputFileTypeName( MTS_FILE_STORE_TYPE_ENUM mtsInputFileType) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getMessageTypeFromInputFileType`

```java
public static int getMessageTypeFromInputFileType( MTS_FILE_STORE_TYPE_ENUM mtsInputFileType) throws com.olf.openjvs.OException
```

This method will lookup the configured Message Type mapped to the Input File Type ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- mtsInputFileType - The specified Input File Type.

**Returns:** This function will return an internal Message Type ID mapped to correponding Input file type id on success. on failure MTS_CONSTANTS.MTS_MSG_TYPE_UNKNOWN [0]

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Internal Error.

**AvsFunction:** MtsApiGetMsgTypeForInputFileType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MessageTypeId; int InputFileTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Input Message Type File Type Lookup\n"); OConsole.oprint("--------------------------\n"); InputFileTypeId = 43; try { MessageTypeId = MTSLibrary.getMessageTypeFromInputFileType(InputFileTypeId); OConsole.oprint("Reference Check [Pass] Input File Type Id =[" + InputFileTypeId + "] Message Type ID =[" + MessageTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Pass] Input File Type Id =[" + InputFileTypeId + "] Message Type ID =[" + MessageTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); sso.dispose(); } }

### `validateAccountIdentifierCurrency`

```java
public static int validateAccountIdentifierCurrency(java.lang.String AccountIdentifier, java.lang.String Currency) throws com.olf.openjvs.OException
```

This method will validate the configured Account Identifier based on the base currency MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier. Currency The specified Account Base Currency.
- Currency -

**Returns:** This function will return OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier Blank Currency Account Identifier cannot be found Currency does not match the base currency associated with the account Internal Error.

**AvsFunction:** MtsApiValidateAccountIdentifierCurrency

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Currency\n"); OConsole.oprint("-------------------------------------------\n"); AccountIdentifier="ABCD1234"; try { AccountId = MTSLibrary.validateAccountIdentifierCurrency(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Account ID =[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Account ID =[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `validateAccountIdentifierActiveFlag`

```java
public static int validateAccountIdentifierActiveFlag(java.lang.String AccountIdentifier) throws com.olf.openjvs.OException
```

This method will validate the configured Account is Active MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier.

**Returns:** This function will return OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier Account Identifier cannot be found Account Identifier is not Active Duplicate rows found Internal Error.

**AvsFunction:** MtsApiValidateAccountIdentifierActiveFlag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; int ReturnCode = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Active Flag\n"); OConsole.oprint("----------------------------------------------\n"); AccountIdentifier="ABCD1234"; try { ReturnCode = MTSLibrary.validateAccountIdentifierActiveFlag(AccountIdentifier ); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Return Code =[" + ReturnCode + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Return Code =[" + ReturnCode + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("----------------------------------------------\n"); } }

### `validateAccountIdentifierActiveFlag`

```java
public static int validateAccountIdentifierActiveFlag(java.lang.String AccountIdentifier, java.lang.String Currency) throws com.olf.openjvs.OException
```

This method will validate the configured Account is Active MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountIdentifier - The specified Account Identifier.
- Currency - The specified Currency Code.

**Returns:** This function will return OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Blank Account Identifier Account Identifier cannot be found Currency cannot be found Account Identifier is not Active Duplicate rows found Internal Error.

**AvsFunction:** MtsApiValidateAccountIdentifierActiveFlag

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; int ReturnCode = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Active Flag\n"); OConsole.oprint("----------------------------------------------\n"); AccountIdentifier="ABCD1234"; Currency="USD"; try { ReturnCode = MTSLibrary.validateAccountIdentifierActiveFlag(AccountIdentifier, Currency ); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Return Code =[" + ReturnCode + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Return Code =[" + ReturnCode + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("----------------------------------------------\n"); } }

### `validateBankStatementIsNotDuplicate`

```java
public static int validateBankStatementIsNotDuplicate(int AccountId, int StatementNumber, int SequenceNumber, int BalanceDate) throws com.olf.openjvs.OException
```

This method will check if a bank statment is a duplicate. It will check based in account id, statement number, sequence number and balance date. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- AccountId - The Account ID
- StatementNumber - The Statement Number
- SequenceNumber - The Sequence Number
- BalanceDate - The Balance Date

**Returns:** 0 of 1 if the statement is duplicate

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiIsDuplicateBankStatement

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class bankStatementduplicate implements IScript { public void execute(IContainerContext context) throws OException { int AccountId = 20001; int StatementNumber = 1; int SequenceNumber = 1; int BalanceDate = 42062; int isDuplicate = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Bank Statement Is Duplicate\n"); OConsole.oprint("----------------------------------\n"); try { isDuplicate = MTSLibrary.validateBankStatementIsNotDuplicate(AccountId, StatementNumber, SequenceNumber, BalanceDate); if (isDuplicate == 0) { OConsole.oprint("validateBankStatementIsNotDuplicate [Pass] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate=[" + BalanceDate + "]\n"); } else { OConsole.oprint("validateBankStatementIsNotDuplicate [FAIL] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate={" + BalanceDate + "]\n"); } } catch (OException e) { OConsole.oprint("Bank Statement is Duplicate [FAIL] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate[=" + BalanceDate + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `checkLicenseKeyCustomService`

```java
public static int checkLicenseKeyCustomService() throws com.olf.openjvs.OException
```

This function will check the CustomService License MINIMUM_SYSTEM_VERSION: V16

**Returns:** 1 on / 0 off

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiCheckLicenseKeyCustomService

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class CheckCustomService implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeyCustomService() != 1) { // Fail CustomService Check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (Custom) Message Transform Service"); } } }

### `checkLicenseKeySwiftPremium`

```java
public static int checkLicenseKeySwiftPremium() throws com.olf.openjvs.OException
```

This function will check the SwiftPremium License MINIMUM_SYSTEM_VERSION: V16

**Returns:** 1 on / 0 off

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiCheckLicenseKeySwiftPremium

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeySwiftPremium() != 1) { // Fail Premium Check so check for a Treasury License isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (SWIFT Premium) Message Transform Service"); } } }

### `checkLicenseKeySwiftTreasury`

```java
public static int checkLicenseKeySwiftTreasury() throws com.olf.openjvs.OException
```

This function will check the SwiftTeasuery License MINIMUM_SYSTEM_VERSION: V16

**Returns:** 1 on / 0 off

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiCheckLicenseKeySwiftTreasury

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeySwiftPremium() != 1) { // Fail Premium Check so check for a Treasury License if(MTSLibrary.checkLicenseKeySwiftTreasury() != 1) { // Fail SWIFT Treasury Check isLicensed = false; } } if(!isLicensed) { throw new OException("Not licensed for (SWIFT Treasury) Message Transform Service"); } } }

### `isTrollKeyLicensed`

```java
public static boolean isTrollKeyLicensed(java.lang.String featureKey, int magicNumber)
```

This method will check the if we have a valid license for the given feature key and magic number. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- featureKey - the license feature key
- magicNumber - the license key magic number

**Returns:** 1 on / 0 off

**AvsFunction:** MtsIsTrollKeyLicensed

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; String featureKey = "TEST_TROLL_KEY"; int magicNum = 123245234; if(MTSLibrary.isTrollKeyLicensed(featureKey, magicNum) != 1) { // Fail feature key Check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for feature key [" + featureKey + "]."); } } }

### `isTrollFeatureLicensed`

```java
public static boolean isTrollFeatureLicensed(java.lang.String featureKey, int magicNumber, java.lang.String featureName)
```

This method will check the if we have a valid license feature for the specified key, magic number and feature name. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- featureKey - the license feature key
- magicNumber - the license key magic number
- featureName - the license feature name

**Returns:** 1 on / 0 off

**AvsFunction:** MtsIsTrollFeatureLicensed

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; String featureKey = "TEST_TROLL_KEY"; int magicNum = 123245234; String featureName = "202"; if(MTSLibrary.isTrollFeatureLicensed(featurekey, magicNum, featureName) != 1) { // Fail license feature name check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for feature key [" + featureKey + "], feature [" + feature + "]."); } } }

### `isMtsIsoTrollFeatureLicensed`

```java
public static boolean isMtsIsoTrollFeatureLicensed(java.lang.String featureKey, int magicNumber, java.lang.String messageName, java.lang.String messageStandard, java.lang.String targetSystem)
```

No description documented.

### `checkSecuritySettings`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE checkSecuritySettings() throws com.olf.openjvs.OException
```

This function will check that all of the appropriate Security Settings are available for the interface: 1000236 - FileStore Load 1000239 - FileStore Update 1000242 - FileStore Warnings 1000360 - Update Any Message Type MINIMUM_SYSTEM_VERSION: V16

**Returns:** 1 on / 0 off

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiCheckSecuritySettings

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Security Check\n"); try { MTSLibrary.checkSecuritySettings(); OConsole.print("Security Check - Ok\n"); } catch (OException oex) { OConsole.print("Security Check - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `appendWarning`

```java
public static int appendWarning(long FileRefId, MTS_DATA_WARN_ENUM FileWarnId, MTS_DATA_WARN_LEVEL_ENUM FileWarnLevelId, java.lang.String WarningText) throws com.olf.openjvs.OException
```

This method will save a single warning message for an associated file_ref_id without overwriting any existing warnings MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FileRefId - Unique ID for warning record
- FileWarnId - Warning code enumeration MTS_DATA_WARN_ENUM
- FileWarnLevelId - Warning level enumeration MTS_DATA_WARN_LEVEL_ENUM
- WarningText - Text for the warning message to be stored

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid or unsupported Warning Code. Invalid or unsupported Warning Level. Internal Error.

**AvsFunction:** MtsApiAppendInputFileWarning

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class TestInputFile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table importFileRef = MTSLibrary.importFile("c:\\swift\\file.sql", 1, // file type 1, // file priority true); // import file into db OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); long file_ref_id = importFileRef.getInt64(1, 1); // save example Information Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_UNKNOWN_FILE_IMPORT_STATUS, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_INFORMATION, "Info Msg - Unknown File Import Status"); // save example Warning Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_TECHNICAL_ISSUES, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_WARNING, "Warning Msg - Technical Issue"); OConsole.oprint("Created two (example) warning messages associated with the file import.\n"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `importBuffer`

```java
public static com.olf.openjvs.Table importBuffer(java.lang.String dataBuffer, int dataBufferLength, MTS_FILE_STORE_TYPE_ENUM file_type, MTS_FILE_STORE_PRIORITY_ENUM file_priority_id) throws com.olf.openjvs.OException
```

This method will save the data buffer inside the File Store DB and returns the file store table MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- dataBuffer - Data Buffer to be inserted inside the file store
- dataBufferLength - Length of the data buffer
- file_type - Value from enumeration MTS_INPUT_FILE_TYPE_ENUM
- file_priority_id - Value from enumeration MTS_INPUT_FILE_PRIORITY_ENUM

**Returns:** This function will return file store table with new FileRefId

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid or unsupported File Type. Invalid or unsupported File Priority Level. Invalid import buffer Internal Error.

**AvsFunction:** MtsApiImportInputBuffer

**Example:** a

### `updateRefTable`

```java
public static int updateRefTable(com.olf.openjvs.Table inputFileRec) throws com.olf.openjvs.OException
```

This method will update the File Store record inside the DB MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- inputFileRec - Table containing input file store record

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting. Invalid Table is passed. Internal Error.

**AvsFunction:** MtsApiUpdateInputFileRefTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class TestInputFile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table importFileRef = MTSLibrary.importFile("c:\\swift\\file.sql", 1, // file type 1, // file priority true); // import file into db OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); long file_ref_id = importFileRef.getInt64(1, 1); // save example Information Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_UNKNOWN_FILE_IMPORT_STATUS, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_INFORMATION, "Info Msg - Unknown File Import Status"); // save example Warning Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_TECHNICAL_ISSUES, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_WARNING, "Warning Msg - Technical Issue"); OConsole.oprint("Created two (example) warning messages associated with the file import.\n"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `updateExpectedAccountNumber`

```java
@Deprecated public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExpectedAccountNumber(java.lang.String ExpectedAccountNumber, int AccountId, int ActiveFlag) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- ExpectedAccountNumber - String containing the Expected / External Account Number to be added or updated
- AccountId - Integer value holding the underlying Findur Account ID
- ActiveFlag - Integer value to indicate active [1] or inactive [0] account mappings

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid security setting. Invalid parameters. Internal Error.

**AvsFunction:** MtsApiUpdateSwiftExpectedAccountNumberDeprecated

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.updateExpectedAccountNumber("TEST-ACCOUNT-NUMBER", 20001, 1); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `updateExpectedAccountNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateExpectedAccountNumber(java.lang.String ExpectedAccountNumber, java.lang.String Currency, int AccountId, int ActiveFlag) throws com.olf.openjvs.OException
```

This function will allow the user to update the Expected Account mappings. Both the Account Number and Currency must be provided. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The Security Settings are: 2001362 - Allow Edit of Expected Accounts

**Parameters**
- ExpectedAccountNumber - String containing the Expected / External Account Number to be added or updated
- Currency - String containing the specified Currency Code to be added or updated
- AccountId - Integer value holding the underlying Findur Account ID
- ActiveFlag - Integer value to indicate active [1] or inactive [0] account mappings

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid security setting. Invalid parameters. Internal Error.

**AvsFunction:** MtsApiUpdateSwiftExpectedAccountNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.updateExpectedAccountNumber("TEST-ACCOUNT-NUMBER", "USD", 20001, 1); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `deleteExpectedAccountNumber`

```java
@Deprecated public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteExpectedAccountNumber(java.lang.String ExpectedAccountNumber) throws com.olf.openjvs.OException
```

Deprecated.

**Parameters**
- ExpectedAccountNumber - String containing the Expected / External Account Number to be deleted

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid security setting. Invalid parameter. Internal Error.

**AvsFunction:** MtsApiDeleteSwiftExpectedAccountNumberDeprecated

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Delete the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.deleteExpectedAccountNumber("TEST-ACCOUNT-NUMBER"); } catch (OException oex) { OConsole.print("Delete - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `deleteExpectedAccountNumber`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteExpectedAccountNumber(java.lang.String ExpectedAccountNumber, java.lang.String Currency) throws com.olf.openjvs.OException
```

This function will allow the user to deleted an Expected Account mapping. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The Security Settings are: 2001363 - Allow Delete of Expected Accounts

**Parameters**
- ExpectedAccountNumber - String containing the Expected / External Account Number to be deleted
- Currency - String containing the specified Currency Code to be deleted

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid security setting. Invalid parameter. Internal Error.

**AvsFunction:** MtsApiDeleteSwiftExpectedAccountNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Delete the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.deleteExpectedAccountNumber("TEST-ACCOUNT-NUMBER", "USD"); } catch (OException oex) { OConsole.print("Delete - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `lookupBalanceType`

```java
public static int lookupBalanceType(java.lang.String BalanceType) throws com.olf.openjvs.OException
```

This method will lookup the configured Balance Type Code and return the ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- BalanceType - A string containing the balance type.

**Returns:** This function will return a balance type ID (0-N) on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid Balance Type string. Internal Error.

**AvsFunction:** MtsApiLookupBalanceType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String BalanceType; int BalanceTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Balance Type Lookup\n"); OConsole.oprint("--------------------------\n"); BalanceType = "Initial Balance"; try { BalanceTypeId = MTSLibrary.lookupBalanceType(BalanceType); OConsole.oprint("Reference Check [Pass] Balance Type =[" + BalanceType + "] ID=[" + BalanceTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Balance Type=[" + BalanceType + "] ID=[" + BalanceTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `lookupTranTypeId`

```java
public static int lookupTranTypeId(java.lang.String TranType) throws com.olf.openjvs.OException
```

This method will lookup the configured Tran Type and return the ID used by the application. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- TranType - A string containing the tran type.

**Returns:** This function will return a supported Tran Type ID (0-N) on success MTS_CONSTANTS.MTS_LOOKUP_NOT_FOUND [-100] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid Tran Type string. Internal Error.

**AvsFunction:** MtsApiLookupTranTypeId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String TranType; int TranTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Currency Lookup\n"); OConsole.oprint("----------------------\n"); TranType = "F - Advice Originated by Bank"; try { TranTypeId = MTSLibrary.lookupTranTypeId(TranType); OConsole.oprint("Reference Check [Pass] Tran Type=[" + TranType + "] ID=[" + TranTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Tran Type=[" + TranType + "] ID=[" + TranTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }

### `addCustomTransform`

```java
public static int addCustomTransform(java.lang.String TformName, java.lang.String TformClass, java.lang.String TformDesc, int TformDataTypeId, int NumOfArgs, java.lang.String TformLabel1, java.lang.String TformLabel2, java.lang.String TformLabel3, java.lang.String TformLabel4, java.lang.String TformLabel5) throws com.olf.openjvs.OException
```

This method will attempt to add the appropriate configuration for a new Custom Transform Method. MINIMUM_SYSTEM_VERSION: V16 SECURITY: 2001366 - Add / Delete Custom Transform Method.

**Parameters**
- TformName - A string containing the name of the Custom Transform to be added (maximum length 32 characters).
- TformClass - A string containing the Class name of the Custom Transform.
- TformDesc - A string containing a brief description of the Custom Transform.
- TformDataTypeId - An integer containing the data type of the returned value from the Custom Transform. Permissable Data Type (integer) values are: [ 0] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_INTEGER [ 1] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_DOUBLE [ 2] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_STRING [11] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_DATE_TIME [19] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_DATE [24] MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_LONG
- NumOfArgs - An integer containing the number of arguments required by the Custom Transform (0 - 5).
- TformLabel1 - A string containing on-screen label for this field (1).
- TformLabel2 - A string containing on-screen label for this field (2).
- TformLabel3 - A string containing on-screen label for this field (3).
- TformLabel4 - A string containing on-screen label for this field (4).
- TformLabel5 - A string containing on-screen label for this field (5).

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on Invalid Custom Transform Name Custom Transform already in use Blank Class Name Invalid Return Data Type Invalid Number of Arguments Internal Error

**AvsFunction:** MtsApiAddCustomTransform

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n"); OConsole.oprint("TEST - Add Custom Transformation Method\n"); OConsole.oprint("---------------------------------------\n"); try { MTSLibrary.addCustomTransform("SetMyStuff", "com.local.MyTransforms.SetMyStuff", "Method/Class can be used to set my stuff", MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_STRING.toInt(), 1, "My Stuff", "", "", "", ""); } catch (OException e) { OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("---------------------------------------\n"); } }

### `deleteCustomTransform`

```java
public static int deleteCustomTransform(java.lang.String TformName) throws com.olf.openjvs.OException
```

This method will attempt to delete the configuration for a Custom Transform Method. MINIMUM_SYSTEM_VERSION: V16 SECURITY: 2001366 - Add / Delete Custom Transform Method.

**Parameters**
- TformName - A string containing the name of the Custom Transform to be deleted.

**Returns:** OLF_RETURN_SUCCEED on success. negative error code on failure.

**Throws**
- com.olf.openjvs.OException - OException, thrown on Invalid Custom Transform Name Custom Transform does not exist Custom Transform being used in a mapping Internal Error

**AvsFunction:** MtsApiDeleteCustomTransform

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n"); OConsole.oprint("TEST - Delete Custom Transformation Method\n"); OConsole.oprint("------------------------------------------\n"); try { MTSLibrary.deleteCustomTransform("SetMyStuff"); } catch (OException e) { OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("------------------------------------------\n"); } }

### `checkUpgradeRecord`

```java
public static int checkUpgradeRecord() throws com.olf.openjvs.OException
```

This function will check if the application is using the MTS system. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return [1] on success and [0] on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiCheckUpgradeRecord

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); if(MTSLibrary.checkUpgradeRecord() == 1) { OConsole.print("Checking MTS Status - [Active]"); } else { OConsole.print("Checking MTS Status - [InActive]"); } OConsole.print("Done...\n"); } }

### `upgradeLegacyMessages`

```java
public static int upgradeLegacyMessages() throws com.olf.openjvs.OException
```

This function will allow the user to convert and upgrade the messages stored in the TCM tables into the MTS tables. MINIMUM_SYSTEM_VERSION: V16 SECURITY: The Security Settings are: 2001369 - Allow user to upgrade legacy (TCM) messages

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid License. Invalid security setting. Internal Error.

**AvsFunction:** MtsApiUpgradeLegacyMessages

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("MTS - Update Legacy Messages (TCM)\n"); try { MTSLibrary.upgradeLegacyMessages(); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `setMatchAndReconStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchAndReconStatusByRecordId(int MsgType, AMR_MATCH_STATUS MatchStatusId, MTS_RECON_STATUS_ENUM ReconStatusId, long RecordId) throws com.olf.openjvs.OException
```

This static method will allow us to update the Match Status and Recon Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- RecordId - Individual Record ID (identifying a sequence of data)

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetMatchAndReconStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.mts.*; public class SetStatus implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [20001] \n"); MTSLibrary.setMatchAndReconStatusByRecordId(MsgType, AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, 20001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 20002); UpdateData.setInt64("record_id", 2, 20003); UpdateData.setInt64("record_id", 3, 20004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); OConsole.oprint ("\n" + QueryResultId + "\n"); // UPDATE BY QUERY RESULT ID OConsole.oprint("02 - Update Common Messages for Record IDs [20002 - 20004] \n"); MTSLibrary.setMatchAndReconStatusByQueryResultId(MsgType,AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } } }

### `setMatchAndReconStatusByRecordId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchAndReconStatusByRecordId(int MsgType, AMR_MATCH_STATUS MatchStatusId, MTS_RECON_STATUS_ENUM ReconStatusId, long RecordId, int SequenceNumber) throws com.olf.openjvs.OException
```

This static method will allow us to update the Match Status and Recon Status on a stored Header record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- RecordId - Individual Record ID (identifying a sequence of data)
- SequenceNumber - Sub Sequence Number

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetMatchAndReconStatusByRecordIdSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.mts.*; public class SetStatus implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [20001] \n"); MTSLibrary.setMatchAndReconStatusByRecordId(MsgType, AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, 20001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 20002); UpdateData.setInt64("record_id", 2, 20003); UpdateData.setInt64("record_id", 3, 20004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); OConsole.oprint ("\n" + QueryResultId + "\n"); // UPDATE BY QUERY RESULT ID OConsole.oprint("02 - Update Common Messages for Record IDs [20002 - 20004] \n"); MTSLibrary.setMatchAndReconStatusByQueryResultId(MsgType,AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } } }

### `setMatchAndReconStatusByQueryResultId`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE setMatchAndReconStatusByQueryResultId(int MsgType, AMR_MATCH_STATUS MatchStatusId, MTS_RECON_STATUS_ENUM ReconStatusId, int QueryResultId) throws com.olf.openjvs.OException
```

This static method will allow us to update the Match Status and Recon Status on stored Header records. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT
- MatchStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- ReconStatusId - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID
- QueryResultId - Query Result Id for records to be updated

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiSetMatchAndReconStatusByQueryResultId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.mts.*; public class SetStatus implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [20001] \n"); MTSLibrary.setMatchAndReconStatusByRecordId(MsgType, AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, 20001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 20002); UpdateData.setInt64("record_id", 2, 20003); UpdateData.setInt64("record_id", 3, 20004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); OConsole.oprint ("\n" + QueryResultId + "\n"); // UPDATE BY QUERY RESULT ID OConsole.oprint("02 - Update Common Messages for Record IDs [20002 - 20004] \n"); MTSLibrary.setMatchAndReconStatusByQueryResultId(MsgType,AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }

### `importBankBalancesTable`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE importBankBalancesTable(com.olf.openjvs.Table pTable) throws com.olf.openjvs.OException
```

This function will load a Trade Cash Management (TCM) Bank Balance structure into the MTS SWIFT Balance tables: The list of fields that will be retrieved from the table, missing fields will be ignored however the mandatory fields that MUST contain information are identified. balance_date (mandatory) balance_type account_id (mandatory) currency_id (mandatory) balance_amount statement_ref additional_ref delivery_sys delivery_ref record_type holding_bank_id xref_id MINIMUM_SYSTEM_VERSION: V16 SECURITY: The Security Settings are: 1000215 - Allow Import of Bank Balance (TCM)

**Parameters**
- pTable -

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Missing license key. Invalid security setting. Missing or empty mandatory fields. Internal Error.

**AvsFunction:** MtsApiImportTcmBankBalancesTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Provide data table as an Argument Table BankBalancesDataTable = context.getArgumentsTable(); OConsole.print("\n\n"); OConsole.print("Load (TCM) Bank Balances Data as MTS SWIFT Balance Records\n"); try { MTSLibrary.importBankBalancesTable(BankBalancesDataTable); } catch (OException oex) { OConsole.print("Import - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `importBankTransactionsTable`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE importBankTransactionsTable(com.olf.openjvs.Table pTable) throws com.olf.openjvs.OException
```

This function will load a Trade Cash Management (TCM) Bank Transaction structure into the MTS SWIFT Transaction tables. The list of fields that will be retrieved from the table, missing fields will be ignored however the mandatory fields that MUST contain information are identified. transaction_date (mandatory) account_id (mandatory) currency_id (mandatory) transaction_amount transaction_ref statement_ref bank_ref additional_ref transaction_text delivery_sys delivery_ref holding_bank_id tran_type_id tran_type_code xref_id MINIMUM_SYSTEM_VERSION: V16 SECURITY: The Security Settings are: 1000218 - Allow Import of Bank Transaction (TCM)

**Parameters**
- pTable -

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Missing license key. Invalid security setting. Missing or empty mandatory fields. Internal Error.

**AvsFunction:** MtsApiImportTcmBankTransactionsTable

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Provide data table as an Argument Table BankTranasctionsDataTable = context.getArgumentsTable(); OConsole.print("\n\n"); OConsole.print("Load (TCM) Bank Transaction Data as MTS SWIFT Transaction records\n"); try { MTSLibrary.importBankTransactionsTable(BankTransactionsDataTable); } catch (OException oex) { OConsole.print("Import - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `getBAIStdTypeCodes`

```java
public static com.olf.openjvs.Table getBAIStdTypeCodes() throws com.olf.openjvs.OException
```

This function will return all the BAI Standard Type codes table data from the Cache engine MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return a table of all the BAI Standard Type codes information

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Internal Error.

**AvsFunction:** MtsApiGetBAIStdTypeCodes

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load BAI Standard Type codes data\n"); try { Table pTblBaiStdTypeCodes = MTSLibrary.getBAIStdTypeCodes(); } catch (OException oex) { OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }

### `jsonToTable`

```java
public static com.olf.openjvs.Table jsonToTable(java.lang.String json) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getParserMethod`

```java
public static java.lang.String getParserMethod(java.lang.String className, int methodNum) throws com.olf.openjvs.OException
```

This static method will return the nth method from an MTS message parser class. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- className - Permissble method name, a string, the full list of valid names is for developer use only and not made public.
- methodNum - A method number indicating one of up to four methods to be retrieved from an MTS message parser class.

**Returns:** This function return a string with the name of the nth method of an MTS parser class by retrieving it from the cached MTS parser methods map. There are up to four methods numbered starting at one without skipping an ordinal value. The caller can retrieve methods from one to four or until an empty string is returned indicating there are fewer than four methods.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: The class named in the first argument is not a parser class. The method number is greater than four or less than one. Internal Error.

**AvsFunction:** MtsApiGetParserMethod

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nMethod 1 of MTS parser class SwiftACKNAKDetail is:"); OConsole.oprint(MTSLibrary.getParserMethod("SwiftACKNAKDetail", 1)); } }

### `getParserClass`

```java
public static java.lang.String getParserClass(java.lang.String className) throws com.olf.openjvs.OException
```

This static method will return the package name for an MTS message parser class. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- className - Permissble method name, a string, the full list of valid names is for developer use only and not made public.

**Returns:** This function return a string with the package name of an MTS parser class by retrieving it from the cached MTS parser methods map.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: The class named in the first argument is not a parser class. Internal Error.

**AvsFunction:** MtsApiGetParserClass

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nPackage name of MTS parser class SwiftACKNAKDetail is:"); OConsole.oprint(MTSLibrary.getParserClass("SwiftACKNAKDetail")); } }

### `insertCashForecastFile`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE insertCashForecastFile(int CashForecastDefinitionId, long InputFileRef, INPUT_FILE_STATUS_ENUM FileStatusId) throws com.olf.openjvs.OException
```

This method will call a stored procedure to create a cash_forecast_files table record from the input argument values. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- CashForecastDefinitionId - The id value from a Cash Forecast definition.
- InputFileRef - The file reference for a file stored in the file store.
- FileStatusId -

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument CashForecastDefinitionId is less than or equal to 0. Argument InputFileRef is less than or equal to 0. Internal stored procedure error.

**AvsFunction:** MtsApiInsertCashForecastFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class Sample1 implements IScript { public void execute(IContainerContext context) throws OException { int iRetVal; String sFilePath = "C:\\Sample.txt"; long lFileRefId; int iDefinitionId = 15; // Put the file into the file store Table tImportFileRef = FileStore.importFile( sFilePath,INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_TXT.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); lFileRefId = tImportFileRef.getInt64(1, 1); // Put the lFileRefId and iDefinitionId in cash_forecast_files MTSLibrary.insertCashForecastFile(iDefinitionId, lFileRefId); } }

### `insertCashForecastFile`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE insertCashForecastFile(int CashForecastDefinitionId, long InputFileRef, int FileStatusId) throws com.olf.openjvs.OException
```

This method will call a stored procedure to create a cash_forecast_files table record from the input argument values. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- CashForecastDefinitionId - The id value from a Cash Forecast definition.
- InputFileRef - The file reference for a file stored in the file store.
- FileStatusId -

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument CashForecastDefinitionId is less than or equal to 0. Argument InputFileRef is less than or equal to 0. Internal stored procedure error.

**AvsFunction:** MtsApiInsertCashForecastFile

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class Sample1 implements IScript { public void execute(IContainerContext context) throws OException { int iRetVal; String sFilePath = "C:\\Sample.txt"; long lFileRefId; int iDefinitionId = 15; // Put the file into the file store Table tImportFileRef = FileStore.importFile( sFilePath,INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_TXT.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); lFileRefId = tImportFileRef.getInt64(1, 1); // Put the lFileRefId and iDefinitionId in cash_forecast_files MTSLibrary.insertCashForecastFile(iDefinitionId, lFileRefId); } }

### `getForecastDefinitionSchedule`

```java
public static com.olf.openjvs.Table getForecastDefinitionSchedule(java.lang.String Definition) throws com.olf.openjvs.OException
```

This function will return a table of schedule information for a forecast definition MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Definition - The name of the cash forecast definition.

**Returns:** This function will return a table of schedule information for a forecast definition

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument Definition is not the name of a Cash Forecast definition. Caller does not have permission to access the definition.

**AvsFunction:** MtsApiGetForecastDefinitionSchedule

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; import com.olf.openjvs.fnd.UtilBase; public class pvTestDefinitionSchedule implements IScript { public void execute(IContainerContext context) throws OException { String setName = "Forecast_Definition_2"; Table dateSchedule; try { dateSchedule = MTSLibrary.getForecastDefinitionSchedule(setName); } catch (Exception e) { OConsole.oprint("Cannot get definition schedule information.\n"); throw new OException(e); } dateSchedule.viewTable(); UtilBase.exitSucceed(); } }

### `getCashForecastPeriodStartDate`

```java
public static int getCashForecastPeriodStartDate(int Definition, java.lang.String RecordDate) throws com.olf.openjvs.OException
```

This function returns the julian start date of the period containing a cash forecast record date, as per definition's frequency, holiday, and weekend settings. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Definition - The name of the cash forecast definition.
- RecordDate - The record date for which to find the period start date.

**Returns:** An integer representing a julian date.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument Definition is not the name of a Cash Forecast Definition. Caller does not have permission to access the Forecast Definition. The record date string cannot be parsed to a valid date.

**AvsFunction:** MtsApiGetForecastPeriodStartDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; import com.olf.openjvs.fnd.UtilBase; public class pvTestDefinition implements IScript { public void execute(IContainerContext context) throws OException { String setName = "Forecast_Definition_2"; String recordDate = "01/15/2015"; Table dates = Table.tableNew(); try { dates.addCol( "start_date", COL_TYPE_ENUM.COL_INT); dates.addCol( "end_date", COL_TYPE_ENUM.COL_INT); dates.addRow(); dates.setInt(1,1,MTSLibrary.getCashForecastPeriodStartDate(setName, recordDate)); dates.setInt(2,1,MTSLibrary.getCashForecastPeriodEndDate(setName, recordDate)); } catch (Exception e) { OConsole.oprint("Cannot get start and end dates.\n"); throw new OException(e); } dates.viewTable(); UtilBase.exitSucceed(); } }

### `getCashForecastPeriodEndDate`

```java
public static int getCashForecastPeriodEndDate(int Definition, java.lang.String RecordDate) throws com.olf.openjvs.OException
```

This function returns the julian start date of the period containing a cash forecast record date, as per the definition's frequency, holiday, and weekend settings. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- Definition - The name of the data set.
- RecordDate - The record date for which to find the period start date.

**Returns:** An integer representing a julian date.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument Definition is not the name of a Cash Forecast definition. Caller does not have permission to access the Forecast Definition. The record date string cannot be parsed to a valid date.

**AvsFunction:** MtsApiGetForecastPeriodEndDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; import com.olf.openjvs.fnd.UtilBase; public class pvTestDefinition implements IScript { public void execute(IContainerContext context) throws OException { String setName = "Forecast_Definition_2"; String recordDate = "01/15/2015"; Table dates = Table.tableNew(); try { dates.addCol( "start_date", COL_TYPE_ENUM.COL_INT); dates.addCol( "end_date", COL_TYPE_ENUM.COL_INT); dates.addRow(); dates.setInt(1,1,MTSLibrary.getCashForecastPeriodStartDate(setName, recordDate)); dates.setInt(2,1,MTSLibrary.getCashForecastPeriodEndDate(setName, recordDate)); } catch (Exception e) { OConsole.oprint("Cannot get start and end dates.\n"); throw new OException(e); } dates.viewTable(); UtilBase.exitSucceed(); } }

### `getSwiftLauKeyForBridge`

```java
public static java.lang.String getSwiftLauKeyForBridge(java.lang.String bridge_name, com.olf.openjvs.Table credentailsKeyTable) throws com.olf.openjvs.OException
```

Internal function. You will need to know the decryption key used to encrypt the LAU key in order to retreive the LAU key with this function. Gets the SWIFT Local Authentication (LAU) key for a Connex bridge. The LAU key must match the one configured in SWIFT Alliance. LAU provides integrity and authentication of files exchanged between SWIFT Alliance and Openlink. LAU requires that the Connex bridge used for SWIFT and SWIFT Alliance use the same key to compute a Local Authentication file signature. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- bridge_name - name of the connex bridge
- credentailsKeyTable - the LAU key dexryption credentials

**Returns:** Returns the LAU Key for the specified Bridge name. Returns NULL on failure.

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsSTLDOC_GetSwiftLauKeyForBridge

**Example:** import com.olf.connex.rc.frame.metadata.MessageMetadataFactory; import com.olf.connex.rc.frame.metadata.MetadataFactoryException; import com.olf.openjvs.mts.MTSLibrary; public String getLAUKey(IMessage imessage) throws OException, MetadataFactoryException { Table credentialsKeyTable = convertCredentialsArryaToTable(STLDOC_CREDENTIALS_KEY); IMessageProviderDescriptor msgProviderInfo = MessageMetadataFactory.getMessageProviderDescriptor(imessage); String bridgeName = msgProviderInfo.getProviderName(); // Get LAU Key String lauKey = MTSLibrary.getSwiftLauKeyForBridge(bridgeName, credentialsKeyTable); return lauKey.toString(); }

### `amILicensedForTreasuryImportFileSplitter`

```java
public static int amILicensedForTreasuryImportFileSplitter() throws com.olf.openjvs.OException
```

This function will check the Treasury Import File Splitter License MINIMUM_SYSTEM_VERSION: V16

**Returns:** 1 on / 0 off

**Throws**
- com.olf.openjvs.OException

**AvsFunction:** MtsApiAmILicensedForTreasuryImportFileSplitter

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.amILicensedForTreasuryImportFileSplitter()) != 1) { // Fail for a Treasury Import File Splitter License check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (Treasury Import File Splitter) Message Transform Service"); } } }

### `getDocNumFromMUR`

```java
public static int getDocNumFromMUR(java.lang.String MessageUserRef) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getSeqNumFromMUR`

```java
public static int getSeqNumFromMUR(java.lang.String MessageUserRef) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getSubSeqNumFromMUR`

```java
public static int getSubSeqNumFromMUR(java.lang.String MessageUserRef) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getForecastDefinition`

```java
public static com.olf.openjvs.Table getForecastDefinition(java.lang.String Definition) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `delForecastDefinition`

```java
public static int delForecastDefinition(int Definition) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updateSettlementDesktopModule`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateSettlementDesktopModule(int module_id, java.lang.String module_name, java.lang.String module_description, boolean selectable_fields_flag, java.lang.String plugin_name) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `addSettlementDesktopModuleSet`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE addSettlementDesktopModuleSet(int module_set_id, java.lang.String module_set_name, java.lang.String module_set_description, int document_type) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `updateSettlementDesktopModuleSet`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE updateSettlementDesktopModuleSet(int module_set_id, int module_set_version, int module_id, int module_seq_num) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `deleteCashForecastRecord`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE deleteCashForecastRecord(long RecordId) throws com.olf.openjvs.OException
```

This method will call a stored procedure to delete a cash forecash detail table record from the input argument values. MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- RecordId - The id value from a Cash Forecast Data Tables.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Argument RecordId is less than or equal to 0. Internal stored procedure error.

**AvsFunction:** MtsApiDeleteCashForecastRecord

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class Sample1 implements IScript { public void execute(IContainerContext context) throws OException { // delete cash forecash record id # 20001 MTSLibrary.deleteCashForecastRecord(20001); } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MessageTypeId = 0; OConsole.print("\n\n"); OConsole.print("Retrieve MTS Message Type ID\n"); try { MessageTypeId = MTSLibrary.getMessageTypeByName("Common Message"); } catch (OException oex) { OConsole.print("Lookup - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [10001] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByRecordId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, 10001); OConsole.oprint("02 - Update Common Message for Record ID [10001] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByRecordId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, 10001); OConsole.oprint("03 - Update Common Message for Record ID [10001] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByRecordId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, 10001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("04 - Update Common Messages for Record IDs [10002 - 10004] set Record Status [2] [Archived]\n"); MTSLibrary.setRecordStatusByQueryResultId(MsgType, MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED, QueryResultId); OConsole.oprint("05 - Update Common Messages for Record IDs [10002 - 10004] set Match Status [4] [Partial Match]\n"); MTSLibrary.setMatchStatusByQueryResultId(MsgType, AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL, QueryResultId); OConsole.oprint("06 - Update Common Messages for Record IDs [10002 - 10004] set Recon Status [3] [Reconciled and Paid]\n"); MTSLibrary.setReconStatusByQueryResultId(MsgType, MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove single Balance Statement record based on Record ID [10001]\n"); MTSLibrary.purgeByRecordId(MsgType, 10001); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRecordId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove single Balance Statement record based on Record ID [12001] and Sequence ID [3]\n"); MTSLibrary.purgeByRecordIdSequenceId(MsgType, 12001, 3); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRecordIdSequenceId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); Table DeleteData = Table.tableNew("DELETE DATA"); int QueryResultId = 0; // Create a Query Result based on records that you want to remove DeleteData.addNumRows(3); DeleteData.setInt64("record_id", 1, 10001); DeleteData.setInt64("record_id", 2, 10002); DeleteData.setInt64("record_id", 3, 10003); // Create / Load / Populate the Query Result ID QueryResultId = Query.tableQueryInsert(DeleteData, "record_id", "query_result64_mts"); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Multiple Balance Statement records based on a Query Result ID [" + QueryResultId + "]\n"); MTSLibrary.purgeByQueryResultId(MsgType, QueryResultId); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryResultId Failed:\n" + e.getMessage() + "\n"); } // Clean up the Query Result if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); // Get a valid Query ID based on an existing Query Name QueryId = QueryRequest.getSavedQidFromName("Purge - Balance Statements"); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records based on Query ID [" + QueryId + "]\n"); MTSLibrary.purgeByQueryId(MsgType, QueryId); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryId Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records based on Query Name [Purge - Balance Statements]\n"); MTSLibrary.purgeByQueryName(MsgType, "Purge - Balance Statements"); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByQueryName Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class PurgeExample implements IScript { public void execute(IContainerContext context) throws OException { int RetainDate = OCalendar.parseString("01-Jan-2015"); int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT.toInt(); OConsole.oprint("\n"); OConsole.oprint("PURGE EXAMPLE\n"); OConsole.oprint("-------------\n"); try { OConsole.oprint("Remove Balance Statement records with a Business Date earlier than 01-Jan-2015 [" + RetainDate + "]\n"); MTSLibrary.purgeByRetainDate(MsgType, RetainDate); } catch (OException e) { OConsole.oprint("MTSLibrary.purgeByRetainDate Failed:\n" + e.getMessage() + "\n"); } OConsole.oprint("-------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_MTN99.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; int jd = OCalendar.parseString("01-Jan-2015"); // This test assumes that you have update the Common Message Extension table with the following fields: // // Table: uext_swift_u99 // user_integer_field // user_long_field // user_double_field // user_string_field // user_date_field // // Note: You will need Security Setting [2001359] to allow you to Update saved Extension record data OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE ONE OF EACH TYPE BY RECORD ID OConsole.oprint("01 - Update an integer value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionIntegerFieldByRecordId(MsgType, 10001, "user_integer_field", 100); OConsole.oprint("02 - Update a long value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionLongFieldByRecordId(MsgType, 10001, "user_long_field", 1000000); OConsole.oprint("03 - Update a double value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionDoubleFieldByRecordId(MsgType, 10001, "user_double_field", 1.2345); OConsole.oprint("04 - Update a string value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_string_field", "TESTING"); OConsole.oprint("05 - Update a date (Julian Date) value on a saved Common Message Extension for Record ID [10001]\n"); MTSLibrary.updateExtensionStringFieldByRecordId(MsgType, 10001, "user_date_field", jd); UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 10002); UpdateData.setInt64("record_id", 2, 10003); UpdateData.setInt64("record_id", 3, 10004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); // UPDATE BY QUERY RESULT ID OConsole.oprint("06 - Update an integer value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionIntegerFieldByQueryResultId(MsgType, QueryResultId, "user_integer_field", 100); OConsole.oprint("07 - Update a long value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionLongFieldByQueryResultId(MsgType, QueryResultId, "user_long_field", 1000000); OConsole.oprint("08 - Update a double value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionDoubleFieldByQueryResultId(MsgType, QueryResultId, "user_double_field", 1.2345); OConsole.oprint("09 - Update a string value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_string_field", "TESTING"); OConsole.oprint("10 - Update a date (Julian Date) value on a saved Common Message Extension for Records [10002 - 10004]\n"); MTSLibrary.updateExtensionStringFieldByQueryResultId(MsgType, QueryResultId, "user_date_field", jd); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String CurrencyCode; int CurrencyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Currency Lookup\n"); OConsole.oprint("----------------------\n"); CurrencyCode = "GBP"; try { CurrencyId = MTSLibrary.lookupCurrencyCode(CurrencyCode); OConsole.oprint("Reference Check [Pass] Currency Code=[" + CurrencyCode + "] ID=[" + CurrencyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Currency Code=[" + CurrencyCode + "] ID=[" + CurrencyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String ShortName; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Short Name Lookup\n"); OConsole.oprint("------------------------\n"); ShortName = "OPENLINK - BU"; try { PartyId = MTSLibrary.lookupPartyByShortName(ShortName); OConsole.oprint("Reference Check [Pass] Short Name=[" + ShortName + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Short Name=[" + ShortName + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String LongName; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Short Name Lookup\n"); OConsole.oprint("------------------------\n"); LongName = "OPENLINK Corporate Office"; try { PartyId = MTSLibrary.lookupPartyByLongName(LongName); OConsole.oprint("Reference Check [Pass] Long Name=[" + LongName + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Long Name=[" + LongName + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String BICCode; int PartyId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - BIC Code Lookup\n"); OConsole.oprint("----------------------\n"); BICCode = "xxxxyyzz"; try { PartyId = MTSLibrary.lookupPartyByBIC(BICCode); OConsole.oprint("Reference Check [Pass] BIC Code=[" + BICCode + "] Party ID=[" + PartyId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] BIC Code=[" + BICCode + "] Party ID=[" + PartyId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Name Lookup\n"); OConsole.oprint("--------------------------\n"); AccountNumber = "MY ACCOUNT NAME"; try { AccountId = MTSLibrary.lookupAccountByAccountName(AccountName); OConsole.oprint("Reference Check [Pass] Account Name=[" + AccountName + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Name=[" + AccountName + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Number Lookup\n"); OConsole.oprint("----------------------------\n"); AccountNumber = "123456789"; try { AccountId = MTSLibrary.lookupAccountByAccountNumber(AccountNumber); OConsole.oprint("Reference Check [Pass] Account Number=[" + AccountNumber + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Number=[" + AccountNumber + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String IbanNumber; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - IBAN Number Lookup\n"); OConsole.oprint("-------------------------\n"); IbanNumber = "GB29NWBK60161331926819"; try { AccountId = MTSLibrary.lookupAccountByIBAN(IbanNumber); OConsole.oprint("Reference Check [Pass] IBAN Number=[" + IbanNumber + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] IBAN Number=[" + IbanNumber + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { AccountId = MTSLibrary.lookupAccountByAccountIdentifier(AccountIdentifier); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier And Currency Code Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; Currency = "USD"; try { AccountId = MTSLibrary.lookupAccountByAccountIdentifierAndCurrencyCode(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency Code =[" + Currency + "] Account ID=[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency Code =[" + Currency + "] Account ID=[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int HoldingBankId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { HoldingBankId = MTSLibrary.lookupHoldingBankByAccountIdentifier(AccountIdentifier); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int HoldingBankId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Lookup\n"); OConsole.oprint("--------------------------------\n"); AccountIdentifier = "ABCD1234"; try { HoldingBankId = MTSLibrary.lookupHoldingBankByAccountIdentifierAndCurrencyCode(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Holding Bank ID=[" + HoldingBankId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("--------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String InputFileTypeText; int InputFileTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Input File Type Lookup\n"); OConsole.oprint("--------------------------\n"); MessageTypeText = "900"; try { InputFileTypeId = MTSLibrary.getInputFileTypeByText(InputFileTypeText); OConsole.oprint("Reference Check [Pass] Input File Type Text =[" + InputFileTypeText + "] Input File Type ID =[" + InputFileTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Pass] Input File Type Text =[" + InputFileTypeText + "] Input File Type ID =[" + InputFileTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); sso.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { int MessageTypeId; int InputFileTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Input Message Type File Type Lookup\n"); OConsole.oprint("--------------------------\n"); InputFileTypeId = 43; try { MessageTypeId = MTSLibrary.getMessageTypeFromInputFileType(InputFileTypeId); OConsole.oprint("Reference Check [Pass] Input File Type Id =[" + InputFileTypeId + "] Message Type ID =[" + MessageTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Pass] Input File Type Id =[" + InputFileTypeId + "] Message Type ID =[" + MessageTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); sso.dispose(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; String Currency = "USD"; int AccountId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Currency\n"); OConsole.oprint("-------------------------------------------\n"); AccountIdentifier="ABCD1234"; try { AccountId = MTSLibrary.validateAccountIdentifierCurrency(AccountIdentifier, Currency); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Account ID =[" + AccountId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Account ID =[" + AccountId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; int ReturnCode = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Active Flag\n"); OConsole.oprint("----------------------------------------------\n"); AccountIdentifier="ABCD1234"; try { ReturnCode = MTSLibrary.validateAccountIdentifierActiveFlag(AccountIdentifier ); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Return Code =[" + ReturnCode + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Return Code =[" + ReturnCode + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("----------------------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String AccountIdentifier; int ReturnCode = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Account Identifier Validate Active Flag\n"); OConsole.oprint("----------------------------------------------\n"); AccountIdentifier="ABCD1234"; Currency="USD"; try { ReturnCode = MTSLibrary.validateAccountIdentifierActiveFlag(AccountIdentifier, Currency ); OConsole.oprint("Reference Check [Pass] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Return Code =[" + ReturnCode + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Account Identifier=[" + AccountIdentifier + "] Currency =[" + Currency + "] Return Code =[" + ReturnCode + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("----------------------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class bankStatementduplicate implements IScript { public void execute(IContainerContext context) throws OException { int AccountId = 20001; int StatementNumber = 1; int SequenceNumber = 1; int BalanceDate = 42062; int isDuplicate = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Bank Statement Is Duplicate\n"); OConsole.oprint("----------------------------------\n"); try { isDuplicate = MTSLibrary.validateBankStatementIsNotDuplicate(AccountId, StatementNumber, SequenceNumber, BalanceDate); if (isDuplicate == 0) { OConsole.oprint("validateBankStatementIsNotDuplicate [Pass] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate=[" + BalanceDate + "]\n"); } else { OConsole.oprint("validateBankStatementIsNotDuplicate [FAIL] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate={" + BalanceDate + "]\n"); } } catch (OException e) { OConsole.oprint("Bank Statement is Duplicate [FAIL] AccountId=[" + AccountId + "] Statement Number=[" + StatementNumber + "] Sequence Number=[" + SequenceNumber + "] BalanceDate[=" + BalanceDate + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class CheckCustomService implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeyCustomService() != 1) { // Fail CustomService Check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (Custom) Message Transform Service"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeySwiftPremium() != 1) { // Fail Premium Check so check for a Treasury License isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (SWIFT Premium) Message Transform Service"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.checkLicenseKeySwiftPremium() != 1) { // Fail Premium Check so check for a Treasury License if(MTSLibrary.checkLicenseKeySwiftTreasury() != 1) { // Fail SWIFT Treasury Check isLicensed = false; } } if(!isLicensed) { throw new OException("Not licensed for (SWIFT Treasury) Message Transform Service"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; String featureKey = "TEST_TROLL_KEY"; int magicNum = 123245234; if(MTSLibrary.isTrollKeyLicensed(featureKey, magicNum) != 1) { // Fail feature key Check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for feature key [" + featureKey + "]."); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; String featureKey = "TEST_TROLL_KEY"; int magicNum = 123245234; String featureName = "202"; if(MTSLibrary.isTrollFeatureLicensed(featurekey, magicNum, featureName) != 1) { // Fail license feature name check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for feature key [" + featureKey + "], feature [" + feature + "]."); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Security Check\n"); try { MTSLibrary.checkSecuritySettings(); OConsole.print("Security Check - Ok\n"); } catch (OException oex) { OConsole.print("Security Check - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class TestInputFile implements IScript { public void execute(IContainerContext context) throws OException { try { // import file Table importFileRef = MTSLibrary.importFile("c:\\swift\\file.sql", 1, // file type 1, // file priority true); // import file into db OConsole.oprint("Created import file ref id: " + file_ref_id + ".\n"); long file_ref_id = importFileRef.getInt64(1, 1); // save example Information Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_UNKNOWN_FILE_IMPORT_STATUS, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_INFORMATION, "Info Msg - Unknown File Import Status"); // save example Warning Message MTSLibrary.appendWarning(file_ref_id, MTS_DATA_WARN_ENUM.IDW_TECHNICAL_ISSUES, MTS_DATA_WARN_LEVEL_ENUM.INPUT_DATA_WARN_LEVEL_WARNING, "Warning Msg - Technical Issue"); OConsole.oprint("Created two (example) warning messages associated with the file import.\n"); } catch(OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
a
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.updateExpectedAccountNumber("TEST-ACCOUNT-NUMBER", 20001, 1); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.updateExpectedAccountNumber("TEST-ACCOUNT-NUMBER", "USD", 20001, 1); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Delete the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.deleteExpectedAccountNumber("TEST-ACCOUNT-NUMBER"); } catch (OException oex) { OConsole.print("Delete - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Delete the Expected Account Number [TEST-ACCOUNT-NUMBER]\n"); try { MTSLibrary.deleteExpectedAccountNumber("TEST-ACCOUNT-NUMBER", "USD"); } catch (OException oex) { OConsole.print("Delete - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String BalanceType; int BalanceTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Balance Type Lookup\n"); OConsole.oprint("--------------------------\n"); BalanceType = "Initial Balance"; try { BalanceTypeId = MTSLibrary.lookupBalanceType(BalanceType); OConsole.oprint("Reference Check [Pass] Balance Type =[" + BalanceType + "] ID=[" + BalanceTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Balance Type=[" + BalanceType + "] ID=[" + BalanceTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { String TranType; int TranTypeId = 0; OConsole.oprint("\n"); OConsole.oprint("TEST - Currency Lookup\n"); OConsole.oprint("----------------------\n"); TranType = "F - Advice Originated by Bank"; try { TranTypeId = MTSLibrary.lookupTranTypeId(TranType); OConsole.oprint("Reference Check [Pass] Tran Type=[" + TranType + "] ID=[" + TranTypeId + "]\n"); } catch (OException e) { OConsole.oprint("Reference Check [Fail] Tran Type=[" + TranType + "] ID=[" + TranTypeId + "]\n"); OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("-------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n"); OConsole.oprint("TEST - Add Custom Transformation Method\n"); OConsole.oprint("---------------------------------------\n"); try { MTSLibrary.addCustomTransform("SetMyStuff", "com.local.MyTransforms.SetMyStuff", "Method/Class can be used to set my stuff", MTS_DB_DATA_TYPE_ENUM.MTS_DB_DATA_TYPE_STRING.toInt(), 1, "My Stuff", "", "", "", ""); } catch (OException e) { OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("---------------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\n"); OConsole.oprint("TEST - Delete Custom Transformation Method\n"); OConsole.oprint("------------------------------------------\n"); try { MTSLibrary.deleteCustomTransform("SetMyStuff"); } catch (OException e) { OConsole.oprint("Failure Reason: " + e.getMessage() + "\n"); } OConsole.oprint("------------------------------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); if(MTSLibrary.checkUpgradeRecord() == 1) { OConsole.print("Checking MTS Status - [Active]"); } else { OConsole.print("Checking MTS Status - [InActive]"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("MTS - Update Legacy Messages (TCM)\n"); try { MTSLibrary.upgradeLegacyMessages(); } catch (OException oex) { OConsole.print("Load - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.mts.*; public class SetStatus implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [20001] \n"); MTSLibrary.setMatchAndReconStatusByRecordId(MsgType, AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, 20001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 20002); UpdateData.setInt64("record_id", 2, 20003); UpdateData.setInt64("record_id", 3, 20004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); OConsole.oprint ("\n" + QueryResultId + "\n"); // UPDATE BY QUERY RESULT ID OConsole.oprint("02 - Update Common Messages for Record IDs [20002 - 20004] \n"); MTSLibrary.setMatchAndReconStatusByQueryResultId(MsgType,AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.enums.mts.*; public class SetStatus implements IScript { public void execute(IContainerContext context) throws OException { int MsgType = MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt(); Table UpdateData = Table.tableNew("UPDATE DATA"); int QueryResultId = 0; int QueryId = 0; int RetainDate = 0; UpdateData.addCol("record_id", COL_TYPE_ENUM.COL_INT64); OConsole.oprint("\n"); OConsole.oprint("SIMPLE UPDATE TESTING\n"); OConsole.oprint("---------------------\n"); // UPDATE BY RECORD ID OConsole.oprint("01 - Update Common Message for Record ID [20001] \n"); MTSLibrary.setMatchAndReconStatusByRecordId(MsgType, AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, 20001); // Add the Record Ids you want to delete to a Table UpdateData.addNumRows(3); UpdateData.setInt64("record_id", 1, 20002); UpdateData.setInt64("record_id", 2, 20003); UpdateData.setInt64("record_id", 3, 20004); // Create a Query Result ID QueryResultId = Query.tableQueryInsert(UpdateData, "record_id", "query_result64_mts"); OConsole.oprint ("\n" + QueryResultId + "\n"); // UPDATE BY QUERY RESULT ID OConsole.oprint("02 - Update Common Messages for Record IDs [20002 - 20004] \n"); MTSLibrary.setMatchAndReconStatusByQueryResultId(MsgType,AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE,MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_APPROVED, QueryResultId); // Tidy Up Query Result ID if(QueryResultId > 0) { Query.clear(QueryResultId); } OConsole.oprint("--------------------\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Provide data table as an Argument Table BankBalancesDataTable = context.getArgumentsTable(); OConsole.print("\n\n"); OConsole.print("Load (TCM) Bank Balances Data as MTS SWIFT Balance Records\n"); try { MTSLibrary.importBankBalancesTable(BankBalancesDataTable); } catch (OException oex) { OConsole.print("Import - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Provide data table as an Argument Table BankTranasctionsDataTable = context.getArgumentsTable(); OConsole.print("\n\n"); OConsole.print("Load (TCM) Bank Transaction Data as MTS SWIFT Transaction records\n"); try { MTSLibrary.importBankTransactionsTable(BankTransactionsDataTable); } catch (OException oex) { OConsole.print("Import - Failed\n"); OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.print("\n\n"); OConsole.print("Load BAI Standard Type codes data\n"); try { Table pTblBaiStdTypeCodes = MTSLibrary.getBAIStdTypeCodes(); } catch (OException oex) { OConsole.print("Error: " + oex.getMessage() + "\n"); } OConsole.print("Done...\n"); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nMethod 1 of MTS parser class SwiftACKNAKDetail is:"); OConsole.oprint(MTSLibrary.getParserMethod("SwiftACKNAKDetail", 1)); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { OConsole.oprint("\nPackage name of MTS parser class SwiftACKNAKDetail is:"); OConsole.oprint(MTSLibrary.getParserClass("SwiftACKNAKDetail")); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class Sample1 implements IScript { public void execute(IContainerContext context) throws OException { int iRetVal; String sFilePath = "C:\\Sample.txt"; long lFileRefId; int iDefinitionId = 15; // Put the file into the file store Table tImportFileRef = FileStore.importFile( sFilePath,INPUT_FILE_TYPE_ENUM.INPUT_FILE_TYPE_TXT.toInt(), INPUT_FILE_PRIORITY_ENUM.INPUT_FILE_PRIORITY_LOW.toInt(), true); lFileRefId = tImportFileRef.getInt64(1, 1); // Put the lFileRefId and iDefinitionId in cash_forecast_files MTSLibrary.insertCashForecastFile(iDefinitionId, lFileRefId); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; import com.olf.openjvs.fnd.UtilBase; public class pvTestDefinitionSchedule implements IScript { public void execute(IContainerContext context) throws OException { String setName = "Forecast_Definition_2"; Table dateSchedule; try { dateSchedule = MTSLibrary.getForecastDefinitionSchedule(setName); } catch (Exception e) { OConsole.oprint("Cannot get definition schedule information.\n"); throw new OException(e); } dateSchedule.viewTable(); UtilBase.exitSucceed(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; import com.olf.openjvs.fnd.UtilBase; public class pvTestDefinition implements IScript { public void execute(IContainerContext context) throws OException { String setName = "Forecast_Definition_2"; String recordDate = "01/15/2015"; Table dates = Table.tableNew(); try { dates.addCol( "start_date", COL_TYPE_ENUM.COL_INT); dates.addCol( "end_date", COL_TYPE_ENUM.COL_INT); dates.addRow(); dates.setInt(1,1,MTSLibrary.getCashForecastPeriodStartDate(setName, recordDate)); dates.setInt(2,1,MTSLibrary.getCashForecastPeriodEndDate(setName, recordDate)); } catch (Exception e) { OConsole.oprint("Cannot get start and end dates.\n"); throw new OException(e); } dates.viewTable(); UtilBase.exitSucceed(); } }
```

```java
import com.olf.connex.rc.frame.metadata.MessageMetadataFactory; import com.olf.connex.rc.frame.metadata.MetadataFactoryException; import com.olf.openjvs.mts.MTSLibrary; public String getLAUKey(IMessage imessage) throws OException, MetadataFactoryException { Table credentialsKeyTable = convertCredentialsArryaToTable(STLDOC_CREDENTIALS_KEY); IMessageProviderDescriptor msgProviderInfo = MessageMetadataFactory.getMessageProviderDescriptor(imessage); String bridgeName = msgProviderInfo.getProviderName(); // Get LAU Key String lauKey = MTSLibrary.getSwiftLauKeyForBridge(bridgeName, credentialsKeyTable); return lauKey.toString(); }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; public class LicenseCheck implements IScript { public void execute(IContainerContext context) throws OException { Boolean isLicensed = true; if(MTSLibrary.amILicensedForTreasuryImportFileSplitter()) != 1) { // Fail for a Treasury Import File Splitter License check isLicensed = false; } if(!isLicensed) { throw new OException("Not licensed for (Treasury Import File Splitter) Message Transform Service"); } } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.mts.*; import com.olf.openjvs.enums.mts.*; public class Sample1 implements IScript { public void execute(IContainerContext context) throws OException { // delete cash forecash record id # 20001 MTSLibrary.deleteCashForecastRecord(20001); } }
```

## Provenance

Embedded pages: `MTSLibrary.html`, `MTSLibrary_1.html`
