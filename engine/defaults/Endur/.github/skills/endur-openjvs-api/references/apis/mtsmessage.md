# MTSMessage

**Package:** `com.olf.openjvs.mts`  
**Kind:** class  
**Declaration:** `public class MTSMessage extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides access to MTSMessage object functionality

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static MTSMessage wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `dispose`

```java
public void dispose()
```

Dispose method, releases underlying C resources

### `close`

```java
public void close()
```

The Default method for cleaning up any resources owned by the object

**Specified by:** close in interface java.lang.AutoCloseable

### `setLoggingLevel`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setLoggingLevel( MTS_LOGGING_LEVEL_ENUM LoggingLevel) throws com.olf.openjvs.OException
```

This method will set the Logging Level on a MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- LoggingLevel - Permissable Logging Level values are: [0] MTS_LOGGING_LEVEL_ENUM.MTS_LOGGING_DISABLED [1] MTS_LOGGING_LEVEL_ENUM.MTS_LOGGING_LOW [2] MTS_LOGGING_LEVEL_ENUM.MTS_LOGGING_MEDIUM [3] MTS_LOGGING_LEVEL_ENUM.MTS_LOGGING_HIGH

**Returns:** OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. Invalid or unsupported Logging Level.

**AvsFunction:** MtsApiSetLoggingLevel

### `addRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE addRecord() throws com.olf.openjvs.OException
```

This method will add a new (current) record to the MTSMessage object and set the appropriate default values. It is important to note that object can store multiple records however only the current record will be accessible via the supported methods. MINIMUM_SYSTEM_VERSION: V16

**Returns:** OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. Internal Error (storage allocation).

**AvsFunction:** MtsApiAddRecord

### `addSequenceRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE addSequenceRecord() throws com.olf.openjvs.OException
```

This method will add a new Sequenced row (current) with the same Record ID to the MTSMessage object and set the appropriate default values. It is important to note that object can store multiple records however only the current record will be accessible via the supported methods. MINIMUM_SYSTEM_VERSION: V16

**Returns:** OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. Unsupported Sequence Number. Internal Error (storage allocation).

**AvsFunction:** MtsApiAddSequenceRecord

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; // Use a Message Type that has a dual Primary Key (record_id and sequence_number) mmo = MTSMessage.createNew(20001); // Create a Record - this will have a sequence_number value of 1 mmo.addRecord(); // Update the Record and set the sequence_number to 3 mmo.setSequenceNumber(3); // Populate the Sequence record (3)... // Add Another Sequence Record this will have the same record_id but a sequence_number of 4 mmo..addSequenceRecord(); // Populate the Sequence record (4)... } }

### `deleteRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE deleteRecord() throws com.olf.openjvs.OException
```

This method will remove the current record from the MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current record to be removed. Internal Error (storage allocation).

**AvsFunction:** MtsApiDeleteRecord

### `validateRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE validateRecord() throws com.olf.openjvs.OException
```

This method will validate the current record checking that all of the mandatory feilds are set. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current record specified. Invalid record - missing mandatory fields. Internal Error (storage allocation).

**AvsFunction:** MtsApiValidateRecord

### `resetRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE resetRecord() throws com.olf.openjvs.OException
```

This method will reset the current record to default values in the MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current record to be reset. Internal Error (storage allocation).

**AvsFunction:** MtsApiResetRecord

### `clearRecords`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE clearRecords() throws com.olf.openjvs.OException
```

This method will reset the current record to default values in the MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current record to be reset. Internal Error (storage allocation).

**AvsFunction:** MtsApiResetRecord

### `saveRecords`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE saveRecords() throws com.olf.openjvs.OException
```

This method will save any records currently added to the MTSMessage object into the Database MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No records to be saved. Invalid record[s] (missing mandatory fields). Internal Error (storage allocation).

**AvsFunction:** MtsApiSaveRecords

### `rollbackRecords`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE rollbackRecords() throws com.olf.openjvs.OException
```

