# CorporateActionMessage

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class CorporateActionMessage extends OIntPtr`

This class contains methods pertaining to Corporate Action Messages.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static CorporateActionMessage wrapCPtr(long cPtr, boolean ownPtr)
```

No description documented.

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(int field, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function sets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - The enumeration for the CORPF field to be set.
- edit_string - The character string with which to set the value of the CORPF field.
- seq_num_1 - Indicates what type of CORPF field is being set.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(java.lang.String field_name, java.lang.String edit_string, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field_name -
- edit_string -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(java.lang.String field_name, java.lang.String edit_string, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field_name -
- edit_string -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(java.lang.String field_name, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field_name -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(java.lang.String field_name, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field_name -
- edit_string -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setField`

```java
public int setField(java.lang.String field_name, java.lang.String edit_string, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function sets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field_name - The name for the CORPF field to be set.
- edit_string - The character string with which to set the value of the CORPF field.
- seq_num_1 - Indicates what type of CORPF field is being set.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** One (1) on success, or zero (0) on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_SetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - The enumeration for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The string value of the indicated CORPF field, or NULL on error.

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetField

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(java.lang.String field_name, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(java.lang.String field_name, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getField`

```java
public java.lang.String getField(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field_name - The name for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The string value of the indicated CORPF field, or NULL on error.

**Throws**
- OException

**AvsFunction:** SCRIPT_CORPF_GetFieldByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0); deal_num = corp_action_msg.getFieldInt("Deal Num", 0); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - The enumeration for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The value of the indicated CORPF field converted to an integer value, or 0 (zero) on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(java.lang.String field_name, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldIntByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0); deal_num = corp_action_msg.getFieldInt("Deal Num", 0); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(java.lang.String field_name, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldIntByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldIntByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldIntByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldInt`

```java
public int getFieldInt(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field_name - The name for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The value of the indicated CORPF field converted to an integer value, or 0 (zero) on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldIntByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - The enumeration for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The value of the indicated CORPF field converted to a double value, or 0 (zero) on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDouble

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(java.lang.String field_name, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDoubleByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(java.lang.String field_name, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDoubleByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDoubleByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDoubleByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDouble`

```java
public double getFieldDouble(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field_name - The name for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The value of the indicated CORPF field converted to a double value, or 0 (zero) on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDoubleByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(int field, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(int field, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(int field, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(int field, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field - The enumeration for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** A date/time pointer set to the date/time value, or a NULL_DATE_TIME pointer on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTime

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(java.lang.String field_name, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTimeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(java.lang.String field_name, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTimeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTimeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- field_name -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTimeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getFieldDateTime`

```java
public ODateTime getFieldDateTime(java.lang.String field_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the value of the specified CORPF field. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- field_name - The name for the CORPF field to get.
- seq_num_1 - Indicates what type of CORPF field to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** A date/time pointer set to the date/time value, or a NULL_DATE_TIME pointer on error.

**Throws**
- OException

**AvsFunction:** CORPF_GetFieldDateTimeByName

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `destroy`

```java
public void destroy()
```

Frees memory allocated to the specified CORP_ACTION_MSG_PTR. MINIMUM_SYSTEM_VERSION: V91R2

**AvsFunction:** CORPF_Destroy

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `insertByStatus`

```java
public int insertByStatus(int corp_action_status) throws OException
```

For the given status, this functions inserts/updates the specified corporate action to the database. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- corp_action_status - The enumeration of the corporate action status.

**Returns:** One (1) on success, zero (0) on failure.

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** CORPF_InsertByStatus

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `incrementalSave`

```java
public int incrementalSave() throws OException
```

This functions updates the specified corporate action to the database. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** One (1) on success, zero (0) on failure.

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** CORPF_IncrementalSave

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(20001); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); corp_action_msg.incrementalSave(); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `updatePartyReference`

```java
public int updatePartyReference(int query_id) throws OException
```

No description documented.

**Parameters**
- query_id -

**Throws**
- OException

**AvsFunction:** CORPF_UpdatePartyReference

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `updatePartyReference`

```java
public int updatePartyReference(int query_id, int full_transaction_insert) throws OException
```

Updates party reference info for all transactions that are processed for a specific corporate action event either incremental or full amedment. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- query_id - The query id number.
- full_transaction_insert - (default = 0) Update the trades either incremental or full amendment.

**Returns:** OLF_RETURN_SUCCED (1) on success, or OLF_RETURN_APP_FAILURE (-12) on failure.

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** CORPF_UpdatePartyReference

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `exportToTable`

```java
public Table exportToTable() throws OException
```

This function will create a table containing the contents of the CORP_ACTION_MSG_PTR. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** TablePtr on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** CORPF_ExportToTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `groupAdd`

```java
public int groupAdd(int group, int action, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- group -
- action -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupAdd`

```java
public int groupAdd(int group, int action, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- group -
- action -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupAdd`

```java
public int groupAdd(int group, int action, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- group -
- action -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupAdd`

```java
public int groupAdd(int group, int action, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- group -
- action -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupAdd`

```java
public int groupAdd(int group, int action, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function performs an action on the specified CORPF group. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- group - The enumeration for the CORPF group.
- action - The enumeration for the TRANF action.
- seq_num_1 - Indicates which CORPF group is to be changed.
- seq_num_2 - optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** OLF_RETURN_SUCCEED(1) on success, or OLF_RETURN_APP_FAILURE(-12) on failure.

**Throws**
- OException

**AvsFunction:** CORPF_GroupAdd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupLength`

```java
public int groupLength(int group, int seq_num_1) throws OException
```

No description documented.

**Parameters**
- group -
- seq_num_1 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupLength

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupLength`

```java
public int groupLength(int group, int seq_num_1, int seq_num_2) throws OException
```

No description documented.

**Parameters**
- group -
- seq_num_1 -
- seq_num_2 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupLength

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupLength`

```java
public int groupLength(int group, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

No description documented.

**Parameters**
- group -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupLength

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupLength`

```java
public int groupLength(int group, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

No description documented.

**Parameters**
- group -
- seq_num_1 -
- seq_num_2 -
- seq_num_3 -
- seq_num_4 -

**Throws**
- OException

**AvsFunction:** CORPF_GroupLength

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `groupLength`

```java
public int groupLength(int group, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4, int seq_num_5) throws OException
```

For the given CORP_ACTION_MSG_PTR and for the indicated seq_num qualifiers, this function gets the length of the specified CORPF group. The seq_num qualifiers are not applicable to all CORPF fields. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- group - The enumeration for the CORPF group.
- seq_num_1 - Indicates what type of CORPF group length to get.
- seq_num_2 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_1 qualifier.
- seq_num_3 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_2 qualifier.
- seq_num_4 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_3 qualifier.
- seq_num_5 - (optional, default=-1) These are CORPF fields that may have more than one value for a given seq_num_4 qualifier.

**Returns:** The length value of the indicated CORPF group.

**Throws**
- OException

**AvsFunction:** CORPF_GroupLength

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }

### `insertAuditRecord`

```java
public int insertAuditRecord(int corpf_sn1) throws OException
```

This method allows the user to save or update a corporate action message auditing record to the database. PREREQUISITES: The corporate action message must be valid and must already be saved in the database MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- corpf_sn1 -

**Returns:** OLF_RETURN_SUCCEED(1) on success, or OLF_RETURN_APP_FAILURE(-12) on failure.

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** CORPF_InsertAuditRecord

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CorporateActions implements IScript { public void execute(IContainerContext context) throws OException { int seqNum, transactionNum = 35467; CorporateActionMessage corp_action_msg = null; Table tCorpAction; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } // add an auditing record for a transaction 35467 seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), "Transaction", seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(transactionNum), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(transactionNum), seqNum); // save the message to the database... corp_action_msg.insertAuditRecord(seqNum); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `retrieve`

```java
public static CorporateActionMessage retrieve(int corp_action_id) throws OException
```

For the given corp_action_id, this functions get the CORP_ACTION_MSG_PTR. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- corp_action_id - The corp_action_id of the corporate action message.

**Returns:** CORP_ACTION_MSG_PTR on sucess, or NULL on failure.

**Throws**
- OException - An OException is thrown on failure.

**AvsFunction:** CORPF_Retrieve

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `create`

```java
public static CorporateActionMessage create(int corp_action_type) throws OException
```

For the given corporate action type, this functions creates a CORP_ACTION_MSG_PTR. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- corp_action_type - The enumeration of the corporate action type to create.

**Returns:** CORP_ACTION_MSG_PTR on sucess, or NULL on failure.

**Throws**
- OException

**AvsFunction:** CORPF_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getCorpActionMsgPtr`

```java
public static CorporateActionMessage getCorpActionMsgPtr( Table table, int col, int row) throws OException
```

This function returns the CORP_ACTION_MSG pointer residing in the source table at the indicated column and row. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- table - Source table.
- col - Source table column number.
- row - Source table row number.

**Returns:** CORP_ACTION_MSG_PTR on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** CORPF_GetCorpActionMsgPtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, 1, i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `getCorpActionMsgPtr`

```java
public static CorporateActionMessage getCorpActionMsgPtr( Table table, java.lang.String col, int row) throws OException
```

This function returns the CORP_ACTION_MSG pointer residing in the source table at the indicated column and row. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- table - Source table.
- col - Source table column name.
- row - Source table row number.

**Returns:** CORP_ACTION_MSG_PTR on success, NULL on failure.

**Throws**
- OException

**AvsFunction:** CORPF_GetCorpActionMsgPtrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if(tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if(iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setCorpActionMsgPtr`

```java
public static void setCorpActionMsgPtr( Table table, int col, int row, CorporateActionMessage corp_action_msg) throws OException
```

This function sets the CORP_ACTION_MSG pointer in the destination table at the indicated column and row. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- table - Destination table.
- col - Destination table column number.
- row - Destination table row number.
- corp_action_msg - The pointer to set in the destination table.

**Throws**
- OException

**AvsFunction:** CORPF_SetCorpActionMsgPtr

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, 1, 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

### `setCorpActionMsgPtr`

```java
public static void setCorpActionMsgPtr( Table table, java.lang.String col, int row, CorporateActionMessage corp_action_msg) throws OException
```

This function sets the CORP_ACTION_MSG pointer in the destination table at the indicated column and row. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- table - Destination table.
- col - Destination table column name.
- row - Destination table row number.
- corp_action_msg - The pointer to set in the destination table.

**Throws**
- OException

**AvsFunction:** CORPF_SetCorpActionMsgPtrN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0, -1, -1, -1, -1); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0, -1, -1, -1, -1); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0); security_type = corp_action_msg.getField("Event Security ID Type", 0); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table tCorpAction; String dividend_type, security_type; ODateTime record_date, ex_date; double base_quantity, declared_rate; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } dividend_type = corp_action_msg.getField(CORPF_FIELD.CORPF_DIVIDEND_TYPE.toInt(), 0, -1, -1, -1, -1); security_type = corp_action_msg.getField("Event Security ID Type", 0, -1, -1, -1, -1); record_date = corp_action_msg.getFieldDateTime(CORPF_FIELD.CORPF_RECORD_DATE.toInt(), 0, -1, -1, -1, -1); ex_date = corp_action_msg.getFieldDateTime("Ex Date", 0, -1, -1, -1, -1); base_quantity = corp_action_msg.getFieldDouble(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), 0, -1, -1, -1, -1); declared_rate = corp_action_msg.getFieldDouble("Declared Rate", 0, -1, -1, -1, -1); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0); deal_num = corp_action_msg.getFieldInt("Deal Num", 0); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg = null; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(20001); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); corp_action_msg.incrementalSave(); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; int seqNum, eventSourceType = 0, eventSourceId = 0, previousSourceId = 0; Table argt = context.getArgumentsTable(); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1, -1); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), Integer.toString(eventSourceType), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(eventSourceId), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(previousSourceId), seqNum); CorporateActionMessage.setCorpActionMsgPtr(argt, "msg_ptr", 1, corp_action_msg); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CorporateActions implements IScript { public void execute(IContainerContext context) throws OException { int seqNum, transactionNum = 35467; CorporateActionMessage corp_action_msg = null; Table tCorpAction; OConsole.oprint("\nStart of CORPF_Example script."); try { corp_action_msg = CorporateActionMessage.retrieve(21547); } catch (OException exception){ OConsole.oprint("Failed to retrieve corporate action message."); Util.exitFail(); } // add an auditing record for a transaction 35467 seqNum = corp_action_msg.groupLength(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), 0); corp_action_msg.groupAdd(CORPF_GROUP.CORPF_GROUP_CORP_ACTION_AUDIT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_TYPE.toInt(), "Transaction", seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_EVENT_SOURCE_ID.toInt(), Integer.toString(transactionNum), seqNum); corp_action_msg.setField(CORPF_FIELD.CORPF_AUDIT_PREVIOUS_SOURCE_ID.toInt(), Integer.toString(transactionNum), seqNum); // save the message to the database... corp_action_msg.insertAuditRecord(seqNum); tCorpAction = corp_action_msg.exportToTable(); tCorpAction.viewTable(); corp_action_msg.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, 1, i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if (tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if (iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table argt = context.getArgumentsTable(); // Set flag for credit check int RUN_CREDIT_CHECK = 0; // will not run credit check when set to 0 CorporateActionMessage corp_action_msg; Table tOutput; String sSQL, sWhere = ""; int old_ibu, old_xbu, old_ile, old_xle, new_ibu, new_xbu, new_ile, new_xle, deal_num, iQueryId, iRetVal, status, num_rows; OConsole.oprint("\nStart of CORPF_Example script."); tOutput = Table.tableNew(); num_rows = argt.getNumRows(); for (int i = 1; i <= num_rows; i ++){ corp_action_msg = CorporateActionMessage.getCorpActionMsgPtr(argt, "msg_ptr", i); status = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_ACTION_STATUS.toInt(), 0); if (status != CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()){ corp_action_msg.destroy(); continue; } old_ibu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_xbu = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_BUSINESS_UNIT.toInt(), 0, -1, -1, -1, -1); old_ile = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_INTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); old_xle = corp_action_msg.getFieldInt(CORPF_FIELD.CORPF_EXTERNAL_LEGAL_ENTITY.toInt(), 0, -1, -1, -1, -1); new_ibu = corp_action_msg.getFieldInt("New Internal Business Unit", 0, -1, -1, -1, -1); new_xbu = corp_action_msg.getFieldInt("New Internal Legal Entity", 0, -1, -1, -1, -1); new_ile = corp_action_msg.getFieldInt("New External Business Unit", 0, -1, -1, -1, -1); new_xle = corp_action_msg.getFieldInt("New External Legal Entity", 0, -1, -1, -1, -1); deal_num = corp_action_msg.getFieldInt("Deal Num", 0, -1, -1, -1, -1); if (deal_num > 0){ sSQL = "select tran_num" + " from ab_tran ab" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and deal_tracking_num = " + deal_num + " and tran_num not in (select old from tran_processing)"; } else { // Check existing and new party sSQL = "select tran_num" + " from ab_tran" + " where tran_status in (2,3,7, 18, 19, 26, 27, 28, 29, 30, 31, 34)" + " and trade_flag = 1" + " and tran_num not in (select old from tran_processing)"; // internal bunit if (old_ibu > 0 && new_ibu > 0){ sWhere = " and internal_bunit = " + old_ibu; } // external bunit if (old_xbu > 0 && new_xbu > 0){ sWhere += " and external_bunit = " + old_xbu; } // internal lentity if (old_ile > 0 && new_ile > 0){ sWhere += " and internal_lentity = " + old_ile; } // external lentity if (old_xle > 0 && new_xle > 0){ sWhere += " and external_lentity = " + old_xle; } sSQL += sWhere; } tOutput.clearRows(); try { DBaseTable.execISql(tOutput, sSQL); } catch (OException exception){ OConsole.oprint("ExecISql failed."); tOutput.destroy(); Util.exitFail(); } if(tOutput.getNumRows() > 0){ if (RUN_CREDIT_CHECK == 0){ Credit.suspendMonitoring(); } try { iQueryId = Query.tableQueryInsert(tOutput, "tran_num"); } catch (OException exception){ OConsole.oprint("Table query insert failed."); tOutput.destroy(); Util.exitFail(); } iRetVal = corp_action_msg.updatePartyReference(iQueryId, 0); if(iRetVal != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ OConsole.oprint("\nMerger Reference Update Process Failed - UpdatePartyRef Function Did Not Run - Call Openlink Technical Support."); } if (RUN_CREDIT_CHECK == 0){ Credit.resumeMonitoring(); } Query.clear(iQueryId); } else { OConsole.oprint("\nNo deals exist to process."); } corp_action_msg.destroy(); } tOutput.destroy(); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { CorporateActionMessage corp_action_msg; Table argt = context.getArgumentsTable(); OConsole.oprint("\nStart of CORPF_Example script."); corp_action_msg = CorporateActionMessage.create(CORP_ACTION_EVENT_TYPE_ENUM.CORP_ACTION_EVENT_TYPE_CASH_DIVIDEND.toInt()); corp_action_msg.setField("Process Type", "Mandatory", 0); corp_action_msg.setField("Declaration Date", "10-Aug-2009", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_EVENT_SECURITY_ID.toInt(), "34445551", 0); corp_action_msg.setField(CORPF_FIELD.CORPF_BASE_QUANTITY.toInt(), "2.2000", 0); try { corp_action_msg.insertByStatus(CORP_ACTION_STATUS_ENUM.CORP_ACTION_STATUS_VALIDATED.toInt()); } catch (OException exception){ OConsole.oprint("Insert by status failed."); Util.exitFail(); } CorporateActionMessage.setCorpActionMsgPtr(argt, 1, 1, corp_action_msg); OConsole.oprint("\nEnd of CORPF_Example script."); } }
```

## Provenance

Embedded pages: `CorporateActionMessage.html`, `CorporateActionMessage_1.html`
