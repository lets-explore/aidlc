# SysAudit

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class SysAudit extends java.lang.Object`

New System Audit Logs Class

## Constructors

### `SysAudit`

```java
public SysAudit()
```

No description documented.

## Methods

### `addUniqIdToTbl`

```java
public static int addUniqIdToTbl( Table inst_ids, long id) throws OException
```

Adds SysAudit Log Unique_Id to Instance_id table. This Unique Id must be a 64 bit integer. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- inst_ids - Table of SysAudit Log Unique_id corresponding to each unique entry in sysaudit_activity_log. It must contain a 64-bit int column "id_number". Use SysAudit.createUniqIdTbl to create this table.
- id - Unique Id corresponding to an unique entry in SysAudit Logs. This must be an olf 64bit integer.

**Returns:** Returns OLF_RETURN_SUCCEED on success and OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_AddUniqIdToTbl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public class void execute(IContainerContext context) { Table ids_tbl = SysAudit.createUniqIdTbl(); if(ids_tbl) { SysAudit.addUniqIdToTbl(ids_tbl, id); ids_tbl.viewTable(); ids_tbl.destroy(); } } }

### `createUniqIdTbl`

```java
public static Table createUniqIdTbl() throws OException
```

Creates a Table Ptr with a "id_number" 64-integer column. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Returns a valid TablePtr on success and NULL on failure

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_CreateUniqIdTbl

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ids = null; ids = SysAudit.createUniqIdTbl(); if(ids) { ids.viewTable(); ids.destroy(); } } }

### `tableQueryInsert`

```java
public static int tableQueryInsert( Table ids_tbl) throws OException
```

Takes a Table of Unique Ids in SysAudit_activity_logs table as argument. Inserts these unique_ids in query_result64_saudit table and returns the Query ID corresponding to these entries MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- ids_tbl - A valid TablePtr containing "id_number" 64 bit integer column. This column must contain the unique ids to be inserted in query_result64_saudit.

**Returns:** returns a valid Query Id on success and OLF_RETURN_APP_FAILURE on failure.

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_TableQueryInsert

**Example:** public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ids = null; long id = 22337; ids = SysAudit.createUniqIdTbl(); if(ids != null) { SysAudit.addUniqIdToTbl(ids, id); query_id = SysAudit.tableQueryInsert(ids); if(query_id > 0) SysAudit.purgeByQid(query_id); ids.destroy(); } } }

### `purgeByQid`

```java
public static int purgeByQid(int qid) throws OException
```

Deletes sysaudit_activity_log entries based on Query Id (qid) passed in. The query id must correspond to 'query_result64_saudit' table.This function will also delete details associated in the child tables(details) and blob , if specified in purge_details_proc MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- qid - Query Id in query_result64_saudit specifying id_numbers to purge from sysaudit_activity_log

**Returns:** returns OLF_RETURN_SUCCEED on success and returns an OLF error on failure - OLF_RETURN_APP_FAILURE

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_PurgeByQid

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id = 0, retval = OLF_RETURN_SUCCEED; long id = 21277; Table ids_tbl = SysAudit.createUniqIdTbl(); SysAudit.addUniqIdToTbl(ids_tbl, id); //Insert id_number which needs to be purged from syaudit logs in query_result64_saudit //query_id = SysAudit.tableQueryInsert(ids, "id_number", "query_result64_saudit"); query_id = SysAudit.tableQueryInsert(ids_tbl); if(query_id > 0) retval = SysAudit.purgeByQid(query_id); } }

### `UpdateAuditRecord`

```java
public static OLF_RETURN_CODE UpdateAuditRecord(long systemAuditId, SYSAUDIT_STATUS_TYPES statusId) throws OException
```

Updates an existing log record from external plugin. MINIMUM_SYSTEM_VERSION: V16R0 SECURITY: Security Privilege 76924 (Allow External System Audit) is required for this method to run.

**Parameters**
- systemAuditId - Unique Identifier of an existing SysAudit Log
- statusId - Status to be updated on existing log

**Returns:** OLF_RETURN_SUCCEED on success and a value less 0 on failure

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_UpdateAuditRecord

**Example:** package com.customer.sysaudittest2; import com.olf.openjvs.enums.*; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.SysAudit; public class SysAuditTest2Script implements IScript { public void execute(IContainerContext context) throws OException { try { //Creating a new Log long id = SysAudit.createAuditRecord("This is a test log",SYSAUDIT_STATUS_TYPES.SA_STAT_SUCCESS); if(id > 0) OConsole.print("Success:Created a new AuditLog"); //adding delay for few seconds Thread.sleep(5000); //Updating the Log Record Created above OLF_RETURN_CODE retval = SysAudit.updateAuditRecord(id,SYSAUDIT_STATUS_TYPES.SA_STAT_FAILURE); if(retval == OLF_RETURN_STATUS.OLF_RETURN_SUCCEED) OConsole.print("Success:updated AuditLog"); } catch (Exception e) { OConsole.print(e.getMessage()); } } }

### `CreateAuditRecord`

```java
public static long CreateAuditRecord(java.lang.String logDesc, SYSAUDIT_STATUS_TYPES activityStatus) throws OException
```

A Method to create Systme Audit Logs from External Pluggins. MINIMUM_SYSTEM_VERSION: V16R0 SECURITY: Security Privilege 76924 (Allow External System Audit) is required for this method to run.

**Parameters**
- logDesc - Log Description to be logged into System Audit Log Records
- activityStatus - Status for the the Log

**Returns:** A value >0 on Success and >1 on failure

**Throws**
- OException

**AvsFunction:** script_SYSAUDIT_CreateAuditRecord

**Example:** package com.customer.sysaudittest2; import com.olf.openjvs.enums.*; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.SysAudit; public class SysAuditTest2Script implements IScript { public void execute(IContainerContext context) throws OException { try { //Creating a new Log long id = SysAudit.createAuditRecord("This is a test log",SYSAUDIT_STATUS_TYPES.SA_STAT_SUCCESS); if(id > 0) OConsole.print("Success:Created a new AuditLog"); //adding delay for few seconds Thread.sleep(5000); //Updating the Log Record Created above OLF_RETURN_CODE retval = SysAudit.updateAuditRecord(id,SYSAUDIT_STATUS_TYPES.SA_STAT_FAILURE); if(retval == OLF_RETURN_STATUS.OLF_RETURN_SUCCEED) OConsole.print("Success:updated AuditLog"); } catch (Exception e) { OConsole.print(e.getMessage()); } } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public class void execute(IContainerContext context) { Table ids_tbl = SysAudit.createUniqIdTbl(); if(ids_tbl) { SysAudit.addUniqIdToTbl(ids_tbl, id); ids_tbl.viewTable(); ids_tbl.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ids = null; ids = SysAudit.createUniqIdTbl(); if(ids) { ids.viewTable(); ids.destroy(); } } }
```