This method will rollback (remove from Database) any saved records from the MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. Internal Error (database access issues).

**AvsFunction:** MtsApiRollbackRecords

### `viewRecords`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE viewRecords() throws com.olf.openjvs.OException
```

This method will allow user to view the records from the MTSMessage object into the Database MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_SUCCEED on success OLF_RETURN_APP_FAILURE on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No records to be saved. Invalid record[s] (missing mandatory fields). Internal Error (storage allocation).

**AvsFunction:** MtsApiViewRecords

### `setSequenceNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setSequenceNumber(int SequenceNumber) throws com.olf.openjvs.OException
```

This method will set the supplied Sequence Number value on all of the tables for the current record. Another call to the method addSequenceRecord() will create a record with the same Record ID and the next Sequence Number. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- SequenceNumber - The Sequence Number value.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Unsupported Sequence Number field. Invalid Sequence Number. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetSequenceNumber

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; // Use a Message Type that has a dual Primary Key (record_id and sequence_number) mmo = MTSMessage.createNew(20001); // Create a Record - this will have a sequence_number value of 1 mmo.addRecord(); // Update the Record and set the sequence_number to 3 mmo.setSequenceNumber(3); // Populate the Sequence record (3)... // Add Another Sequence Record this will have the same record_id but a sequence_number of 4 mmo..addSequenceRecord(); // Populate the Sequence record (4)... } }

### `setCrossReferenceId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setCrossReferenceId(long CrossReferenceId) throws com.olf.openjvs.OException
```

This method will set the supplied Cross Reference ID (file_ref_id) on the header for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- CrossReferenceId - A valid Cross Reference ID

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid Cross Reference ID. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetCrossReferenceId

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setMessageType`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMessageType(int MessageType) throws com.olf.openjvs.OException
```

This method will set the supplied Message Type (input_file_type) on the header for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MessageType - A valid message type.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Message Type. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetMessageType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setMessageDirection`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMessageDirection(int MessageDirection) throws com.olf.openjvs.OException
```

This method will set the supplied Message Direction on the header for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MessageDirection - A valid Message Direction (mts_msg_direction).

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Message Direction. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetMessageDirection

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setParserInformation`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setParserInformation(java.lang.String ParserMethod, double ParserVersion) throws com.olf.openjvs.OException
```

This method will set the supplied Parser Information on the header for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- ParserMethod - The text name of the parser used to create the message data.
- ParserVersion - The version (double) of the parser used to create the message data.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetParserInformation

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setBusinessDate`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setBusinessDate(int BusinessDate) throws com.olf.openjvs.OException
```

This method will set the supplied Business Date on the header for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- BusinessDate - A valid Julian Date (integer).

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Business Date. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetBusinessDate

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setRecordStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setRecordStatus(int RecordStatus) throws com.olf.openjvs.OException
```

This method will set the supplied/initial Record Status on the header for the current record. If not set then the default value will be applied. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- RecordStatus - Permissable Record Status values are: [1] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_LOADED [2] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_ARCHIVED [3] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_DELETED [4] MTS_RECORD_STATUS_ENUM.MTS_RECORD_STATUS_PURGED

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Record Status Internal Error (storage allocation).

**AvsFunction:** MtsApiSetRecordStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); // MANUALLY SET DEFAULT VALUE (OPTIONAL) mmo.setRecordStatus(1); mmo.setMatchStatus(1); mmo.setReconStatus(1); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setMatchStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMatchStatus(int MatchStatus) throws com.olf.openjvs.OException
```

This method will set the supplied/initial Match Status on the header for the current record. If not set then the default value will be applied. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MatchStatus - Permissable Match Status values are: [1] AMR_MATCH_STATUS.AMR_MATCH_STATUS_UNMATCHED [2] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED [3] AMR_MATCH_STATUS.AMR_MATCH_STATUS_MATCHED_WITHIN_TOLERANCE [4] AMR_MATCH_STATUS.MTS_MATCH_STATUS_MATCHED_PARTIAL [5] AMR_MATCH_STATUS.MTS_MATCH_STATUS_ATTEMPTED_MATCH

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Match Status Internal Error (storage allocation).

**AvsFunction:** MtsApiSetMatchStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); // MANUALLY SET DEFAULT VALUE (OPTIONAL) mmo.setRecordStatus(1); mmo.setMatchStatus(1); mmo.setReconStatus(1); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setReconStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReconStatus(int ReconStatus) throws com.olf.openjvs.OException
```

