# PaymentAuth

**Package:** `com.olf.openjvs.paymentauth`  
**Kind:** class  
**Declaration:** `public class PaymentAuth extends com.olf.openjvs.OIntPtr implements java.lang.AutoCloseable`

This class provides access to Payment Authorization functionality

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static PaymentAuth wrapCPtr(long cPtr, boolean ownPtr)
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

### `addRecord`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE addRecord(int RuleTypeId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `clear`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE clear() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `runRules`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE runRules() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `debug`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE debug() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getRuleAuthType`

```java
public int getRuleAuthType() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getRule`

```java
public int getRule() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getReason`

```java
public int getReason() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getReasonText`

```java
public java.lang.String getReasonText() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getNextDocumentStatus`

```java
public int getNextDocumentStatus() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `getBlockWorkflowFlag`

```java
public int getBlockWorkflowFlag() throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setAmount`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setAmount(double doubleValue, int currencyValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setValue`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setValue(double doubleValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setCurrency`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setCurrency(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInternalAccount`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInternalAccount(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setExternalAccount`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setExternalAccount(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setToolset`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setToolset(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInstrumentType`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInstrumentType(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInternalPortfolio`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInternalPortfolio(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInternalBusinessUnit`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInternalBusinessUnit(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInternalLegalEntity`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInternalLegalEntity(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setExternalBusinessUnit`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setExternalBusinessUnit(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setExternalLegalEntity`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setExternalLegalEntity(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInternalSettlementInstruction`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInternalSettlementInstruction(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setExternalSettlementInstruction`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setExternalSettlementInstruction(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDealTrackingNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDealTrackingNumber(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setTransactionNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setTransactionNumber(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setInstrumentNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setInstrumentNumber(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setEventTrackingNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setEventTrackingNumber(long IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setEventNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setEventNumber(long IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setTransactionReference`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setTransactionReference(java.lang.String StringValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setReference1`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReference1(java.lang.String StringValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setReference2`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReference2(java.lang.String StringValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setReference3`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setReference3(java.lang.String StringValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setPreAuthorizedFlag`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setPreAuthorizedFlag(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setIntraCompanyFlag`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setIntraCompanyFlag(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setCflowTypeId`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setCflowTypeId(int IntegerValue, int EventNum) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentDefinition`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentDefinition(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentTemplate`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentTemplate(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentType`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentType(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentStatus(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentAuthorizationFlag`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentAuthorizationFlag(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentExternalReference`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentExternalReference(java.lang.String StringValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocument`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocument(int DocumentNumber, int DocumentVersion) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentNumber`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentNumber(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setDocumentVersion`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setDocumentVersion(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setTpmDefinition`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setTpmDefinition(int IntegerValue) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setMoveToDocumentStatus`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setMoveToDocumentStatus(int MoveToAuthorizedStatus, int MoveToRejectStatus, int MoveToNotApplicableStatus, int MoveToErrorStatus) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `setEventData`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE setEventData(com.olf.openjvs.Table EventDataTable) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `fillFromDocumentData`

```java
public com.olf.openjvs.enums.OLF_RETURN_CODE fillFromDocumentData(int doc_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `dpaDummy`

```java
public static int dpaDummy() throws com.olf.openjvs.OException
```

Dummy MINIMUM_SYSTEM_VERSION: V16

**Returns:** This function will return an OLF_RETURN_CODE OLF_RETURN_CODE.OLF_RETURN_SUCCEED [1] on success OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE [-12] on failure

**Throws**
- com.olf.openjvs.OException - An OException will be thrown in the following circumstances: Security setting

**AvsFunction:** DpaDummyTestApi

### `authorizeDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE authorizeDocument(int document_num, int doc_version, DPA_REASON_ENUM dpa_reason_id, java.lang.String dpa_reason_text, long dpa_workflow_id, int dpa_rule_id, int dpa_group_id, int user_id) throws com.olf.openjvs.OException
```

This method adds an Authorization record for the specified document number and version into the database table stldoc_output_auth. It also generates an optional system activity audit record. This method can be called only once per document number, version, and user. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- doc_version - Document Version
- dpa_reason_id - Authorization Reason ID
- dpa_reason_text - Authorization Reason Text
- dpa_workflow_id - TPM Workflow ID
- dpa_rule_id - Authorization Rule ID
- dpa_group_id - Authorization Group ID
- user_id - User ID

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_PaymentAuthorization_AuthorizeDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `rejectDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE rejectDocument(int document_num, int doc_version, DPA_REASON_ENUM dpa_reason_id, java.lang.String dpa_reason_text, long dpa_workflow_id, int dpa_rule_id, int dpa_group_id, int user_id) throws com.olf.openjvs.OException
```

This method adds a Rejection record for the specified document number and version into the database table stldoc_output_auth. It also generates an optional system activity audit record. This method can be called only once per document number, version, and user. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- doc_version - Document Version
- dpa_reason_id - Authorization Reason ID
- dpa_reason_text - Authorization Reason Text
- dpa_workflow_id - TPM Workflow ID
- dpa_rule_id - Authorization Rule ID
- dpa_group_id - Authorization Group ID

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_PaymentAuthorization_RejectDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `autoAuthorizeDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE autoAuthorizeDocument(int document_num, int doc_version, int dpa_rule_id) throws com.olf.openjvs.OException
```

This method adds an Auto-Authorization record for the specified document number and version into the database table stldoc_output_auth. It also generates an optional system activity audit record. This method can be called only once per document number, version, and user. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- doc_version - Document Version
- dpa_rule_id - Authorization Rule ID

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_PaymentAuthorization_AutoAuthorizeDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `autoRejectDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE autoRejectDocument(int document_num, int doc_version, int dpa_rule_id) throws com.olf.openjvs.OException
```

This method adds an Auto-Rejection record for the specified document number and version into the database table stldoc_output_auth. It also generates an optional system activity audit record. This method can be called only once per document number, version, and user. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- doc_version - Document Version
- dpa_rule_id - Authorization Rule ID

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_PaymentAuthorization_AutoRejectDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `overrideAndAuthorizeDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE overrideAndAuthorizeDocument(int document_num, int doc_version, java.lang.String dpa_reason_text, long dpa_workflow_id, int dpa_rule_id, int dpa_group_id, int user_id) throws com.olf.openjvs.OException
```

This method adds an Override-Authorization record for the specified document number and version into the database table stldoc_output_auth. It also generates an optional system activity audit record. This method can be called only once per document number, version, and user. MINIMUM_SYSTEM_VERSION: V17 SECURITY: 1000412

**Parameters**
- document_num - Document Number
- doc_version - Document Version
- dpa_reason_text -
- dpa_workflow_id - TPM Workflow ID
- dpa_rule_id - Authorization Rule ID
- dpa_group_id - Authorization Group ID

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_PaymentAuthorization_OverrideAndAuthorizeDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `createNew`

```java
public static PaymentAuth createNew(int RuleTypeId) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `destroy`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE destroy( PaymentAuth dpaObject)
```

No description documented.

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; int doc_version; int dpa_reason_id; long dpa_workflow_id; int dpa_rule_id; int dpa_group_id; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } doc_version = argt.getInt("doc_version", 1); if(doc_version < 1) { throw new OException("Invalid doc_version"); } dpa_reason_id = argt.getInt("dpa_reason_id", 1); if(dpa_reason_id < 1) { throw new OException("Invalid dpa_reason_id"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_rule_id = argt.getInt("dpa_rule_id", 1); if(dpa_rule_id < 1) { throw new OException("Invalid dpa_rule_id"); } dpa_group_id = argt.getInt("dpa_group_id", 1); if(dpa_group_id < 0) { throw new OException("Invalid dpa_group_id"); } // each method may be called only once for a given document number, version, and user. Subsequent calls with same parameters will throw an OException. PaymentAuth.authorizeDocument(document_num, doc_version, dpa_reason_id, "The payment amount is alright.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.rejectDocument(document_num, doc_version, DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO, "Missing the account number.", dpa_workflow_id, dpa_rule_id, dpa_group_id); PaymentAuth.autoAuthorizeDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.autoRejectDocument(document_num, doc_version, dpa_rule_id); PaymentAuth.overrideAndAuthorizeDocument(document_num, doc_version, "I provided the missing information.", dpa_workflow_id, dpa_rule_id, dpa_group_id); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `PaymentAuth.html`, `PaymentAuth_1.html`