```java
public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table ids = null; long id = 22337; ids = SysAudit.createUniqIdTbl(); if(ids != null) { SysAudit.addUniqIdToTbl(ids, id); query_id = SysAudit.tableQueryInsert(ids); if(query_id > 0) SysAudit.purgeByQid(query_id); ids.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int query_id = 0, retval = OLF_RETURN_SUCCEED; long id = 21277; Table ids_tbl = SysAudit.createUniqIdTbl(); SysAudit.addUniqIdToTbl(ids_tbl, id); //Insert id_number which needs to be purged from syaudit logs in query_result64_saudit //query_id = SysAudit.tableQueryInsert(ids, "id_number", "query_result64_saudit"); query_id = SysAudit.tableQueryInsert(ids_tbl); if(query_id > 0) retval = SysAudit.purgeByQid(query_id); } }
```

```java
package com.customer.sysaudittest2; import com.olf.openjvs.enums.*; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.SysAudit; public class SysAuditTest2Script implements IScript { public void execute(IContainerContext context) throws OException { try { //Creating a new Log long id = SysAudit.createAuditRecord("This is a test log",SYSAUDIT_STATUS_TYPES.SA_STAT_SUCCESS); if(id > 0) OConsole.print("Success:Created a new AuditLog"); //adding delay for few seconds Thread.sleep(5000); //Updating the Log Record Created above OLF_RETURN_CODE retval = SysAudit.updateAuditRecord(id,SYSAUDIT_STATUS_TYPES.SA_STAT_FAILURE); if(retval == OLF_RETURN_STATUS.OLF_RETURN_SUCCEED) OConsole.print("Success:updated AuditLog"); } catch (Exception e) { OConsole.print(e.getMessage()); } } }
```

## Provenance

Embedded pages: `SysAudit.html`, `SysAudit_1.html`