This method will set the supplied/initial Recon Status on the header for the current record. If not set then the default value will be applied. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- ReconStatus - Permissable Recon Status values are: [1] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_UNRECONCILED [2] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED [3] MTS_RECON_STATUS_ENUM.MTS_RECON_STATUS_RECONCILED_AND_PAID

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Recon Status Internal Error (storage allocation).

**AvsFunction:** MtsApiSetReconStatus

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); // MANUALLY SET DEFAULT VALUE (OPTIONAL) mmo.setRecordStatus(1); mmo.setMatchStatus(1); mmo.setReconStatus(1); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `setIntegerValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setIntegerValue(java.lang.String FieldName, int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setIntegerValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setIntegerValue(java.lang.String FieldName, int IntegerValue, int ActionFlag) throws com.olf.openjvs.OException
```

This method will set an integer value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the integer field on which to set the value.
- IntegerValue - The Integer value to set in the specified Field name.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Integer data type for specified Field name. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetIntegerField

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `getIntegerValue`

```java
public int getIntegerValue(java.lang.String FieldName) throws com.olf.openjvs.OException
```

This method will retrieve and return an integer value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the integer field from which to retrieve the value.

**Returns:** This function will return an integer value

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Integer data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetIntegerField

### `getIntegerValueForRecord`

```java
public int getIntegerValueForRecord(java.lang.String FieldName, int RecordNumber) throws com.olf.openjvs.OException
```

This method will retrieve and return an integer value based on the field name supplied for the specified record. If the record number specified is not valid the value will be retrieved from the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the integer field from which to retrieve the value.
- RecordNumber - The record/row number for the integer field from which to retrieve the value.

**Returns:** This function will return an integer value

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Integer data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetIntegerFieldForRecord

### `setLongValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setLongValue(java.lang.String FieldName, long LongValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setLongValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setLongValue(java.lang.String FieldName, long LongValue, int ActionFlag) throws com.olf.openjvs.OException
```

This method will set a long (64bit integer) value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the long field on which to set the value.
- LongValue - The Long (64bit integer) value to set in the specified field.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Long data type for specified Field name. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetLongField

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `getLongValue`

```java
public long getLongValue(java.lang.String FieldName) throws com.olf.openjvs.OException
```

This method will retrieve and return a long (64bit integer) value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the long (64bit integer) field from which to retrieve the value.

**Returns:** This function will return a long (64bit integer) value

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Long data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetLongField

### `setDoubleValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDoubleValue(java.lang.String FieldName, double DoubleValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDoubleValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDoubleValue(java.lang.String FieldName, double DoubleValue, int ActionFlag) throws com.olf.openjvs.OException
```

This method will set a double value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the double field on which to set the value.
- DoubleValue - The Double value to set in the specified field.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Double data type for specified Field name. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetDoubleField

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `getDoubleValue`

```java
public double getDoubleValue(java.lang.String FieldName) throws com.olf.openjvs.OException
```

This method will retrieve and return a double value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the double field from which to retrieve the value.

**Returns:** This function will return a double value

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Double data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetDoubleField

### `setStringValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setStringValue(java.lang.String FieldName, java.lang.String StringValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setStringValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setStringValue(java.lang.String FieldName, java.lang.String StringValue, int ActionFlag) throws com.olf.openjvs.OException
```

This method will set a string value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the string field on which to set the value.
- StringValue - The string/text value to set in the specified field.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-String data type for specified Field name. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetStringField

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `getStringValue`

```java
public java.lang.String getStringValue(java.lang.String FieldName) throws com.olf.openjvs.OException
```

This method will retrieve and return a string value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the string field from which to retrieve the value.

**Returns:** This function will return a string value or a blank.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-String data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetStringField

### `setDateValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDateValue(java.lang.String FieldName, int DateValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDateValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDateValue(java.lang.String FieldName, int DateValue, int ActionFlag) throws com.olf.openjvs.OException
```

This method will set a valid Julian Date (integer) value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the Date field on which to set the value.
- DateValue - The Date (Julian Date) value to set in the specified field.

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Date / Time data type for specified Field name. Invalid Julian Date supplied. Internal Error (storage allocation).

**AvsFunction:** MtsApiSetDateField

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }

### `getDateValue`

```java
public int getDateValue(java.lang.String FieldName) throws com.olf.openjvs.OException
```

This method will retrieve and return a Julian Date (integer) value based on the field name supplied for the current record. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- FieldName - The name of the date field from which to retrieve the value.

**Returns:** integer This function will return a Julian Date (integer) value or a zero / null (01-Jan-1900) Date.

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-Date data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiGetDateField

### `getMappingTable`

```java
public com.olf.openjvs.Table getMappingTable() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `checkDuplicateRecord`

```java
public int checkDuplicateRecord() throws com.olf.openjvs.OException
```

This method will return the latest sequence number for a given statement MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return the latest sequence number

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object. No current working record. Invalid / unknown Field name. Non-date data type for specified Field name. Internal Error.

**AvsFunction:** MtsApiCheckDuplicateRecord

### `updateRecordValues`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE updateRecordValues() throws com.olf.openjvs.OException
```

This method will return the duplicate record flag value. Less than 0 - indicates its a duplicate record Equal to 0 - indicates its a new record Greater than 0 - indicates a record exists with different sequence number. Need to update the balance values MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return the duplicate record flag value

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid MTSMessage Object.

**AvsFunction:** MtsApiUpdateRecordValues

### `checkForecastRecords`

```java
public com.olf.openjvs.Table checkForecastRecords() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getMtsMessageType`

```java
public int getMtsMessageType() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `createNew`

```java
public static MTSMessage createNew(int MsgType) throws com.olf.openjvs.OException
```

This method will return a MTSMessage object sutiable for the creation and storage of the specified message type. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgType - Permissable Message Types (integer) values are: [1] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_COMMON_MESSAGE [2] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE [3] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_BALANCE_STATEMENT [4] MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_TRANSACTION_STATMENT

**Returns:** A valid MTSMessage object or NULL

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid / Unknown Message Type. Invalid or missing message configuration. Internal Error (storage allocation).

**AvsFunction:** MtsApiCreateMTSMessage

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a MTSMessage Object for a Cash Advice (MT900 / MT910) message type MTSMessage mmo = MTSMessage.createNew(MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt()); // Destroy the Object to free up resources mmo.destroy(); } }

### `createNew`

```java
public static MTSMessage createNew(java.lang.String MsgName) throws com.olf.openjvs.OException
```

This method will return a MTSMessage object. MINIMUM_SYSTEM_VERSION: V16

**Parameters**
- MsgName - Permissable Message Name (string) values are: Common Message Cash Advice Balance Statement Transaction Statement

**Returns:** A valid MTSMessage object or NULL

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Invalid / Unknown Message Name. Invalid or missing message configuration. Internal Error (storage allocation).

**AvsFunction:** MtsApiCreateMTSMessageByName

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage mmo = MTSMessage.createNew("Cash Advice"); // Add a Record to the Object mmo.addRecord(); // Populate the Record // Save the Record mmo.saveRecords(); // Destroy the Object to free up resources mmo.destroy(); } }

### `destroy`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE destroy( MTSMessage mtsMessageObject_jvsgiveupownership)
```

No description documented.

### `amILicensedForMessageType`

```java
public static int amILicensedForMessageType(int MsgType) throws com.olf.openjvs.OException
```

This method verifies if user is licensed for given Message type or not. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- MsgType - Permissable Message Types (integer) values of MTS_MSG_TYPE_ENUM enum values.

**Returns:** OLF_RETURN_CODE

**Throws**
- com.olf.openjvs.OException - An OException will be thrown if user is not licensed for the message type.

**AvsFunction:** MtsApiAmILicensedForMessageType

**Example:** package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Validate user is licensed for Cash Advice (MT900 / MT910) message type OLF_RETURN_CODE retval = MTSMessage.amILicensedForMessageType(MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt()); if(retval == OLF_RETURN_SUCCEED) { OConsole.oprint("User is licensed for MT900/910"); } } catch(OException oex) { OConsole.oprint("User is not licensed for MT900/910. Reason : " + oex.getMessage()); } } }

## Source examples

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; // Use a Message Type that has a dual Primary Key (record_id and sequence_number) mmo = MTSMessage.createNew(20001); // Create a Record - this will have a sequence_number value of 1 mmo.addRecord(); // Update the Record and set the sequence_number to 3 mmo.setSequenceNumber(3); // Populate the Sequence record (3)... // Add Another Sequence Record this will have the same record_id but a sequence_number of 4 mmo..addSequenceRecord(); // Populate the Sequence record (4)... } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage sso; mmo = MTSMessage.createNew("Cash Advice"); mmo.addRecord(); // MANUALLY BUILD A CREDIT CONFIRMATION MESSAGE TO BE STORED mmo.setCrossReferenceId(0); mmo.setMessageType(Ref.getValue(SHM_USR_TABLES_ENUM.INPUT_FILE_TYPE_TABLE, "MT910")); mmo.setMessageDirection(2); mmo.setParserInformation("TEST", 1.0); mmo.setBusinessDate(Util.getBusinessDate()); // MANUALLY SET DEFAULT VALUE (OPTIONAL) mmo.setRecordStatus(1); mmo.setMatchStatus(1); mmo.setReconStatus(1); mmo.setStringValue("msg_sender", "OPENLINK"); mmo.setStringValue("msg_receiver", "TEST CLIENT"); mmo.setStringValue("t20_reference", "OUR REFERENCE"); mmo.setStringValue("t25_account_ident", "TO ACCOUNT 1234"); mmo.setDateValue("t32_value_date", OCalendar.parseString("04-Jan-2015")); mmo.setIntegerValue("t32_value_ccy", Ref.getValue(SHM_USR_TABLES_ENUM.CURRENCY_TABLE, "GBP")); mmo.setDoubleValue("t32_value_amt", 1.0); mmo.setStringValue("t72_narrative", "SEND DUMMY AMOUNT OF 1.0 GBP TO A TEST CLIENT"); mmo.saveRecords(); mmo.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { // Create a MTSMessage Object for a Cash Advice (MT900 / MT910) message type MTSMessage mmo = MTSMessage.createNew(MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt()); // Destroy the Object to free up resources mmo.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { MTSMessage mmo = MTSMessage.createNew("Cash Advice"); // Add a Record to the Object mmo.addRecord(); // Populate the Record // Save the Record mmo.saveRecords(); // Destroy the Object to free up resources mmo.destroy(); } }
```

```java
package com.custom; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { try { // Validate user is licensed for Cash Advice (MT900 / MT910) message type OLF_RETURN_CODE retval = MTSMessage.amILicensedForMessageType(MTS_MSG_TYPE_ENUM.MTS_MSG_TYPE_CASH_ADVICE.toInt()); if(retval == OLF_RETURN_SUCCEED) { OConsole.oprint("User is licensed for MT900/910"); } } catch(OException oex) { OConsole.oprint("User is not licensed for MT900/910. Reason : " + oex.getMessage()); } } }
```

## Provenance

Embedded pages: `MTSMessage.html`, `MTSMessage_1.html`
