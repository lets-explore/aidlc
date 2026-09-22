# DocumentAuthorization

**Package:** `com.olf.openjvs.paymentauth`  
**Kind:** class  
**Declaration:** `public class DocumentAuthorization extends java.lang.Object`

This class provides APIs to Authorize or Reject Document Authorizations

## Constructors

### `DocumentAuthorization`

```java
public DocumentAuthorization()
```

No description documented.

## Methods

### `authorizeDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE authorizeDocument(int document_num, long dpa_workflow_id) throws com.olf.openjvs.OException
```

No description documented.

**Throws**
- com.olf.openjvs.OException

### `authorizeDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE authorizeDocument(int document_num, long dpa_workflow_id, java.lang.String dpa_reason_text) throws com.olf.openjvs.OException
```

This method authorizes the document specifed. ASSOCIATED_GUI_PROCESS: Document Authorization MINIMUM_SYSTEM_VERSION: V19 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- dpa_workflow_id - TPM Workflow ID
- dpa_reason_text - Authorization Reason Text

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_DpaAuthorizeDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class DocumentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; long dpa_workflow_id; String dpa_reason_text; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_reason_text = "The payment amount is alright."; DocumentAuthorization.authorizeDocument(document_num, dpa_workflow_id, dpa_reason_text); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

### `rejectDocument`

```java
public static com.olf.openjvs.enums.OLF_RETURN_CODE rejectDocument(int document_num, long dpa_workflow_id, DPA_REASON_ENUM dpa_reason_id, java.lang.String dpa_reason_text) throws com.olf.openjvs.OException
```

This method rejects the document specifed. ASSOCIATED_GUI_PROCESS: Document Authorization MINIMUM_SYSTEM_VERSION: V19 SECURITY: 1000411

**Parameters**
- document_num - Document Number
- dpa_workflow_id - TPM Workflow ID
- dpa_reason_id - Authorization Reason ID
- dpa_reason_text - Authorization Reason Text

**Returns:** OLF_RETURN_SUCCEED on success. Throws OException in case of failure.

**Throws**
- com.olf.openjvs.OException - OException, due to invalid security, invalid document or version number, or duplicate status.

**AvsFunction:** SCRIPT_DpaRejectDocument

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; long dpa_workflow_id; DPA_REASON_ENUM dpa_reason_id; String dpa_reason_text; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_reason_id = (DPA_REASON_ENUM)argt.getInt("dpa_reason_id", 1); //DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO dpa_reason_text = "Missing the account number."; DocumentAuthorization.rejectDocument(document_num, dpa_workflow_id, dpa_reason_id, dpa_reason_text); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class DocumentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; long dpa_workflow_id; String dpa_reason_text; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_reason_text = "The payment amount is alright."; DocumentAuthorization.authorizeDocument(document_num, dpa_workflow_id, dpa_reason_text); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.paymentauth.*; import com.olf.openjvs.enums.paymentauth.*; public class PaymentAuthorizationPluginEx implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); int document_num; long dpa_workflow_id; DPA_REASON_ENUM dpa_reason_id; String dpa_reason_text; try { // Check for Valid Table if((Table.isTableValid(argt) == 0) || (argt.getNumRows() != 1)) { throw new OException("Invalid argt"); } document_num = argt.getInt("document_num", 1); if(document_num < 1) { throw new OException("Invalid document_num"); } dpa_workflow_id = argt.getInt64("dpa_workflow_id", 1); if(dpa_workflow_id < 1) { throw new OException("Invalid dpa_workflow_id"); } dpa_reason_id = (DPA_REASON_ENUM)argt.getInt("dpa_reason_id", 1); //DPA_REASON_ENUM.DPA_REASON_MISSING_ACCOUNT_INFO dpa_reason_text = "Missing the account number."; DocumentAuthorization.rejectDocument(document_num, dpa_workflow_id, dpa_reason_id, dpa_reason_text); } catch (OException e) { OConsole.oprint("Error: " + e.getMessage()); } } }
```

## Provenance

Embedded pages: `DocumentAuthorization.html`, `DocumentAuthorization_1.html`
