# BulkNomManager

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class BulkNomManager extends OIntPtr implements java.lang.AutoCloseable`

Manages nominations, and transactions to allow synchronized changes to various fields and groups.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static BulkNomManager wrapCPtr(long cPtr, boolean ownPtr)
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

### `loadNominationsByQueryId`

```java
public int loadNominationsByQueryId(int query_id) throws OException
```

This function can only be used in owned mode. All nominations represented by the query id will be loaded into the BulkNomManager. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- query_id - query id

**Returns:** Returns OLF_RETURN_SUCCESS when able to load, or an error code, and throws OException, when not allowed to load, or when the loading attempt fails.

**Throws**
- OException - OException when cannot load nominations

**AvsFunction:** SCRIPT_BulkNom_Manager_LoadNominationsByQueryId

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; Transaction tran = bulk.getReceiptTransaction( 20976 ) ; } }

### `save`

```java
public int save() throws OException
```

Save the changes owned by the BulkNomManager This function can only be used when BulkNomManager is used in the owned mode. Otherwise ,the save will be done by the core system. MINIMUM_SYSTEM_VERSION: V10

**Returns:** Returns an OLF return code, throws OException with detailed explanation in case of problems.

**Throws**
- OException - OException when cannot save changes

**AvsFunction:** SCRIPT_BulkNom_Manager_Save

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); OConsole.print( "Running BNM in " + (bulk.isOwned() == 1 ? "LOCAL" : "SHARED") + " mode" ); // call functions to change stuff in the owned tables // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() ) bulk.save(); BulkNomManager.Destroy(bulk); } }

### `getNominationTable`

```java
public Table getNominationTable() throws OException
```

Returns entire nomination table that is stored in BulkNomManager. Keep in mind that when isOwned() is false, these noms are really owned by the core system. When isOwned() is true, the BulkNomManager owns the nominations, so if BulkNomManager::save() is not used, any changes made, will not be saved. MINIMUM_SYSTEM_VERSION: V10

**Returns:** Returns a Table, or throws OException.

**Throws**
- OException - OException when nom table cannot be returned

**AvsFunction:** SCRIPT_BulkNom_Manager_GetNominationTable

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; Table nomtable = bulk.getNominationTable(); nomtable.viewTable(); // this should work, because 20976 is a nom linked to 20975, so it should be // accessible } }

### `getNomination`

```java
public Nomination getNomination(int delivery_id) throws OException
```

Return Nomination type object. The nomination is owned by BulkNomManager, or the core system so it should not be destroyed by the caller. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- delivery_id - delivery id of requested nomination

**Returns:** Nomination object on success, or null and throws OException on error.

**Throws**
- OException - OException when nomination cannot be retrieved.

**AvsFunction:** SCRIPT_BulkNom_Manager_GetNomination

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; // this should work, because 20976 is a nom linked to 20975, so it should be // accessible } }

### `getReceiptTransaction`

```java
public Transaction getReceiptTransaction(int delivery_id) throws OException
```

Get the receipt transaction object for the nomination identified by the delivery id. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- delivery_id - nomination identifier

**Returns:** Returns Transaction object, or null and throws OException

**Throws**
- OException - OException when transaction cannot be returned

**AvsFunction:** SCRIPT_BulkNom_Manager_GetReceiptTransaction

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Transaction tran = bulk.getReceiptTransaction( 20976 ) ; } }

### `getDeliveryTransaction`

```java
public Transaction getDeliveryTransaction(int delivery_id) throws OException
```

Gets the tran for the delivery deal on the indicated nom. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- delivery_id - identifies the nomination

**Returns:** On success returnes a Transaction type object. On failure returns null and throws OException with explanation of cause. Note, in some cases, its allowed for nominations to have unset deals, in such cases, the returned null/thrown exception should be handled accordingly

**Throws**
- OException - OException when Transaction cannot be returned

**AvsFunction:** SCRIPT_BulkNom_Manager_GetDeliveryTransaction

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Transaction tran = bulk.getDeliveryTransaction( 20964 ); BulkNomManager.Destroy(bulk); } }

### `getSPTransaction`

```java
public Transaction getSPTransaction(int delivery_id) throws OException
```

Get the service provider transaction object for the nomination identified by the delivery id. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- delivery_id - identifies nomination

**Returns:** Returns Transaction object, or null and throws OException

**Throws**
- OException - OException when cannot return service provider Transaction object

**AvsFunction:** SCRIPT_BulkNom_Manager_GetSPTransaction

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Transaction tran = bulk.getSPTransaction( 20976 ) ; } }

### `isAllowedXFGroup`

```java
public int isAllowedXFGroup(int group_id) throws OException
```

Check if passed xf group id can be managed using the BulkNomManager object MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- group_id - The group id to be checked

**Returns:** 1 if allowed, 0 and OException with list of supported groups on error

**Throws**
- OException - OException when group_id is not supported

**AvsFunction:** SCRIPT_BulkNomManager_IsAllowedXFGroup

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = new BulkNomManager() ; if( bulk.isAllowedXFGroup( TRANF_GROUP_DELIVERY_TICKET.toInt() ) ) { // work with delivery ticket } } }

### `addGroup`

```java
public int addGroup(int delivery_id, int group_id, int action_flag, int seq_num1, int seq_num2, int seq_num3, int seq_num4) throws OException
```

Create an entry of the group_id type on the specified tsd sub element. seq_num1 - identifies receipt (0) or delivery(1) tran When deleting items, seq_num2 is only required for measures, because they are truly located under tickets, the other entities, are only associated to tickets by id. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- delivery_id - id of the nom
- group_id - the value from TRANF_GROUP enum of the item to be created
- action_flag - id of action to perform - enumerated in TRANF_GROUP_ACTION
- seq_num1 - deal selector: indicates receipt/delivery/sp rec/sp del with values (0/1/2/3) respectively
- seq_num2 - maps to seq_num3 in GroupAdd call
- seq_num3 - maps to seq_num4 in GroupAdd call
- seq_num4 - maps to seq_num5 in GroupAdd call

**Returns:** Returns the seqnum of the newly created item or a negative number indicating error.

**Throws**
- OException - Throws OException in case of failure. Exception will include message explaining cause. Possible reasons are : incorrect field group, invalid delivery_id, invalid seqnum(s) given, incorrect

**AvsFunction:** SCRIPT_BulkNom_Manager_AddGroup

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); //some particular delivery_id of nom we want to load qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); ids.destroy(); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { try { BulkNomManager m = BulkNomManager.create(); int sn ; // if not owned we are provided with the noms from the argt if( m.isOwned() ) { loadOwnedNoms( m ) ; } // create delivery event on nom sn = m.addGroup( 20975 , TRANF_GROUP.TRANF_GROUP_DELIVERY_EVENT.toInt() , TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt() ,0 // receipt deal , -1 , -1 // no ticket id -> make event nom based , -1 ) ; // returned sn of created slot if( sn >= 0 ) { // an event needs to have at least the type set m.setField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, "B/L" , 0 // receipt , -1 , sn // newly created slot , -1); } // To add a ticket based delivery event you would use this version : // this would add an event on receipt, tsd, ticket sn = 0 sn = m.addGroup( 20975, TRANF_GROUP.TRANF_GROUP_DELIVERY_EVENT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, 0, -1 ) ; // add a fee based on ticket at seqnum = 2 sn = m.addGroup(20975, TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, 2, -1, -1 ) ; // add a fee on nom sn = m.addGroup(20975, TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1 ) ; // calling in non owned mode will throw exception if( m.isOwned() == 1 ) m.save(); BulkNomManager.Destroy(m); } catch( OException x ) { OConsole.print( "Failed due to" + x.toString() ) ; // usually set field fails because each event type can only be set 1 time } } }

### `setField`

```java
public int setField(int object_id, int field_id, java.lang.String info_name, java.lang.String value, int seq_num1, int seq_num2, int seq_num3, int seq_num4) throws OException
```

Sets a field value using the BulkNomManager (BNM). Only fields that are managed by BNM can be set. For TRANF fields, only fields that are under the groups TRANF_GROUP_DELIVERY_TICKET, TRANF_GROUP_OBSERVED_MEASURE, TRANF_GROUP_PLANNED_MEASURE, TRANF_GROUP_DELIVERY_EVENT are allowed. The parameters allow the caller to select an object id, field, field name, provide a new value for the field, specify the receipt or delivery side (seq_num1). The object id could be a delivery id in case of nom, cargo id in case of cargo. In the case of the object being a nom, it will find the appropriate TSD for tranf fields or the parcel for PARCELF fields. If seq nums do not apply to the object such as cargo it should be -1, otherwise it would be as following: seq_num1 - identifies the receipt (0) or delivery (1) tran seq_num2 - identifies a ticket seq num (required only for measures) seq_num3 - seq num of entity such as measure, event, fee MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- object_id - the id of the object. for cargo it would be cargo id, for nom it would be delivery id
- field_id - identifies the NOMF, CARGOF, TRANF or PARCELF field
- info_name - Used only for info fields to identify the field
- value - The value to set on the field, represented as a string.
- seq_num1 - deal selector: indicates receipt/delivery/sp rec/sp del with values (0/1/2/3) respectively. -1 if it does not apply to the object
- seq_num2 - identifies a ticket seq num (required only for measures)
- seq_num3 - seq num of entity such as measure, event, fee
- seq_num4 - Not used. Set to -1

**Returns:** Returns the value returned from the underlying NOMF, CARGOF, TRANF or PARCELF SetField function. Throws OException if that value is 0

**Throws**
- OException - OException when field cannot be returned

**AvsFunction:** SCRIPT_BulkNom_Manager_SetField

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { int sn; BulkNomManager bulk = BulkNomManager.createOwned(); // set a value on the observed measure nr 1 under ticket nr 2 on receipt side TSD BAV bulk.setField( 20999, TRANF_FIELD.TRANF_OBSERVED_MEASURE_VALUE.toInt(), null, "123.45", 0, 2,1,-1 ) ; // set the event type 'Transfer' on a delivery event at sn=3 for receipt side (ticket seq num is not needed) sn=3; bulk.setField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, "Transfer", 0, -1, sn, -1 ) ; bulk.save(); BulkNomManager.Destroy(bulk); } }

### `getField`

```java
public java.lang.String getField(int object_id, int field_id, java.lang.String info_name, int seq_num1, int seq_num2, int seq_num3, int seq_num4) throws OException
```

Get a field value as a string from the specified object, field, optionaly info field name, seq_num1 - identifying receipt or delivery deal, seq_num2 .. seq_num4. The object can be a delivery id or a cargo id. In the case of the object being a nom, it will find the appropriate TSD for tranf fields or the parcel for PARCELF fields. If seq nums do not apply to the object such as cargo it should be -1. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- object_id - the id of the object. for cargo it would be cargo id, for nom it would be delivery id
- field_id - identifies the NOMF, CARGOF, TRANF or PARCELF field
- info_name - For info fields, identifies the info field by name
- seq_num1 - deal selector: indicates receipt/delivery/sp rec/sp del with values (0/1/2/3) respectively. -1 if it does not apply to the object
- seq_num2 - identifies a ticket seq num (required only for measures)
- seq_num3 - seq num of entity such as measure, event, fee
- seq_num4 - Not used. Set to -1

**Returns:** The value from the field as a string, returns null and throws OException when field cannot be read.

**Throws**
- OException - OException when field cannot be returned

**AvsFunction:** SCRIPT_BulkNom_Manager_GetField

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); // read delivery event type field from receipt deal TSD, residing at event seqnum = 2 String val = bulk.getField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, 0, -1, 2, -1 ) ; } }

### `isOwned`

```java
public int isOwned()
```

Check if the BulkNomManager is using a private copy of the nom and tran objects - true, or if its using the provided objects taked from the argt passed in from the core system. -false MINIMUM_SYSTEM_VERSION: V10

**Returns:** Returns 1 if BulkNomManager is using a private copy of the data objects. Returns 0 otherwise, does not throw exception.

**AvsFunction:** SCRIPT_BulkNomManager_IsBNMOwned

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); if( bulk.isOwned() ) { // .create() can create a BulkNomManager that uses the passed in environment // when called in nom booking scripts, otherwise it creates its own nom and tran cache } } }

### `getGroupNumRows`

```java
public int getGroupNumRows(int delivery_id, int group_id, int seq_num1, int seq_num2, int seq_num3, int seq_num4) throws OException
```

Determines the number of rows currently allocated in a specified group , such as delivery events for example. PREREQUISITES: In owned mode, the nominations should first be loaded. MINIMUM_SYSTEM_VERSION: V10

**Parameters**
- delivery_id - identifies a nomination
- group_id - identifies a group to inquire about
- seq_num1 - identifies the transaction by side of nomination, receipt (0) or delivery (1), the tsd is determined based on bav flag
- seq_num2 - maps to seq_num3
- seq_num3 - maps to seq_num4
- seq_num4 - maps to seq_num5

**Returns:** 0 or more rows when able to determine, <0 and throws OException in case of error.

**Throws**
- OException - OException can be thrown if the provided parameters do not allow the tran or tsd to be found and loaded.

**AvsFunction:** SCRIPT_BulkNom_Manager_GetGroupNumRows

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 20985 ; // the observed measures under ticket number 1 will be counted int num = bulk.getGroupNumRows( delivery_id, TRANF_GROUP.TRANF_GROUP_OBSERVED_MEASURE.toInt(), 0, // receipt 1, // ticket seq num 1 -1, -1 ) ; } }

### `getStatement`

```java
public FCPDeliveryStatement getStatement(int link_id) throws OException
```

Retrieves an FCPDeliveryStatement object from the BulkNomManager that has been previously loaded with the loadStatementsByQueryId method. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- link_id - link_id of the FCPDeliveryStatement to retrieve

**Returns:** An FCPDeliveryStatement instance representing the given link_id

**Throws**
- OException - OException when the specified link_id is not found in the BulkNomManager

**AvsFunction:** SCRIPT_BulkNom_Manager_GetStatement

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.DBase; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.FCPDeliveryStatement; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.FCPDELIVSTMTF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; import com.olf.openjvs.enums.OLF_RETURN_CODE; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.FCPDELIVSTMT_OPER; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext arg0) throws OException { Table ids = Table.tableNew(); ids.addCol("link_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(2); ids.setInt(1, 1, 72251); ids.setInt(1, 2, 72252); int qid = Query.tableQueryInsert(ids,"link_id"); BulkNomManager bulk = BulkNomManager.create(); bulk.loadStatementsByQueryId(qid); Query.clear(qid); FCPDeliveryStatement fds = bulk.getStatement(72251); if (fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "12345") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); FCPDeliveryStatement fds2 = bulk.getStatement(72252); if (fds2.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "678910") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `loadStatementsByQueryId`

```java
public int loadStatementsByQueryId(int query_id) throws OException
```

All FCPDeliveryStatement link_ids specified in the given query_id will be loaded from the database into the BulkNomManager. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- query_id - query id containing a list of FCPDeliveryStatement link_ids

**Returns:** OLF_RETURN_SUCCEED when loading is successful and throws OException upon failure.

**Throws**
- OException - OException when there is an error loading statements

**AvsFunction:** SCRIPT_BulkNom_Manager_LoadStatementsByQueryId

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.DBase; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.FCPDeliveryStatement; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.FCPDELIVSTMTF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; import com.olf.openjvs.enums.OLF_RETURN_CODE; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.FCPDELIVSTMT_OPER; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext arg0) throws OException { Table ids = Table.tableNew(); ids.addCol("link_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(2); ids.setInt(1, 1, 72251); ids.setInt(1, 2, 72252); int qid = Query.tableQueryInsert(ids,"link_id"); BulkNomManager bulk = BulkNomManager.create(); bulk.loadStatementsByQueryId(qid); Query.clear(qid); FCPDeliveryStatement fds = bulk.getStatement(72251); if (fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "12345") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); FCPDeliveryStatement fds2 = bulk.getStatement(72252); if (fds2.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "678910") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `createStatement`

```java
public FCPDeliveryStatement createStatement(int delivery_id) throws OException
```

Creates a new FCPDeliveryStatement object using the nominations owned by the BulkNomManager. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- delivery_id - delivery_id specifies the nomination to use when creating the FCPDeliveryStatement

**Returns:** A new FCPDeliveryStatement object

**Throws**
- OException - OException when there is an error creating the statement

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateStatementForSingleNomination

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.DBase; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.FCPDeliveryStatement; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.DELIVERY_TICKET_SOURCE; import com.olf.openjvs.enums.FCPDELIVSTMTF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; import com.olf.openjvs.enums.OLF_RETURN_CODE; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.FCPDELIVSTMT_OPER; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext arg0) throws OException { Table ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(2); ids.setInt(1, 1, 368317); ids.setInt(1, 2, 368319); int qid = Query.tableQueryInsert(ids,"delivery_id"); BulkNomManager bulk = BulkNomManager.create(); bulk.loadNominationsByQueryId(qid); Query.clear(qid); FCPDeliveryStatement fds = bulk.createStatement(368317); int retval; retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_SOURCE_ID, 0, "", Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TICKET_SOURCE_TABLE, DELIVERY_TICKET_SOURCE.DELIVERY_TICKET_SOURCE_REC.toInt())); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set source."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_STMT_NAME, 0, "", "bulk test 1"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set name."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 0, "", "668"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set total net qty."); fds = bulk.createStatement(368319); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_SOURCE_ID, 0, "", Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TICKET_SOURCE_TABLE, DELIVERY_TICKET_SOURCE.DELIVERY_TICKET_SOURCE_REC.toInt())); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set source."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_STMT_NAME, 0, "", "bulk test 2"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set name."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 0, "", "998"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set total net qty."); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `createNomForDeals`

```java
@Deprecated public Nomination createNomForDeals(int from_deal_num, int from_side, int from_profile_seq_num, int from_parcel_id, int to_deal_num, int to_side, int to_profile_seq_num, int to_parcel_id) throws OException
```

Deprecated.

**Parameters**
- from_deal_num - Receipt deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_side - Side number on the receipt deal for the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_profile_seq_num - Profile seq num of the unscheduled record on the receipt deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or a parcel id will be specified.
- from_parcel_id - Parcel id of the unscheduled record on the receipt deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or wants the system to find the first available unscheduled record by profile seq num.
- to_deal_num - Delivery deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_side - Side number on the delivery deal for the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_profile_seq_num - Profile seq num of the unscheduled record on the delivery deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or a parcel id will be specified.
- to_parcel_id - Parcel id of the unscheduled record on the delivery deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or wants the system to find the first available unscheduled record by profile seq num.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomForDeals

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Scheduling") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomForDeals(25982, 1, 0, 90046, 25984, 1, 0, 90055); bulk.createNomForDeals(25984, 1, 0, 90055, 25983, 1, 0, 90053); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }

### `createNomFromCargo`

```java
@Deprecated public Nomination createNomFromCargo(int from_cargo_id, int to_deal_num, int to_side, int to_profile_seq_num, int to_parcel_id) throws OException
```

Deprecated.

**Parameters**
- from_cargo_id - Cargo id to use for the nomination.
- to_deal_num - Delivery deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_side - Side number on the delivery deal for the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_profile_seq_num - Profile seq num of the unscheduled record on the delivery deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or a parcel id will be specified.
- to_parcel_id - Parcel id of the unscheduled record on the delivery deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or wants the system to find the first available unscheduled record by profile seq num.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomFromCargo

**Example:** import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Cargo") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomToCargo(20109, 25985, 1, 0, 90075); bulk.createNomFromCargo(20109, 25986, 1, 0, 90078); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }

### `createNomToCargo`

```java
@Deprecated public Nomination createNomToCargo(int to_cargo_id, int from_deal_num, int from_side, int from_profile_seq_num, int from_parcel_id) throws OException
```

Deprecated.

**Parameters**
- to_cargo_id - Cargo id to use for the nomination.
- from_deal_num - Receipt deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_side - Side number on the receipt deal for the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_profile_seq_num - Profile seq num of the unscheduled record on the receipt deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or a parcel id will be specified.
- from_parcel_id - Parcel id of the unscheduled record on the receipt deal for the nomination to be created. Set to -1 if creating a planned nomination and the deal is unknown or wants the system to find the first available unscheduled record by profile seq num.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomToCargo

**Example:** import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Cargo") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomToCargo(20109, 25985, 1, 0, 90075); bulk.createNomFromCargo(20109, 25986, 1, 0, 90078); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }

### `getTemplateNom`

```java
@Deprecated public Nomination getTemplateNom() throws OException
```

Deprecated.

**Returns:** Returns the template nomination in the BulkNomManager object.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_GetTemplateNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Scheduling") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomForDeals(25982, 1, 0, 90046, 25984, 1, 0, 90055); bulk.createNomForDeals(25984, 1, 0, 90055, 25983, 1, 0, 90053); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }

### `createNomForDealsAtLocation`

```java
@Deprecated public Nomination createNomForDealsAtLocation(int from_deal_num, int from_side, int to_deal_num, int to_side, int location_id, int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- from_deal_num - Receipt deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_side - Side number on the receipt deal for the nomination or -1 and the system will find the first side on the deal that matches the location and dates.
- to_deal_num - Delivery deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_side - Side number on the delivery deal for the nomination or -1 and the system will find the first side on the deal that matches the location and dates.
- location_id - Location to be used on the nomination.
- start_date - Start date to be used on the nomination.
- end_date - End date to be used on the nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomForDealsAtLocation

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomForDealsAtLocation(28036, -1, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `createNomFromCargoAtLocation`

```java
@Deprecated public Nomination createNomFromCargoAtLocation(int from_cargo_id, int to_deal_num, int to_side, int location_id, int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- from_cargo_id - Cargo id to use for the nomination.
- to_deal_num - Delivery deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- to_side - Side number on the delivery deal for the nomination or -1 and the system will find the first side on the deal that matches the location and dates.
- location_id - Location to be used on the nomination.
- start_date - Start date to be used on the nomination.
- end_date - End date to be used on the nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomFromCargoAtLocation

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomFromCargoAtLocation(20004, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `createNomToCargoAtLocation`

```java
@Deprecated public Nomination createNomToCargoAtLocation(int to_cargo_id, int from_deal_num, int from_side, int location_id, int start_date, int end_date) throws OException
```

Deprecated.

**Parameters**
- to_cargo_id - Cargo id to use for the nomination.
- from_deal_num - Receipt deal of the nomination to be created or -1 if creating a planned nomination and the deal is unknown.
- from_side - Side number on the receipt deal for the nomination or -1 and the system will find the first side on the deal that matches the location and dates.
- location_id - Location to be used on the nomination.
- start_date - Start date to be used on the nomination.
- end_date - End date to be used on the nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateNomToCargoAtLocation

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomToCargoAtLocation(20004, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }

### `createCargo`

```java
@Deprecated public Table createCargo(boolean create_nom, int transit_template_deal_num, int business_unit, int portfolio) throws OException
```

Deprecated.

**Parameters**
- create_nom - When TRUE one load and discharge noms will be created.
- transit_template_deal_num - Transit Template Deal Number
- business_unit - Specify the business unit which will be used to create transit deal, value -1 indicate that it is not applicable.
- portfolio - Specify the portfolio which will be used to create transit deal, value -1 indicate that it is not applicable.

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be freed by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargoWithNom

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); boolean create_nom = true; int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(create_nom, transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `getNomIdsForManagedCargo`

```java
public Table getNomIdsForManagedCargo(int cargo_id) throws OException
```

Return a table of delivery ids to identify the nominations, which are currently managed by the bulk nom manager, associated with the cargo. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- cargo_id - cargo id.

**Returns:** Returns a table of all delivery id assoicate to the given cargo that are being managed by the bulk nom manager. The IDs would be negative if they have not been saved yet This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_GetNomIdsForManagedCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CancelCargo implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; Table allNomIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); boolean load_cargo_only = true; int cargo_id = 20434; cargoIds = bulk.loadCargo(load_cargo_only, cargo_id); bulk.cancelCargo(cargo_id); allNomIds = bulk.getNomIdsForManagedCargo(cargo_id); allNomIds.viewTable(); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } if(Table.isTableValid(allNomIds) == 1) { allNomIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `loadCargoByQueryId`

```java
public Table loadCargoByQueryId(int qry_id) throws OException
```

This method will try to load the cargos on to bulk nom manager and returns the table of cargos ids which are actually loaded. It will not try to validate the query id itself; instead it will return the data base error to the caller. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- qry_id - query id

**Returns:** Returns a table of the cargo ids that were loaded. This table needs to be freed by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_LoadCargoByQueryId

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); boolean create_nom = true; int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(create_nom, transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `loadCargo`

```java
public Table loadCargo(boolean load_cargo_only, int cargo_id) throws OException
```

Load the cargo and associated nominations identified by the cargo id on to bulk nom manager if load_cargo_only is false; if load_cargo_only is true cargo will be loaded without the associated nominations. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- load_cargo_only - When false method will load the cargo and all associated nominations, when true cargo will be loaded without associated nominations.
- cargo_id - cargo id

**Returns:** Returns a table of the cargo ids being loaded. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_LoadCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CancelCargo implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; Table allNomIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); boolean load_cargo_only = true; int cargo_id = 20434; cargoIds = bulk.loadCargo(load_cargo_only, cargo_id); bulk.cancelCargo(cargo_id); allNomIds = bulk.getNomIdsForManagedCargo(cargo_id); allNomIds.viewTable(); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } if(Table.isTableValid(allNomIds) == 1) { allNomIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `copyNom`

```java
public Nomination copyNom(int delivery_id) throws OException
```

Create a new nomination as a copy of the original nomination specified by the delivery id. The from nomination should be loaded onto bulk nom manager before the call. It returns the new nomination. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- delivery_id - From delivery id.

**Returns:** Returns the nom that was copied. This nom should not be free by the caller

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CopyNom

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class LoadAndCopyNom implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table deliveryIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int deliveryId = 21397; deliveryIds = bulk.loadNom(deliveryId); bulk.copyNom(deliveryId); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(deliveryIds) == 1) { deliveryIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `cancelCargo`

```java
public int cancelCargo(int cargo_id) throws OException
```

It will set the cargo status to cancel. Upon save it will load and cancel all the nominations. It is the responsibility of the caller to make sure that all noms are cancellable. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- cargo_id - cargo id

**Returns:** Returns OLF_RETURN_CODE to indicate the status.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CancelCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CancelCargo implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; Table allNomIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); boolean load_cargo_only = true; int cargo_id = 20434; cargoIds = bulk.loadCargo(load_cargo_only, cargo_id); bulk.cancelCargo(cargo_id); allNomIds = bulk.getNomIdsForManagedCargo(cargo_id); allNomIds.viewTable(); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } if(Table.isTableValid(allNomIds) == 1) { allNomIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `loadNom`

```java
public Table loadNom(int delivery_id) throws OException
```

Method will load the nomination identified by the delivery id onto bulk nom manager. It will return table with the delivery id if the nomination is loaded successfully. This method should only be used for loading cargo nominations after loading a single cargo with LoadCargo passing in load_cargo_only = true or from initial nomination booking scripts to load existing nominations for updating and saving. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- delivery_id - delivery id

**Returns:** Returns the nomination.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_LoadNom

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class LoadAndCopyNom implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table deliveryIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int deliveryId = 21397; deliveryIds = bulk.loadNom(deliveryId); bulk.copyNom(deliveryId); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(deliveryIds) == 1) { deliveryIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `getManagedCargoIds`

```java
public Table getManagedCargoIds() throws OException
```

Method will return the table of cargo ids and its modified status which are currently managed by the bulk nom manager. MINIMUM_SYSTEM_VERSION: V11

**Returns:** Return table of cargo ids and its modified status of all the cargo currently managed by the bulk nom manager. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_GetManagedCargoIds

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); boolean create_nom = true; int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(create_nom, transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `setDealForNom`

```java
public int setDealForNom(int delivery_id, TRANSPORT_TYPE_ENUM receipt_delivery, int deal_num, int parcel_id) throws OException
```

Set the Primary Receipt Deal Num/Primary Delivery Deal Num/Service Provider Deal Num, for a nomination and parcel. This is equivalent to running the Nomination Manager and: Right clicking in the Primary Delivery Deal Num picklist or Right clicking in the Primary Receipt Deal Num picklist or Right clicking in the Svc Provider Deal Num picklist To set the value to "None" pass deal_num=0, parcel_id=0 To set the Service Provider Deal Num, set the receipt_delivery to the opposite of the nomination An exception will be raised if: Any parameters are invalid The selection cannot be made (Example: no match found in corresponding picklist) MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- delivery_id - delivery_id of the nomination
- receipt_delivery - TRANSPORT_TYPE_ENUM
- deal_num - deal number
- parcel_id - Parcel ID. Set to -1 if want the system to find the first available unscheduled record.

**Returns:** OLF_RETURN_CODE as an int An exception if the selection cannot be made

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_SetDealForNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 123456; int deal_num = 654321; int parcel_id = 111111; Table nom_ids = Table.tableNew(); nom_ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_ids.addNumRows(1); nom_ids.setInt(1, 1, delivery_id); int qid = Query.tableQueryInsert(nom_ids, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); try { bulk.setDealForNom(delivery_id, TRANSPORT_TYPE_ENUM.RECEIPT, deal_num, parcel_id); } catch (Exception e) { OConsole.oprint("bulk.setDealForNom: Exception " + e.getMessage() + "\n"); } BulkNomManager.Destroy(bulk); nom_ids.destroy(); Query.clear(qid); } }

### `splitNom`

```java
public int splitNom(int delivery_id, double new_noms_unit_volume, int new_noms_number_of_units, boolean new_noms_prorate_dates, int new_noms_available_delivery_days, int new_noms_discharge_lag) throws OException
```

Splits the non batch pipeline nomination The script must load the nomination(delivery_id) into the Bulk Nom Manager before calling this function For the parameter new_noms_available_delivery_days New nomination's available delivery days as a bitwise OR'd mask: 1 - Sunday 2 - Monday 4 - Tuesday 8 - Wednesday 16 - Thurdsay 32 - Friday 64 - Saturday Example: 127 = All days Example: 48 = Thursday(16) + Friday(32) MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- delivery_id - delivery_id of the nomination
- new_noms_unit_volume - New nomination's unit volume
- new_noms_number_of_units - New nomination's number of units
- new_noms_prorate_dates - Flag to prorate dates
- new_noms_available_delivery_days - New nomination's available delivery days as a bitwise OR'd mask: 1 - Sunday 2 - Monday 4 - Tuesday 8 - Wednesday 16 - Thurdsay 32 - Friday 64 - Saturday Example: 127 = All days Example: 48 = Thursday(16) + Friday(32)
- new_noms_discharge_lag - New nomination's discharge lag (number of days)

**Returns:** OLF_RETURN_CODE as an int An exception if the nomination cannot be split

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_SplitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 24969; double new_noms_unit_volume = 500.0; int new_noms_number_of_units = 2; boolean new_noms_prorate_dates = true; int new_noms_available_delivery_days = 127; int new_noms_discharge_lag = 0; Table deliveryIds = Util.NULL_TABLE; int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); deliveryIds = bulk.loadNom(delivery_id); try { retval = bulk.splitNom(delivery_id, new_noms_unit_volume, new_noms_number_of_units, new_noms_prorate_dates, new_noms_available_delivery_days, new_noms_discharge_lag); } catch (Exception e) { OConsole.oprint("bulk.splitNom: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }

### `getManagedIDForNomination`

```java
public int getManagedIDForNomination( Nomination nom) throws OException
```

When creating a new nomination, it is not possible to pass the delivery_id to methods that requires the delivery_id since this value will be zero. Use this method to get the delivery_id managed by the BulkNomManager class. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- nom - Nomination pointer to get the managed delivery_id

**Returns:** Upon failure, an exception is raised and the managed_delivery_id will be zero.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_GetManagedIDForNomination

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Script_GetManagedIDForNomination implements IScript { public void execute(IContainerContext context) throws OException { int transitTemplateDeal = 451874; try ( BulkNomManager bulk = BulkNomManager.create(); Table newCargo = bulk.createCargo(transitTemplateDeal); ) { int cargoId = newCargo.getInt("cargo_id", newCargo.getNumRows()); Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT); int manageId = bulk.getManagedIDForNomination(nom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TITLE_TRANSFER_LOCATION, "Rotterdam GO"); OConsole.oprint("Managed delivery ID: " + manageId); } } }

### `splitBPSNomWithOffset`

```java
public int splitBPSNomWithOffset(int delivery_id, java.lang.String nom_group_name, int cycle_id, int offset, double current_qty, double split_qty) throws OException
```

Splits a single nomination into two nominations, and loads the new nomination into the Bulk Nom Manager. The script must load the nomination(delivery_id) into the Bulk Nom Manager before calling this function. The original nomination will be the same except for the new quantity the user passes into the function. The new nomination will have the quantity that the user defines, as well as the nom group and cycle ID that the user defines, and its movement date will be offset by the number of days the user specifies. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- delivery_id - delivery_id of the nomination.
- nom_group_name - The nom group of the new nomination (can be an existing or new nom group).
- cycle_id - The cycle ID of the new nomination.
- offset - The new nomination's movement date will be offset by this number of days from the original nomination's movement date. For example, if this value is set to 1 and the movement date of the original nomination is Jan 01, 2015, then the new nomination will have a movement date of Jan 02, 2015.
- current_qty - The quantity the original nomination will have after the split. The current_qty and the split_qty must add up to the quantity of the original nomination.
- split_qty - The quantity that the new nomination will have. The current_qty and the split_qty must add up to the quantity of the original nomination.

**Returns:** Returns OLF_RETURN_CODE, throws OException if the nomination cannot be split

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_SplitBPSNomWithOffset

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.Util; public class SplitBPSNomWithOffset implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 37138; String nom_group = "20096"; int cycle_id = 20378; int offset = 1; double current_qty = 8000.0; double split_qty = 1000.0; Table deliveryIds = Util.NULL_TABLE; try { deliveryIds = bulk.loadNom(delivery_id); bulk.splitBPSNomWithOffset(delivery_id, nom_group, cycle_id, offset, current_qty, split_qty); bulk.save(); } catch (Exception e) { OConsole.oprint("bulk.SplitBPSNomWithOffset: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }

### `splitBPSNomWithMoveDate`

```java
public int splitBPSNomWithMoveDate(int delivery_id, java.lang.String nom_group_name, int cycle_id, int move_date, double current_qty, double split_qty) throws OException
```

Splits a single nomination into two nominations, and loads the new nomination into the Bulk Nom Manager. The script must load the nomination(delivery_id) into the Bulk Nom Manager before calling this function. The original nomination will be the same except for the new quantity the user passes into the function. The new nomination will have the quantity that the user defines, as well as the nom group and cycle ID that the user defines, and its movement date will be the new movement date which the user specifies. This method only works with BPS (Batch Pipeline Scheduling) nominations. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- delivery_id - delivery_id of the nomination.
- nom_group_name - The nom group of the new nomination (can be an existing or new nom group).
- cycle_id - The cycle ID of the new nomination.
- move_date - The movement date of the new nomination.
- current_qty - The quantity the original nomination will have after the split. The current_qty and the split_qty must add up to the quantity of the original nomination.
- split_qty - The quantity that the new nomination will have. The current_qty and the split_qty must add up to the quantity of the original nomination.

**Returns:** Returns OLF_RETURN_CODE, throws OException if the nomination cannot be split

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_SplitBPSNomWithMoveDate

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.Util; public class SplitBPSNomWithMoveDate implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 37138; String nom_group = "20096"; int cycle_id = 20378; int move_date = 42015; double current_qty = 9000.0; double split_qty = 1000.0; Table deliveryIds = Util.NULL_TABLE; try { deliveryIds = bulk.loadNom(delivery_id); bulk.splitBPSNomWithMoveDate(delivery_id, nom_group, cycle_id, move_date, current_qty, split_qty); bulk.save(); } catch (Exception e) { OConsole.oprint("bulk.splitBPSNomWithMoveDate: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }

### `unlinkNoms`

```java
public int unlinkNoms( Table selected_delivery_ids) throws OException
```

During nomination initial processing, this function will attempt to unlink all the nominations listed in selected_delivery_ids MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- selected_delivery_ids - Table of delivery_ids to be linked. Format: single column of title 'delivery_id'

**Returns:** OLF_RETURN_CODE as an int An exception if the nominations cannot be unlinked

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_UnlinkNoms

**Example:** package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.unlinkNoms(selectedNomsTable); BulkNomManager.Destroy(bulk); } }

### `splitAndLinkNoms`

```java
public int splitAndLinkNoms( Table selected_delivery_ids, int exclusion_flags) throws OException
```

During nomination initial processing, this function will attempt to split and link all the nominations listed in selected_delivery_ids MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- selected_delivery_ids - Table of delivery_ids to be linked and split. Format: single column of title 'delivery_id'
- exclusion_flags - exclusion flags: range [0-7]: three bits encoding Statuses&Dates | Quallities | Quantities. Turning a bit from 0 to 1 will exclude the corresponding field from being synced across linked nominations. 0 ----------> no exclusions 1 ----------> QUANTITIES 2 ----------> QUALITIES 3 ----------> QUALITIES AND QUANTITIES 4 ----------> STATUS&DATES 5 ----------> STATUS&DATES AND QUANTITIES 6 ----------> STATUS& DATES AND QUALITIES 7 ----------> STATUS& DATES AND QUALITIES AND QUANTITIES

**Returns:** OLF_RETURN_CODE as an int An exception if the nominations cannot be split and linked

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_SplitAndLinkNoms

**Example:** package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.splitAndlinkNoms(selectedNomsTable, 0); BulkNomManager.Destroy(bulk); } }

### `linkNoms`

```java
public int linkNoms( Table selected_delivery_ids, int exclusion_flags) throws OException
```

During nomination initial processing, this function will attempt to link all the nominations listed in selected_delivery_ids. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- selected_delivery_ids - Table of delivery_ids to be linked. Format: single column of title 'delivery_id'
- exclusion_flags - exclusion flags: range [0-7]: three bits encoding Statuses&Dates | Quallities | Quantities. Turning a bit from 0 to 1 will exclude the corresponding field from being synced across linked nominations. 0 ----------> no exclusions 1 ----------> QUANTITIES 2 ----------> QUALITIES 3 ----------> QUALITIES AND QUANTITIES 4 ----------> STATUS&DATES 5 ----------> STATUS&DATES AND QUANTITIES 6 ----------> STATUS& DATES AND QUALITIES 7 ----------> STATUS& DATES AND QUALITIES AND QUANTITIES

**Returns:** OLF_RETURN_CODE as an int An exception if the nominations cannot be linked

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_LinkNoms

**Example:** package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.linkNoms(selectedNomsTable, 0); BulkNomManager.Destroy(bulk); } }

### `createCargoByCopy`

```java
public Table createCargoByCopy(int src_cargo_id) throws OException
```

Creates cargo and associated nominations. The new cargo will be the exact copy of the original cargo and the new nominations will be created from the new cargo. These new nominations will be default load and discharge planned noms MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- src_cargo_id - Source Cargo ID

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargoByCopy

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `createCargoByCopy`

```java
public Table createCargoByCopy(int src_cargo_id, int offset) throws OException
```

Creates cargo and associated nominations. The new cargo will be the exact copy of the original cargo and the new nominations will be created from the new cargo. These new nominations will be default load and discharge planned noms MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- src_cargo_id - Source Cargo ID
- offset - The Offset Days

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargoByCopy

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `createCargoByCopy`

```java
public Table createCargoByCopy(int src_cargo_id, int offset, int cycle_id) throws OException
```

Creates cargo and associated nominations. The new cargo will be the exact copy of the original cargo and the new nominations will be created from the new cargo. These new nominations will be default load and discharge planned noms MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- src_cargo_id - Source Cargo ID
- offset - The Offset Days
- cycle_id - The Cycle ID

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargoByCopy

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0, 0); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `createCargoByCopy`

```java
public Table createCargoByCopy(int src_cargo_id, int offset, int cycle_id, java.lang.String cargo_name) throws OException
```

Creates cargo and associated nominations. The new cargo will be the exact copy of the original cargo and the new nominations will be created from the new cargo. These new nominations will be default load and discharge planned noms MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- src_cargo_id - Source Cargo ID
- offset - The Offset Days
- cycle_id - The Cycle ID
- cargo_name - The Cargo Name

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargoByCopy

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0, 0, ""); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }

### `createCargo`

```java
public Table createCargo(int transit_template_deal_num) throws OException
```

Creates cargo and associated nominations. It is the responsibly of the user to create nomination. User will not be allowed to save the cargos without at least one nomination associated with it. Transit deal number is a mandatory field to create cargos. Note that for validated transit deal, MOT \"Batch Pipeline\" is not supported. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- transit_template_deal_num - Transit Template Deal Number

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `createCargo`

```java
public Table createCargo(int transit_template_deal_num, int business_unit) throws OException
```

Creates cargo and associated nominations. It is the responsibly of the user to create nomination. User will not be allowed to save the cargos without at least one nomination associated with it. Transit template deal number is a mandatory field to create cargos. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- transit_template_deal_num - Transit Template Deal Number
- business_unit - The Business Unit

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int business_unit = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num, business_unit); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `createCargo`

```java
public Table createCargo(int transit_template_deal_num, int business_unit, int portfolio) throws OException
```

Creates cargo and associated nominations. It is the responsibly of the user to create nomination. User will not be allowed to save the cargos without at least one nomination associated with it. Transit template deal number is a mandatory field to create cargos. MINIMUM_SYSTEM_VERSION: V11

**Parameters**
- transit_template_deal_num - Transit Template Deal Number
- business_unit - The Business Unit
- portfolio - The Portfolio Id

**Returns:** Returns a table of the cargo ids created in memory. The IDs would be negative until they are saved. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_CreateCargo

**Example:** package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }

### `createEmptyNonTransitNom`

```java
public Nomination createEmptyNonTransitNom(int cargo_id) throws OException
```

Creates a planned cMotion nomination for a non transit cargo with no deals. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- cargo_id - Cargo id to use for the nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_CreateEmptyNonTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); Nomination nom = bulk.createEmptyNonTransitNom(cargoId); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); } }

### `createNonTransitNom`

```java
public Nomination createNonTransitNom(int cargo_id, DealData deal_data1, DealData deal_data2) throws OException
```

Creates a cMotion nomination for a non transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data1 - Receipt/delivery deal information for the nomination.
- deal_data2 - Receipt/delivery deal information for the nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_CreateNonTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `createNonTransitGainLossNom`

```java
public Nomination createNonTransitGainLossNom(int cargo_id, DealData deal_data) throws OException
```

Creates a gain/loss cMotion nomination for a non transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data - Deal information for the gain/loss nomination.

**Returns:** Returns the nomination pointer on success and NULL on failure.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_CreateNonTransitGainLossNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }

### `setCycleOnCargoByDateSequence`

```java
public OLF_RETURN_CODE setCycleOnCargoByDateSequence(int cargo_id, java.lang.String cycle_name, java.lang.String date_sequence) throws OException
```

This API sets the cycle field on a cargo given the cycle name and a date-sequence MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- cargo_id - id of the cargo
- cycle_name - name of the cycle
- date_sequence - date-sequence name

**Returns:** On Success returns OLF_RETURN_SUCCEED

**Throws**
- OException - Throws OException upon failure. Possible reasons are : invalid cargo_id, cycle_name and/or date_sequence does not fit the pipeline for the cargo.

**AvsFunction:** SCRIPT_BulkNomManager_SetCycleOnCargoByDateSequence

**Example:** import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { Table temp_cargo_id = Util.NULL_TABLE; BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); int transit_template_deal_num = 20007; int cargo_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setCycleOnCargoByDateSequence(cargo_id,"01-14","colLSDPda"); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } BulkNomManager.Destroy(bulk); } if(!success) { Util.exitFail(); } } }

### `createNonTransitCargo`

```java
public Table createNonTransitCargo( TRANSPORT_CLASS_ENUM transport_class) throws OException
```

Creates an empty Non Transit cargo with TRANSPORT CLASS set on the cargo. Only certain transport classes are valid. They are: TRANSPORT_CLASS_BARGE, TRANSPORT_CLASS_BATCH_PIPELINE, TRANSPORT_CLASS_PIPELINE, TRANSPORT_CLASS_RAIL, TRANSPORT_CLASS_TRUCK, TRANSPORT_CLASS_UNKNOWN, TRANSPORT_CLASS_VESSEL. All other transport classes will fail when trying to create a cargo. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- transport_class - An approved transport class ENUM

**Returns:** Returns a single column table with a row containing the cargo_id (an int) of the newly created cargo.This table needs to be freed by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_CreateNonTransitCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id, java.lang.String info_name) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id, java.lang.String info_name, int seq_num_1) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1 qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2 qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2, seq_num_3 qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.
- seq_num_3 - seq_num_3 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2, int sn3) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2, sn3 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldNotAppl`

```java
public int isFieldNotAppl(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2, seq_num_3, seq_num_4 qualifiers, this method gets whether the specified nomf, cargof or tranf field is applicable. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.
- seq_num_3 - seq_num_3 of nomf, cargof or tranf field.
- seq_num_4 - seq_num_4 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is not applicable otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsNotAppl

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2, int sn3, int sn4) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2, sn3, sn4 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id, java.lang.String info_name) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id, java.lang.String info_name, int seq_num_1) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1 qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2 qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2, int seq_num_3) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2, seq_num_3 qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.
- seq_num_3 - seq_num_3 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2, int sn3) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2, sn3 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `isFieldReadOnly`

```java
public int isFieldReadOnly(int object_id, int field_id, java.lang.String info_name, int seq_num_1, int seq_num_2, int seq_num_3, int seq_num_4) throws OException
```

For the given BulkNomManager Object and for the indicated object_id, field, info_name, seq_num_1, seq_num_2, seq_num_3, seq_num_4 qualifiers, this method gets whether the specified nomf, cargof or tranf field is read only. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - The id of the object. For cargo it would be cargo id, for nom and tran it would be delivery id
- field_id - the nomf, cargof or tranf field to lookup. ex: NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt()
- info_name - Nomf, cargof or tranf info field name.
- seq_num_1 - seq_num_1 of nomf, cargof or tranf field.
- seq_num_2 - seq_num_2 of nomf, cargof or tranf field.
- seq_num_3 - seq_num_3 of nomf, cargof or tranf field.
- seq_num_4 - seq_num_4 of nomf, cargof or tranf field.

**Returns:** The method will return 1 if the field is read only otherwise 0.

**Throws**
- OException - OException

**AvsFunction:** SCRIPT_BulkNom_Manager_FieldIsReadOnly

**Example:** package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2, int sn3, int sn4) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2, sn3, sn4 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }

### `createCircularBookoutNom`

```java
public Nomination createCircularBookoutNom(int cargo_id, DealData deal_data1, DealData deal_data2) throws OException
```

The method will create a circular bookout nomination. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data1 - Receipt/delivery deal information for the nomination.
- deal_data2 - Receipt/delivery deal information for the nomination.

**Returns:** The circular bookout nomination on success. OException on failure.

**Throws**
- OException - OException will be thrown if the system fails to create the circular bookout nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateCircularBookout

**Example:** package com.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCircularNoms implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; DealData buyDealData = null; DealData sellDealData = null; Table cargoTable = null; try { bulk = BulkNomManager.create(); cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt("cargo_id", 1); buyDealData = DealData.createReceiptDealData(20001, 1, 146676); sellDealData = DealData.createDeliveryDealData(20002, 1, 146678); Nomination nom = bulk.createCircularBookoutNom(cargoId, buyDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); if(cargoTable != null) cargoTable.destroy(); if(buyDealData != null) DealData.destroy(buyDealData); if(sellDealData != null) DealData.destroy(sellDealData); } } }

### `convertNominationIntoCircularBookout`

```java
public OLF_RETURN_CODE convertNominationIntoCircularBookout(int delivery_id) throws OException
```

converts the existing offset nominations into a circular bookout nom ASSOCIATED_GUI_PROCESS: In cmotion workbench, on the nom listing, right click the nom and click "Convert To Offset Bookout" MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- delivery_id - the delivery id of the nom to be converted

**Returns:** OLF_RETURN_SUCCEED on success, OException otherwise

**Throws**
- OException - OException if the system fails to convert the nomination into a circular nom

**AvsFunction:** SCRIPT_BulkNomManager_ConvertNominationIntoCircularBookout

**Example:** package com.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleConvertCircularNom implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; DealData buyDealData = null; DealData sellDealData = null; Table cargoTable = null; try { bulk = BulkNomManager.create(); cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt("cargo_id", 1); buyDealData = DealData.createReceiptDealData(20001, 1, 146676); sellDealData = DealData.createDeliveryDealData(20002, 1, 146678); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.convertNominationIntoCircularBookout(manageId); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); if(cargoTable != null) cargoTable.destroy(); if(buyDealData != null) DealData.destroy(buyDealData); if(sellDealData != null) DealData.destroy(sellDealData); } } }

### `getManagedNominations`

```java
public Table getManagedNominations() throws OException
```

Method will return the table of delivery ids and its modified status which are currently managed by the bulk nom manager. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Return table of delivery ids and its modified status of all the nominations currently managed by the bulk nom manager. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_GetManagedNominationsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ViewBulkContentExample implements IScript { int deliveryId = 89592; public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoTable = null; Table nomTable = null; Table dealTable = null; try { bulk = BulkNomManager.create(); if (bulk.isOwned() == 1) { loadOwnedNoms(bulk); bulk.addGroup(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 1, -1, -1, -1); cargoTable = bulk.getManagedCargoIds(); nomTable = bulk.getManagedNominations(); dealTable = bulk.getManagedDeals(); cargoTable.viewTable(); nomTable.viewTable(); dealTable.viewTable(); } } finally { if (bulk != null) bulk.dispose(); if (cargoTable != null) cargoTable.dispose(); if (nomTable != null) nomTable.dispose(); if (dealTable != null) dealTable.dispose(); } } public void loadOwnedNoms(BulkNomManager bulk) throws OException { Table deliveryIds = null; int qid = 0; try { if (bulk.isOwned() == 1) { deliveryIds = Table.tableNew(); deliveryIds.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIds.addNumRows(1); deliveryIds.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(deliveryIds, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); } } finally { if (deliveryIds != null) deliveryIds.destroy(); if (qid > 0) Query.clear(qid); } } }

### `getManagedDeals`

```java
public Table getManagedDeals() throws OException
```

Method will return the table of deal numbers and its modified status which are currently managed by the bulk nom manager. MINIMUM_SYSTEM_VERSION: V14

**Returns:** Return table of deal numbers and its modified status of all the deals currently managed by the bulk nom manager. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_GetManagedDealsTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ViewBulkContentExample implements IScript { int deliveryId = 89592; public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoTable = null; Table nomTable = null; Table dealTable = null; try { bulk = BulkNomManager.create(); if (bulk.isOwned() == 1) { loadOwnedNoms(bulk); bulk.addGroup(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 1, -1, -1, -1); cargoTable = bulk.getManagedCargoIds(); nomTable = bulk.getManagedNominations(); dealTable = bulk.getManagedDeals(); cargoTable.viewTable(); nomTable.viewTable(); dealTable.viewTable(); } } finally { if (bulk != null) bulk.dispose(); if (cargoTable != null) cargoTable.dispose(); if (nomTable != null) nomTable.dispose(); if (dealTable != null) dealTable.dispose(); } } public void loadOwnedNoms(BulkNomManager bulk) throws OException { Table deliveryIds = null; int qid = 0; try { if (bulk.isOwned() == 1) { deliveryIds = Table.tableNew(); deliveryIds.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIds.addNumRows(1); deliveryIds.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(deliveryIds, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); } } finally { if (deliveryIds != null) deliveryIds.destroy(); if (qid > 0) Query.clear(qid); } } }

### `getOriginalFieldValue`

```java
public java.lang.String getOriginalFieldValue(int object_id, int field_id, java.lang.String info_name, int seq_num1, int seq_num2, int seq_num3, int seq_num4) throws OException
```

Get a field value as a string from the specified object, field, optionaly info field name, seq_num1 - identifying receipt or delivery deal, seq_num2 .. seq_num4. The object can be a delivery id or a cargo id. If seq nums do not apply to the object such as cargo it should be -1. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- object_id - the id of the object. for cargo it would be cargo id, for nom it would be delivery id
- field_id - identifies the NOMF, CARGOF, TRANF or PARCELF field
- info_name - For info fields, identifies the info field by name
- seq_num1 - deal selector: indicates receipt/delivery/sp rec/sp del with values (0/1/2/3) respectively. -1 if it does not apply to the object
- seq_num2 - identifies a ticket seq num (required only for measures)
- seq_num3 - seq num of entity such as measure, event, fee
- seq_num4 - Not used. Set to -1

**Returns:** The original value from the field as a string before it was modified, returns null and throws OException when field cannot be read.

**Throws**
- OException - OException when field cannot be returned

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalFieldValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OriginalValue implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int deliveryId = 15800908; bulk.loadNom(deliveryId); String value = bulk.getField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, 0, 0, -1, -1); bulk.setField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, "222", 0, -1, -1, -1); String oldvalue = bulk.getOriginalFieldValue(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, 0, 0, -1, -1); bulk.save(); bulk.dispose(); } }

### `addNominationsByQueryId`

```java
public OLF_RETURN_CODE addNominationsByQueryId(int query_id) throws OException
```

This function can not be used in pre process scripts where the bulk is created from its context. All nominations represented by the query id will be loaded into the BulkNomManager. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- query_id - query id

**Returns:** Returns OLF_RETURN_SUCCESS when able to load, or an error code, and throws OException, when not allowed to load, or when the loading attempt fails.

**Throws**
- OException - OException when cannot load nominations

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationsByQueryId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { static final int deliveryId = 20975; static final int deliveryId2 = 20976; public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); ids.destroy(); Query.clear(qid); } } public void loadAdditionalNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, deliveryId2); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.addNominationsByQueryId(qid); ids.destroy(); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; loadAdditionalNoms( bulk ) ; Nomination nom = bulk.getNomination( deliveryId2 ) ; Transaction tran = bulk.getReceiptTransaction( deliveryId2 ) ; } }

### `getOffsetDeliveryChainNomIdsForManagedNom`

```java
public Table getOffsetDeliveryChainNomIdsForManagedNom(int delivery_id) throws OException
```

Return a table of delivery ids to identify the nominations that are associated with the same offset delivery chain. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- delivery_id - delivery id

**Returns:** Returns a table of all delivery ids assoicate to the same offset delivery chain. The IDs would be negative if they have not been saved yet. This table should be free by the caller.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_GetOffsetDeliveryChainNomIdsForManagedNom

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { static final int deliveryId = 20975; public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms(bulk); Table offsetDeliveryNoms = bulk.getOffsetDeliveryChainNomIdsForManagedNom(deliveryId); offsetDeliveryNoms.viewTable(); offsetDeliveryNoms.destroy(); } public void loadOwnedNoms(BulkNomManager bulk) throws OException { Table deliveryIds = null; int qid = 0; try { if (bulk.isOwned() == 1) { deliveryIds = Table.tableNew(); deliveryIds.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIds.addNumRows(1); deliveryIds.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(deliveryIds, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); } } finally { if (deliveryIds != null) deliveryIds.destroy(); if (qid > 0) Query.clear(qid); } } }

### `setCircleBookoutFeeField`

```java
public OLF_RETURN_CODE setCircleBookoutFeeField(int delivery_id, TRANF_FIELD field_id, java.lang.String value) throws OException
```

sets the pricing fields of circle bookout fee on the nomination PREREQUISITES: The nomination must be loaded into the BulkNomManager before calling this method. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- delivery_id - delivery id of the nomination
- field_id - TRANF_FIELD enum of the field
- value - The value to set on the field, represented as a string.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the nomination or field is invalid.

**AvsFunction:** SCRIPT_BulkNomManager_SetCircleBookoutFeeField

**Example:** package com.olf.sample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; int deliveryId = 30006960; try { bulk = BulkNomManager.create(); bulk.loadNom(deliveryId); String fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); bulk.setCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE, "2.0"); fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); } finally { if(bulk != null) bulk.dispose(); } } }

### `getCircleBookoutFeeField`

```java
public java.lang.String getCircleBookoutFeeField(int delivery_id, TRANF_FIELD field_id) throws OException
```

get the pricing fields of circle bookout fee on the nomination PREREQUISITES: The nomination must be loaded into the BulkNomManager before calling this method. MINIMUM_SYSTEM_VERSION: V17

**Parameters**
- delivery_id - delivery id of the nomination
- field_id - TRANF_FIELD enum of the field value that needs to be retrieved

**Returns:** A string value on success. OException on failure.

**Throws**
- OException - OException if the nomination or field is invalid.

**AvsFunction:** SCRIPT_BulkNomManager_GetCircleBookoutFeeField

**Example:** package com.olf.sample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; int deliveryId = 30006960; try { bulk = BulkNomManager.create(); bulk.loadNom(deliveryId); String fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); bulk.setCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE, "2.0"); fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); } finally { if(bulk != null) bulk.dispose(); } } }

### `isNomVisible`

```java
public boolean isNomVisible(int delivery_id) throws OException
```

Given the delivery id, it will determine whether the given nomination is visible to the user MINIMUM_SYSTEM_VERSION: V16_1

**Parameters**
- delivery_id - the delivery id of the nomination

**Returns:** true or false on success. OException on failure

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNomManager_IsNomVisible

**Example:** package com.olf.sample; import com.olf.openjvs.*; public class CheckUserAccess implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); bulk.loadNom(239953); if(bulk.isNomVisible(239953)) { OConsole.oprint("Can access."); } else { OConsole.oprint("Can not access."); } } finally { if(bulk != null) bulk.dispose(); } } }

### `updateVesselManagementStatus`

```java
public OLF_RETURN_CODE updateVesselManagementStatus(int cargo_id, VESSEL_MANAGEMENT_STATUS_ENUM status, java.lang.String message) throws OException
```

updates the vessel management fields MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - cargo id of the cargo
- status - vessel management status to be updated
- message - vessel management message to be updated

**Returns:** OLF_RETURN_SUCCEED on success, OException on failure

**Throws**
- OException - OException can be thrown if bulk or cargo id is invalid or it fails to set the vessel management fields

**AvsFunction:** SCRIPT_BulkNomManager_UpdateVesselManagementStatus

**Example:** package com.custom.test; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.VESSEL_MANAGEMENT_STATUS_ENUM; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); bulk.loadCargoByQueryId(1135); bulk.updateVesselManagementStatus(12354, VESSEL_MANAGEMENT_STATUS_ENUM.VESSEL_REQUEST_SENT, "Sending vessel"); } finally { if (bulk != null) { bulk.dispose(); } } } }

### `getNominationField`

```java
public java.lang.String getNominationField(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The string value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Unit: " + unit); } } }

### `getOriginalNominationField`

```java
public java.lang.String getOriginalNominationField(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The string value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM, "GAL"); String unit = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Original Unit: " + unit); } } }

### `getNominationFieldInt`

```java
public int getNominationFieldInt(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The int value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int startDate = bulk.getNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Start Date: " + OCalendar.formatJd(startDate)); } } }

### `getOriginalNominationFieldInt`

```java
public int getOriginalNominationFieldInt(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The int value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE, "07/25/2011 Mo"); int startDate = bulk.getNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Start Date: " + OCalendar.formatJd(startDate)); startDate = bulk.getOriginalNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Original Start Date: " + OCalendar.formatJd(startDate)); } } }

### `getNominationFieldDouble`

```java
public double getNominationFieldDouble(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The double value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("BAV: " + bav); } } }

### `getOriginalNominationFieldDouble`

```java
public double getOriginalNominationFieldDouble(int delivery_id, NOMF_FIELD field) throws OException
```

Given the delivery id and field, gets the nomination's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.

**Returns:** The double value of the given NOMF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY, "5000"); double bav = bulk.getNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("Original BAV: " + bav); } } }

### `getNominationInfoField`

```java
public java.lang.String getNominationInfoField(int delivery_id, java.lang.String info_field_name) throws OException
```

Given the delivery id and info field name, gets the nomination info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- info_field_name - The nomination info field name.

**Returns:** The string value of the given nomination info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Load Number: " + loadNum); } } }

### `getOriginalNominationInfoField`

```java
public java.lang.String getOriginalNominationInfoField(int delivery_id, java.lang.String info_field_name) throws OException
```

Given the delivery id and info field name, gets the nomination's original info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- info_field_name - The nomination info field name.

**Returns:** The string value of the given nomination info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationInfoField(deliveryId, "Load Number", "11-20"); String loadNum = bulk.getNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Original Load Number: " + loadNum); } } }

### `setNominationField`

```java
public OLF_RETURN_CODE setNominationField(int delivery_id, NOMF_FIELD field, java.lang.String value) throws OException
```

Sets the value on a nomination field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- field - The field on the nomination.
- value - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetNominationField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM, "BBL"); } } }

### `setNominationInfoField`

```java
public OLF_RETURN_CODE setNominationInfoField(int delivery_id, java.lang.String info_field_name, java.lang.String value) throws OException
```

Sets the value on a nomination info field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.
- info_field_name - The nomination info field name.
- value - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetNominationInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationInfoField(deliveryId, "Load Number", "11-20"); } } }

### `getTicketField`

```java
public java.lang.String getTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The string value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit: " + unit); } } }

### `getTicketField`

```java
public java.lang.String getTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The string value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit: " + unit); } } }

### `getOriginalTicketField`

```java
public java.lang.String getOriginalTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The string value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0); String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Original Unit: " + unit); } } }

### `getOriginalTicketField`

```java
public java.lang.String getOriginalTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The string value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Unit: " + unit); } } }

### `getTicketFieldInt`

```java
public int getTicketFieldInt(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The int value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit Id: " + unit); } } }

### `getTicketFieldInt`

```java
public int getTicketFieldInt(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The int value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit Id: " + unit); } } }

### `getOriginalTicketFieldInt`

```java
public int getOriginalTicketFieldInt(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The int value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0); int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit Id: " + unit); unit = bulk.getOriginalTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Original Unit Id: " + unit); } } }

### `getOriginalTicketFieldInt`

```java
public int getOriginalTicketFieldInt(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The int value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit Id: " + unit); unit = bulk.getOriginalTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Unit Id: " + unit); } } }

### `getTicketFieldDouble`

```java
public double getTicketFieldDouble(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The double value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("BAV: " + bav); } } }

### `getTicketFieldDouble`

```java
public double getTicketFieldDouble(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The double value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("BAV: " + bav); } } }

### `getOriginalTicketFieldDouble`

```java
public double getOriginalTicketFieldDouble(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num) throws OException
```

Given the delivery id, field and seq num, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.

**Returns:** The double value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "5000", 0); double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("Original BAV: " + bav); } } }

### `getOriginalTicketFieldDouble`

```java
public double getOriginalTicketFieldDouble(int delivery_id, DELIVERY_TICKET_FIELD field, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, seq num and rec_del flag, gets the ticket's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The double value of the given DELIVERY_TICKET_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "5000", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original BAV: " + bav); } } }

### `getTicketInfoField`

```java
public java.lang.String getTicketInfoField(int delivery_id, java.lang.String info_field_name, int ticket_seq_num) throws OException
```

Given the delivery id, info field name and seq num, gets the ticket info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name
- ticket_seq_num - The seq num of the ticket.

**Returns:** The string value of the given ticket info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Load Number: " + loadNum); } } }

### `getTicketInfoField`

```java
public java.lang.String getTicketInfoField(int delivery_id, java.lang.String info_field_name, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name, seq num and rec_del flag, gets the ticket info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The string value of the given ticket info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Load Number: " + loadNum); } } }

### `getOriginalTicketInfoField`

```java
public java.lang.String getOriginalTicketInfoField(int delivery_id, java.lang.String info_field_name, int ticket_seq_num) throws OException
```

Given the delivery id, info field name and seq num, gets the ticket's original info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name
- ticket_seq_num - The seq num of the ticket.

**Returns:** The string value of the given ticket info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0); String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Original Load Number: " + loadNum); } } }

### `getOriginalTicketInfoField`

```java
public java.lang.String getOriginalTicketInfoField(int delivery_id, java.lang.String info_field_name, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name, seq num and rec_del flag, gets the ticket's original info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** The string value of the given ticket info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Load Number: " + loadNum); } } }

### `setTicketField`

```java
public OLF_RETURN_CODE setTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, java.lang.String value, int ticket_seq_num) throws OException
```

Sets the value on a ticket field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- value - The value to set it to.
- ticket_seq_num - The seq num of the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "1000", 0); } } }

### `setTicketField`

```java
public OLF_RETURN_CODE setTicketField(int delivery_id, DELIVERY_TICKET_FIELD field, java.lang.String value, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Sets the value on a ticket field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- field - The field on the ticket.
- value - The value to set it to.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetTicketField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "1000", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `setTicketInfoField`

```java
public OLF_RETURN_CODE setTicketInfoField(int delivery_id, java.lang.String info_field_name, java.lang.String value, int ticket_seq_num) throws OException
```

Sets the value on a ticket info field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name.
- value - The value to set it to.
- ticket_seq_num - The seq num of the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0); } } }

### `setTicketInfoField`

```java
public OLF_RETURN_CODE setTicketInfoField(int delivery_id, java.lang.String info_field_name, java.lang.String value, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Sets the value on a ticket info field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- info_field_name - The ticket info field name.
- value - The value to set it to.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetTicketInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `addTicket`

```java
public int addTicket(int delivery_id) throws OException
```

Given the delivery id, adds the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.

**Returns:** The seq num of the ticket that was added. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicket

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); } } }

### `addTicket`

```java
public int addTicket(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, adds the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- rec_del - Deal selector for the ticket.

**Returns:** The seq num of the ticket that was added. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicket

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `deleteTicket`

```java
public OLF_RETURN_CODE deleteTicket(int delivery_id, int ticket_seq_num) throws OException
```

Given the delivery id and seq num, deletes the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- ticket_seq_num - The seq num of the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteTicket

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); bulk.deleteTicket(deliveryId, ticketSeqNum); } } }

### `deleteTicket`

```java
public OLF_RETURN_CODE deleteTicket(int delivery_id, int ticket_seq_num, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, seq num and rec_del flag, deletes the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- ticket_seq_num - The seq num of the ticket.
- rec_del - Deal selector for the ticket.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteTicket

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteTicket(deliveryId, ticketSeqNum, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getTicketCount`

```java
public int getTicketCount(int delivery_id) throws OException
```

Given the delivery id, get the ticket count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.

**Returns:** The number of tickets. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); int ticketCount = bulk.getTicketCount(deliveryId); OConsole.oprint("Ticket count: " + ticketCount); } } }

### `getTicketCount`

```java
public int getTicketCount(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, get the ticket count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The ticket delivery id.
- rec_del - Deal selector for the ticket.

**Returns:** The number of tickets. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetTicketCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int ticketCount = bulk.getTicketCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Ticket count: " + ticketCount); } } }

### `addNominationMeasure`

```java
public int addNominationMeasure(int delivery_id) throws OException
```

Given the delivery id, adds the measure with the source as a delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.

**Returns:** The index of the measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); } } }

### `addNominationMeasure`

```java
public int addNominationMeasure(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, adds the measure with the source as a delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- rec_del - Deal selector for the measure.

**Returns:** The index of the measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `deleteNominationMeasure`

```java
public OLF_RETURN_CODE deleteNominationMeasure(int delivery_id, int measure_index) throws OException
```

Given the delivery id and index, deletes the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- measure_index - The index of the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteNominationMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); bulk.deleteNominationMeasure(deliveryId, measureIndex); } } }

### `deleteNominationMeasure`

```java
public OLF_RETURN_CODE deleteNominationMeasure(int delivery_id, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, index and rec_del flag, deletes the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteNominationMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteNominationMeasure(deliveryId, measureIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getNominationMeasureCount`

```java
public int getNominationMeasureCount(int delivery_id) throws OException
```

Given the delivery id, get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.

**Returns:** The number of measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); int measureCount = bulk.getNominationMeasureCount(deliveryId); OConsole.oprint("Measure count: " + measureCount); } } }

### `getNominationMeasureCount`

```java
public int getNominationMeasureCount(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- rec_del - Deal selector for the measure.

**Returns:** The number of measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureCount = bulk.getNominationMeasureCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure count: " + measureCount); } } }

### `getNominationMeasureField`

```java
public java.lang.String getNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The string value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); } } }

### `getNominationMeasureField`

```java
public java.lang.String getNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The string value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }

### `getOriginalNominationMeasureField`

```java
public java.lang.String getOriginalNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The string value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getOriginalNominationMeasureField`

```java
public java.lang.String getOriginalNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The string value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getNominationMeasureFieldInt`

```java
public int getNominationMeasureFieldInt(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The int value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); } } }

### `getNominationMeasureFieldInt`

```java
public int getNominationMeasureFieldInt(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The int value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }

### `getOriginalNominationMeasureFieldInt`

```java
public int getOriginalNominationMeasureFieldInt(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The int value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getOriginalNominationMeasureFieldInt`

```java
public int getOriginalNominationMeasureFieldInt(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The int value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getNominationMeasureFieldDouble`

```java
public double getNominationMeasureFieldDouble(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The double value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Value: " + value); } } }

### `getNominationMeasureFieldDouble`

```java
public double getNominationMeasureFieldDouble(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The double value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetNominationMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); } } }

### `getOriginalNominationMeasureFieldDouble`

```java
public double getOriginalNominationMeasureFieldDouble(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index) throws OException
```

Given the delivery id, field and index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.

**Returns:** The double value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, "100.0", 0); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Value: " + value); value = bulk.getOriginalNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Original Value: " + value); } } }

### `getOriginalNominationMeasureFieldDouble`

```java
public double getOriginalNominationMeasureFieldDouble(int delivery_id, NOMINATION_MEASURE_FIELD field, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The double value of the given nomination measure field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalNominationMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, "100.0", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); value = bulk.getOriginalNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Value: " + value); } } }

### `setNominationMeasureField`

```java
public OLF_RETURN_CODE setNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, java.lang.String value, int measure_index) throws OException
```

Given the delivery id, field and index, sets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- value - The value to set it to.
- measure_index - The index of the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); } } }

### `setNominationMeasureField`

```java
public OLF_RETURN_CODE setNominationMeasureField(int delivery_id, NOMINATION_MEASURE_FIELD field, java.lang.String value, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag sets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- value - The value to set it to.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetNominationMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `addObservedMeasure`

```java
public int addObservedMeasure(int delivery_id, int ticket_index) throws OException
```

Given the delivery id and ticket_index, adds the measure to the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.

**Returns:** The index of the measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddObservedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); } } }

### `addObservedMeasure`

```java
public int addObservedMeasure(int delivery_id, int ticket_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, ticket index and rec_del flag, adds the measure to the ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.
- rec_del - Deal selector for the measure.

**Returns:** The index of the measure. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddObservedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `deleteObservedMeasure`

```java
public OLF_RETURN_CODE deleteObservedMeasure(int delivery_id, int ticket_index, int measure_index) throws OException
```

Given the delivery id, ticket index and measure index, deletes the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteObservedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); bulk.deleteObservedMeasure(deliveryId, ticketIndex, measureIndex); } } }

### `deleteObservedMeasure`

```java
public OLF_RETURN_CODE deleteObservedMeasure(int delivery_id, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, ticket index, measure index and rec_del flag, deletes the measure. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteObservedMeasure

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteObservedMeasure(deliveryId, ticketIndex, measureIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getObservedMeasureCount`

```java
public int getObservedMeasureCount(int delivery_id, int ticket_index) throws OException
```

Given the delivery id and ticket index, get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.

**Returns:** The number of measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); int measureCount = bulk.getObservedMeasureCount(deliveryId, ticketIndex); OConsole.oprint("Measure count: " + measureCount); } } }

### `getObservedMeasureCount`

```java
public int getObservedMeasureCount(int delivery_id, int ticket_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, ticket index and rec_del flag, get the measure count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- ticket_index - The index of the ticket.
- rec_del - Deal selector for the measure.

**Returns:** The number of measures. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int measureCount = bulk.getObservedMeasureCount(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure count: " + measureCount); } } }

### `getObservedMeasureField`

```java
public java.lang.String getObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The string value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); } } }

### `getObservedMeasureField`

```java
public java.lang.String getObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The string value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }

### `getOriginalObservedMeasureField`

```java
public java.lang.String getOriginalObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The string value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getOriginalObservedMeasureField`

```java
public java.lang.String getOriginalObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The string value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getObservedMeasureFieldInt`

```java
public int getObservedMeasureFieldInt(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The int value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); } } }

### `getObservedMeasureFieldInt`

```java
public int getObservedMeasureFieldInt(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The int value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }

### `getOriginalObservedMeasureFieldInt`

```java
public int getOriginalObservedMeasureFieldInt(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The int value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getOriginalObservedMeasureFieldInt`

```java
public int getOriginalObservedMeasureFieldInt(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The int value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }

### `getObservedMeasureFieldDouble`

```java
public double getObservedMeasureFieldDouble(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The double value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Value: " + value); } } }

### `getObservedMeasureFieldDouble`

```java
public double getObservedMeasureFieldDouble(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The double value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetObservedMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); } } }

### `getOriginalObservedMeasureFieldDouble`

```java
public double getOriginalObservedMeasureFieldDouble(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** The double value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, "100.0", 0, 0); double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Value: " + value); value = bulk.getOriginalObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Original Value: " + value); } } }

### `getOriginalObservedMeasureFieldDouble`

```java
public double getOriginalObservedMeasureFieldDouble(int delivery_id, OBSERVED_MEASURE_FIELD field, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag gets the measure's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** The double value of the given OBSERVED_MEASURE_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalObservedMeasureFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, "100.0", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); value = bulk.getOriginalObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Value: " + value); } } }

### `setObservedMeasureField`

```java
public OLF_RETURN_CODE setObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, java.lang.String value, int ticket_index, int measure_index) throws OException
```

Given the delivery id, field, ticket index and measure index, sets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- value - The value to set it to.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ){ bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); } } }

### `setObservedMeasureField`

```java
public OLF_RETURN_CODE setObservedMeasureField(int delivery_id, OBSERVED_MEASURE_FIELD field, java.lang.String value, int ticket_index, int measure_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, ticket index, measure index and rec_del flag sets the measure's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The measure delivery id.
- field - The field on the measure.
- value - The value to set it to.
- ticket_index - The index of the ticket.
- measure_index - The index of the measure.
- rec_del - Deal selector for the measure.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetObservedMeasureField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getCargoField`

```java
public java.lang.String getCargoField(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The string value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetCargoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, "Updated Cargo Name"); String cargoName = bulk.getCargoField(cargoId,CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Cargo Name: " + cargoName); String originalCargoName = bulk.getOriginalCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Original Cargo Name: " + originalCargoName); } } }

### `getOriginalCargoField`

```java
public java.lang.String getOriginalCargoField(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The string value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalCargoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, "Updated Cargo Name"); String cargoName = bulk.getCargoField(cargoId,CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Cargo Name: " + cargoName); String originalCargoName = bulk.getOriginalCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Original Cargo Name: " + originalCargoName); } } }

### `getCargoFieldInt`

```java
public int getCargoFieldInt(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The int value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetCargoFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY, "cMotion Test"); int strategy = bulk.getCargoFieldInt(cargoId,CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Strategy: " + strategy); int originalStrategy = bulk.getOriginalCargoFieldInt(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Original Strategy: " + originalStrategy); } } }

### `getOriginalCargoFieldInt`

```java
public int getOriginalCargoFieldInt(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The int value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalCargoFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY, "cMotion Test"); int strategy = bulk.getCargoFieldInt(cargoId,CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Strategy: " + strategy); int originalStrategy = bulk.getOriginalCargoFieldInt(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Original Strategy: " + originalStrategy); } } }

### `getCargoFieldDouble`

```java
public double getCargoFieldDouble(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The double value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetCargoFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_LAYTIME, "321.123"); double laytime = bulk.getCargoFieldDouble(cargoId,CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Laytime: " + laytime); double originalLaytime = bulk.getOriginalCargoFieldDouble(cargoId, CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Original Laytime: " + originalLaytime); } } }

### `getOriginalCargoFieldDouble`

```java
public double getOriginalCargoFieldDouble(int cargo_id, CARGOF_FIELD field) throws OException
```

Given the cargo id and field, gets the cargo's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.

**Returns:** The double value of the given CARGOF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalCargoFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_LAYTIME, "321.123"); double laytime = bulk.getCargoFieldDouble(cargoId,CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Laytime: " + laytime); double originalLaytime = bulk.getOriginalCargoFieldDouble(cargoId, CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Original Laytime: " + originalLaytime); } } }

### `getCargoInfoField`

```java
public java.lang.String getCargoInfoField(int cargo_id, java.lang.String info_field_name) throws OException
```

Given the cargo id and info field name, gets the cargo info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- info_field_name - The cargo info field name.

**Returns:** The string value of the given cargo info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetCargoInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { String infoField = "Test Info"; bulk.setCargoInfoField(cargoId, infoField, "ABC"); String infoFieldString = bulk.getCargoInfoField(cargoId, infoField); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalCargoInfoField(cargoId, infoField); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `getOriginalCargoInfoField`

```java
public java.lang.String getOriginalCargoInfoField(int cargo_id, java.lang.String info_field_name) throws OException
```

Given the cargo id and info field name, gets the cargo's original info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- info_field_name - The cargo info field name.

**Returns:** The string value of the given cargo info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalCargoInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { String infoField = "Test Info"; bulk.setCargoInfoField(cargoId, infoField, "ABC"); String infoFieldString = bulk.getCargoInfoField(cargoId, infoField); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalCargoInfoField(cargoId, infoField); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `setCargoField`

```java
public OLF_RETURN_CODE setCargoField(int cargo_id, CARGOF_FIELD field, java.lang.String edit_string) throws OException
```

Sets the value on a cargo field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- field - The field on the cargo.
- edit_string - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetCargoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, "Updated Cargo Name"); String cargoName = bulk.getCargoField(cargoId,CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Cargo Name: " + cargoName); String originalCargoName = bulk.getOriginalCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Original Cargo Name: " + originalCargoName); } } }

### `setCargoInfoField`

```java
public OLF_RETURN_CODE setCargoInfoField(int cargo_id, java.lang.String info_field_name, java.lang.String field_string) throws OException
```

Sets the value on a cargo info field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.
- info_field_name - The cargo info field name.
- field_string - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetCargoInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { String infoField = "Test Info"; bulk.setCargoInfoField(cargoId, infoField, "ABC"); String infoFieldString = bulk.getCargoInfoField(cargoId, infoField); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalCargoInfoField(cargoId, infoField); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `getTransitTransactionForCargo`

```java
public Transaction getTransitTransactionForCargo(int cargo_id) throws OException
```

Gets the transit tranaction object on the cargo. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - The cargo id.

**Returns:** On success returns the transaction. On failure returns null and throws OException with explanation of cause. Note, this only returns the validated transit deal. If the cargo only has a transit template deal or it's a non transit cargo, it returns null.

**Throws**
- OException - OException when transaction cannot be returned.

**AvsFunction:** SCRIPT_BulkNomManager_GetTransitTransactionForCargo

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Transaction tran = bulk.getTransitTransactionForCargo(cargoId); OConsole.oprint("Cargo Transit Deal: " + tran.getInsFromTran().getDealNum()); } } }

### `isTransitLoadNom`

```java
public boolean isTransitLoadNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if a transit deal is on the load side of the nomination. For planned nominations, the deal doesn't need to be set to determine this. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsTransitLoadNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isTransitDischargeNom`

```java
public boolean isTransitDischargeNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if a transit deal is on the discharge side of the nomination. For planned nominations, the deal doesn't need to be set to determine this. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsTransitDischargeNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isStorageInjectionNom`

```java
public boolean isStorageInjectionNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if a storage deal is on the injection side of the nomination. For planned nominations, the deal doesn't need to be set to determine this. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsStorageInjectionNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isStorageWithdrawalNom`

```java
public boolean isStorageWithdrawalNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if a storage deal is on the withdrawal side of the nomination. For planned nominations, the deal doesn't need to be set to determine this. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsStorageWithdrawalNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isTransitGainNom`

```java
public boolean isTransitGainNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if it's a gain nomination with a transit deal. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsTransitGainNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isTransitLossNom`

```java
public boolean isTransitLossNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if it's a loss nomination with a transit deal. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsTransitLossNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isStorageGainNom`

```java
public boolean isStorageGainNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if it's a gain nomination with a storage deal. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsStorageGainNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `isStorageLossNom`

```java
public boolean isStorageLossNom(int delivery_id) throws OException
```

Given the delivery id, it will determine if it's a loss nomination with a storage deal. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The nomination delivery id.

**Returns:** True or false on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to retrieve value.

**AvsFunction:** SCRIPT_BulkNomManager_IsStorageLossNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }

### `addNominationDeliveryEvent`

```java
public int addNominationDeliveryEvent(int delivery_id) throws OException
```

Given the delivery id, adds the delivery event with the source as a delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); } } }

### `addNominationDeliveryEvent`

```java
public int addNominationDeliveryEvent(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, adds the delivery event with the source as a delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- rec_del - Deal selector for the delivery event.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getDeliveryEventField`

```java
public java.lang.String getDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The string value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); } } }

### `getDeliveryEventField`

```java
public java.lang.String getDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The string value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); } } }

### `getOriginalDeliveryEventField`

```java
public java.lang.String getOriginalDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The string value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }

### `getOriginalDeliveryEventField`

```java
public java.lang.String getOriginalDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The string value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }

### `getDeliveryEventFieldInt`

```java
public int getDeliveryEventFieldInt(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The int value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int sourceId = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 0); OConsole.oprint("Source Id: " + sourceId); } } }

### `getDeliveryEventFieldInt`

```java
public int getDeliveryEventFieldInt(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The int value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int sourceId = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Source Id: " + sourceId); } } }

### `getOriginalDeliveryEventFieldInt`

```java
public int getOriginalDeliveryEventFieldInt(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The int value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); int eventType = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }

### `getOriginalDeliveryEventFieldInt`

```java
public int getOriginalDeliveryEventFieldInt(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The int value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int eventType = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }

### `getDeliveryEventFieldDouble`

```java
public double getDeliveryEventFieldDouble(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The double value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { // note, there are currently no double fields for delivery events double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); } } }

### `getDeliveryEventFieldDouble`

```java
public double getDeliveryEventFieldDouble(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The double value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { // note, there are currently no double fields for delivery events double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); } } }

### `getOriginalDeliveryEventFieldDouble`

```java
public double getOriginalDeliveryEventFieldDouble(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index) throws OException
```

Given the delivery id, field and index, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.

**Returns:** The double value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); // Note there are currently no double delivery event fields double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }

### `getOriginalDeliveryEventFieldDouble`

```java
public double getOriginalDeliveryEventFieldDouble(int delivery_id, DELIVERY_EVENT_FIELD field, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the delivery event's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** The double value of the given delivery event field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalDeliveryEventFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); // Note there are currently no double delivery event fields double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }

### `setDeliveryEventField`

```java
public OLF_RETURN_CODE setDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, java.lang.String value, int delivery_event_index) throws OException
```

Given the delivery id, field and index, sets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- value - The value to set it to.
- delivery_event_index - The index of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); } } }

### `setDeliveryEventField`

```java
public OLF_RETURN_CODE setDeliveryEventField(int delivery_id, DELIVERY_EVENT_FIELD field, java.lang.String value, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, sets the delivery event's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- field - The field on the delivery event.
- value - The value to set it to.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetDeliveryEventField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `deleteDeliveryEvent`

```java
public OLF_RETURN_CODE deleteDeliveryEvent(int delivery_id, int delivery_event_index) throws OException
```

Given the delivery id and index, deletes the delivery event. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- delivery_event_index - The index of the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); bulk.deleteDeliveryEvent(deliveryId, eventIndex); } } }

### `deleteDeliveryEvent`

```java
public OLF_RETURN_CODE deleteDeliveryEvent(int delivery_id, int delivery_event_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, index and rec_del flag, deletes the delivery event. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- delivery_event_index - The index of the delivery event.
- rec_del - Deal selector for the delivery event.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteDeliveryEvent(deliveryId, eventIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getDeliveryEventCount`

```java
public int getDeliveryEventCount(int delivery_id) throws OException
```

Given the delivery id, get the delivery event count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.

**Returns:** The number of delivery events. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); int eventCount = bulk.getDeliveryEventCount(deliveryId); OConsole.oprint("Delivery event count: " + eventCount); } } }

### `getDeliveryEventCount`

```java
public int getDeliveryEventCount(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, get the delivery event count. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- rec_del - Deal selector for the delivery event.

**Returns:** The number of delivery events. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetDeliveryEventCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int eventCount = bulk.getDeliveryEventCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Delivery event count: " + eventCount); } } }

### `addTicketDeliveryEvent`

```java
public int addTicketDeliveryEvent(int delivery_id, int ticket_index) throws OException
```

Given the delivery id and ticket index, adds the delivery event with the source as a delivery ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- ticket_index - The index of the ticket to use as the delivery event's source.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicketDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int ticketEventIndex = bulk.addTicketDeliveryEvent(deliveryId, ticketIndex); } } }

### `addTicketDeliveryEvent`

```java
public int addTicketDeliveryEvent(int delivery_id, int ticket_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, ticket index and rec_del flag, adds the delivery event with the source as a delivery ticket. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The delivery event delivery id.
- ticket_index - The index of the ticket the to use as the delivery event's source.
- rec_del - Deal selector for the delivery event.

**Returns:** The index of the delivery event. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicketDeliveryEvent

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int ticketEventIndex = bulk.addTicketDeliveryEvent(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getParcelField`

```java
public java.lang.String getParcelField(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The string value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetParcelField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT, "1som"); String offset = bulk.getParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Pymt Date Offset: " + offset); String originalOffset = bulk.getOriginalParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Pymt Date Offset: " + originalOffset); } } }

### `getOriginalParcelField`

```java
public java.lang.String getOriginalParcelField(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The string value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalParcelField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT, "1som"); String offset = bulk.getParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Pymt Date Offset: " + offset); String originalOffset = bulk.getOriginalParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Pymt Date Offset: " + originalOffset); } } }

### `getParcelFieldInt`

```java
public int getParcelFieldInt(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The int value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetParcelFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT, "5"); int rounding = bulk.getParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Price Rounding: " + rounding); int originalRounding = bulk.getOriginalParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Price Rounding: " + originalRounding); } } }

### `getOriginalParcelFieldInt`

```java
public int getOriginalParcelFieldInt(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The int value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalParcelFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT, "5"); int rounding = bulk.getParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Price Rounding: " + rounding); int originalRounding = bulk.getOriginalParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Price Rounding: " + originalRounding); } } }

### `getParcelFieldDouble`

```java
public double getParcelFieldDouble(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The double value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetParcelFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT, "500.0"); double quantity = bulk.getParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Quantity: " + quantity); double originalQuantity = bulk.getOriginalParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Quantity: " + originalQuantity); } } }

### `getOriginalParcelFieldDouble`

```java
public double getOriginalParcelFieldDouble(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field and rec_del flag, gets the parcel's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.

**Returns:** The double value of the given PARCELF_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalParcelFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT, "500.0"); double quantity = bulk.getParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Quantity: " + quantity); double originalQuantity = bulk.getOriginalParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Quantity: " + originalQuantity); } } }

### `getParcelInfoField`

```java
public java.lang.String getParcelInfoField(int delivery_id, java.lang.String info_field_name, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name and rec_del flag, gets the parcel info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- info_field_name - The parcel info field name.
- rec_del - Deal selector for the parcel.

**Returns:** The string value of the given parcel info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetParcelInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String infoField = "ParcelF"; bulk.setParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT, "11-20"); String infoFieldString = bulk.getParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `getOriginalParcelInfoField`

```java
public java.lang.String getOriginalParcelInfoField(int delivery_id, java.lang.String info_field_name, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name and rec_del flag, gets the parcel's original info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- info_field_name - The parcel info field name.
- rec_del - Deal selector for the parcel.

**Returns:** The string value of the given parcel info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalParcelInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String infoField = "ParcelF"; bulk.setParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT, "11-20"); String infoFieldString = bulk.getParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `setParcelField`

```java
public OLF_RETURN_CODE setParcelField(int delivery_id, PARCELF_FIELD field, TRANSPORT_TYPE_ENUM rec_del, java.lang.String edit_string) throws OException
```

Sets the value on a parcel field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- field - The field on the parcel.
- rec_del - Deal selector for the parcel.
- edit_string - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetParcelField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT, "1som"); String offset = bulk.getParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Pymt Date Offset: " + offset); String originalOffset = bulk.getOriginalParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Pymt Date Offset: " + originalOffset); } } }

### `setParcelInfoField`

```java
public OLF_RETURN_CODE setParcelInfoField(int delivery_id, java.lang.String info_field_name, TRANSPORT_TYPE_ENUM rec_del, java.lang.String field_string) throws OException
```

Sets the value on a parcel info field. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The parcel delivery id.
- info_field_name - The parcel info field name.
- rec_del - Deal selector for the parcel.
- field_string - The value to set it to.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetParcelInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String infoField = "ParcelF"; bulk.setParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT, "11-20"); String infoFieldString = bulk.getParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }

### `createTransitGainLossNom`

```java
public Nomination createTransitGainLossNom(int cargo_id, GAIN_LOSS_ENUM gain_loss, int date) throws OException
```

Creates a cMotion transit gain or loss nomination.

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- gain_loss - Indicator to create a gain or loss nomination.
- date - Movement date to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateTransitGainLossNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination gainNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.GAIN, OCalendar.parseString("07/12/2011")); Nomination lossNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.LOSS, OCalendar.parseString("07/12/2011")); bulk.save(); OConsole.oprint("Created gain with delivery ID: " + gainNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created loss with delivery ID: " + lossNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createTransitGainLossNom`

```java
public Nomination createTransitGainLossNom(int cargo_id, GAIN_LOSS_ENUM gain_loss, int date, int location_id) throws OException
```

Creates a cMotion transit gain or loss nomination. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- gain_loss - Indicator to create a gain or loss nomination.
- date - Movement date to be used on the nomination.
- location_id - Location to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateTransitGainLossNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int transitTemplateDeal = 451874; try ( BulkNomManager bulk = BulkNomManager.create(); Table newCargo = bulk.createCargo(transitTemplateDeal); ) { int cargoId = newCargo.getInt("cargo_id", newCargo.getNumRows()); Nomination gainNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.GAIN, OCalendar.parseString("07/12/2011"), 46472); Nomination lossNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.LOSS, OCalendar.parseString("07/12/2011"), 46472); bulk.save(); OConsole.oprint("Created gain with delivery ID: " + gainNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created loss with delivery ID: " + lossNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `getFeeField`

```java
public java.lang.String getFeeField(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The string value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeDef = bulk.getFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def: " + feeDef); } } }

### `getOriginalFeeField`

```java
public java.lang.String getOriginalFeeField(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The string value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String feeDef = bulk.getFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def: " + feeDef); feeDef = bulk.getOriginalFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Def: " + feeDef); } } }

### `getFeeFieldInt`

```java
public int getFeeFieldInt(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The int value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetFeeFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int feeDefInt = bulk.getFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def Integer: " + feeDefInt); } } }

### `getOriginalFeeFieldInt`

```java
public int getOriginalFeeFieldInt(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The int value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalFeeFieldInt

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int feeDefInt = bulk.getFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def Int: " + feeDefInt); feeDefInt = bulk.getOriginalFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Def Int: " + feeDefInt); } } }

### `getFeeFieldDouble`

```java
public double getFeeFieldDouble(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The double value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetFeeFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, "50.50", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); double fee = bulk.getFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee: " + fee); } } }

### `getOriginalFeeFieldDouble`

```java
public double getOriginalFeeFieldDouble(int delivery_id, FEE_PARM_FIELD field, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, gets the fee's original field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The double value of the given FEE_PARM_FIELD. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalFeeFieldDouble

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, "50.50", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double fee = bulk.getFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee: " + fee); fee = bulk.getOriginalFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee: " + fee); } } }

### `getFeeInfoField`

```java
public java.lang.String getFeeInfoField(int delivery_id, java.lang.String info_field_name, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name, index and rec_del flag, gets the fee info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- info_field_name - The fee info field name.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The string value of the given fee info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeInfo = bulk.getFeeInfoField(deliveryId, "Bulk_Fee_Info", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Info: " + feeInfo); } } }

### `getOriginalFeeInfoField`

```java
public java.lang.String getOriginalFeeInfoField(int delivery_id, java.lang.String info_field_name, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field name, index and rec_del flag, gets the original fee info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- info_field_name - The fee info field name.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** The string value of the given fee info field. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs retrieving the value.

**AvsFunction:** SCRIPT_BulkNomManager_GetOriginalFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeInfo = bulk.getFeeInfoField(deliveryId, "Bulk_Fee_Info", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Info: " + feeInfo); feeInfo = bulk.getOriginalFeeInfoField(deliveryId, "Bulk_Fee_Info", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Info: " + feeInfo); } } }

### `setFeeField`

```java
public OLF_RETURN_CODE setFeeField(int delivery_id, FEE_PARM_FIELD field, java.lang.String value, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, field, index, and rec_del flag, sets the fee's field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- field - The field on the fee.
- value - The value to set it to.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetFeeField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `setFeeInfoField`

```java
public OLF_RETURN_CODE setFeeInfoField(int delivery_id, java.lang.String info_field_name, java.lang.String value, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, info field, index, and rec_del flag, sets the fee info field value. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- info_field_name - The fee info field name.
- value - The value to set it to.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or failed to set value on field.

**AvsFunction:** SCRIPT_BulkNomManager_SetFeeInfoField

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `addNominationFee`

```java
public int addNominationFee(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, adds the fee with the delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- rec_del - Deal selector for the fee.

**Returns:** The index of the fee. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `addNominationFee`

```java
public int addNominationFee(int delivery_id, TRANSPORT_TYPE_ENUM rec_del, int copy_fee_index) throws OException
```

Given the delivery id, rec_del flag and copy_fee_index, adds the fee with the delivery id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- rec_del - Deal selector for the fee.
- copy_fee_index - Fee seq num of an existing fee. The new fee added will copy its data from this fee.

**Returns:** The index of the fee. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddNominationFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int anotherFeeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT, feeIndex); } } }

### `addTicketFee`

```java
public int addTicketFee(int delivery_id, int ticket_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, ticket index and rec_del flag, adds the fee with the ticket id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- ticket_index - The ticket index.
- rec_del - Deal selector for the fee.

**Returns:** The index of the fee. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicketFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `addTicketFee`

```java
public int addTicketFee(int delivery_id, int ticket_index, TRANSPORT_TYPE_ENUM rec_del, int copy_fee_index) throws OException
```

Given the delivery id, ticket index, rec_del flag and copy_fee_index, adds the fee with the ticket id. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- ticket_index - The ticket index.
- rec_del - Deal selector for the fee.
- copy_fee_index - Fee seq num of an existing fee. The new fee added will copy its data from this fee.

**Returns:** The index of the fee. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddTicketFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int anotherFeeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT, feeIndex); } } }

### `deleteFee`

```java
public OLF_RETURN_CODE deleteFee(int delivery_id, int fee_index, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id, index and rec_del flag, deletes the fee. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- fee_index - The index of the fee.
- rec_del - Deal selector for the fee.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteFee

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteFee(deliveryId, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }

### `getFeeCount`

```java
public int getFeeCount(int delivery_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Given the delivery id and rec_del flag, get the total fee count of the financial side where the delivery id resides. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- delivery_id - The fee delivery id.
- rec_del - Deal selector for the fee.

**Returns:** The number of fees. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetFeeCount

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeCount = bulk.getFeeCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee count: " + feeCount); } } }

### `createOneSidedPlannedNonTransitNom`

```java
public Nomination createOneSidedPlannedNonTransitNom(int cargo_id, DealData deal_data) throws OException
```

Creates a planned cMotion nomination for a non transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data - Receipt/delivery deal information for the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateOneSidedPlannedNonTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); DealData buyDealData = DealData.createReceiptDealData(452480, 1, 1310931); DealData sellDealData = DealData.createDeliveryDealData(452481, 1, 1310932); ) { int cargoId = cargoTable.getInt(1, 1); bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_PIPELINE, "Waterborne Products"); Nomination buyPlannedNom = bulk.createOneSidedPlannedNonTransitNom(cargoId, buyDealData); Nomination sellPlannedNom = bulk.createOneSidedPlannedNonTransitNom(cargoId, sellDealData); int manageId = bulk.getManagedIDForNomination(buyPlannedNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(sellPlannedNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created planned buy nom with delivery ID: " + buyPlannedNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created planned sell nom with delivery ID: " + sellPlannedNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createOneSidedPlannedTransitNom`

```java
public Nomination createOneSidedPlannedTransitNom(int cargo_id, TRANSPORT_TYPE_ENUM rec_del) throws OException
```

Creates a planned cMotion nomination for the transit cargo. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- rec_del - Indicator to put the transit deal from the cargo on the receipt/delivery side of the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateOneSidedPlannedTransitNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createOneSidedPlannedTransitNom`

```java
public Nomination createOneSidedPlannedTransitNom(int cargo_id, TRANSPORT_TYPE_ENUM rec_del, int date) throws OException
```

Creates a planned cMotion nomination for the transit cargo. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- rec_del - Indicator to put the transit deal from the cargo on the receipt/delivery side of the nomination.
- date - Movement date to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateOneSidedPlannedTransitNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT, OCalendar.parseString("07/12/2011")); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createOneSidedPlannedTransitNom`

```java
public Nomination createOneSidedPlannedTransitNom(int cargo_id, TRANSPORT_TYPE_ENUM rec_del, int date, int location_id) throws OException
```

Creates a planned cMotion nomination for the transit cargo. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- rec_del - Indicator to put the transit deal from the cargo on the receipt/delivery side of the nomination.
- date - Movement date to be used on the nomination.
- location_id - Location to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateOneSidedPlannedTransitNom

**Example:** package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT, OCalendar.parseString("07/12/2011"), 46472); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createTransitNom`

```java
public Nomination createTransitNom(int cargo_id, DealData deal_data) throws OException
```

Creates a cMotion nomination for a transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data - Receipt/delivery deal information for the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData buyDealData = DealData.createReceiptDealData(452480, 1, 1310931); DealData sellDealData = DealData.createDeliveryDealData(452481, 1, 1310932); ) { Nomination loadNom = bulk.createTransitNom(cargoId, buyDealData); Nomination dischargeNom = bulk.createTransitNom(cargoId, sellDealData); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createTransitNom`

```java
public Nomination createTransitNom(int cargo_id, DealData deal_data, int date) throws OException
```

Creates a cMotion nomination for a transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data - Receipt/delivery deal information for the nomination.
- date - Movement date to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95864; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData receiptDealData = DealData.createReceiptDealData(452576, 1); DealData deliveryDealData = DealData.createDeliveryDealData(452575, 1); ) { Nomination loadNom = bulk.createTransitNom(cargoId, receiptDealData, OCalendar.parseString("07/12/2011")); Nomination dischargeNom = bulk.createTransitNom(cargoId, deliveryDealData, OCalendar.parseString("07/12/2011")); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `createTransitNom`

```java
public Nomination createTransitNom(int cargo_id, DealData deal_data, int date, int location_id) throws OException
```

Creates a cMotion nomination for a transit cargo using the deal information provided. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- cargo_id - Cargo id to use for the nomination.
- deal_data - Receipt/delivery deal information for the nomination.
- date - Movement date to be used on the nomination.
- location_id - Location to be used on the nomination.

**Returns:** Returns the nomination on success and OException on failure.

**Throws**
- OException - OException if the parameters are invalid or error occurs creating the nomination.

**AvsFunction:** SCRIPT_BulkNomManager_CreateTransitNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95864; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData receiptDealData = DealData.createReceiptDealData(452576, 1); DealData deliveryDealData = DealData.createDeliveryDealData(452575, 1); ) { Nomination loadNom = bulk.createTransitNom(cargoId, receiptDealData, OCalendar.parseString("07/12/2011"), 46536); Nomination dischargeNom = bulk.createTransitNom(cargoId, deliveryDealData, OCalendar.parseString("07/12/2011"), 46536); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }

### `updateToleranceStatusOnUnsavedNominations`

```java
public OLF_RETURN_CODE updateToleranceStatusOnUnsavedNominations() throws OException
```

Updates the Tolerance Status field on modified unsaved nominations. This method can be used to check the prospective effect of the nomination changes with respect to the tolerance bounds of the parcels involved in the nomination. MINIMUM_SYSTEM_VERSION: V25

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateToleranceStatus

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CheckTolerance implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY, "10001.0"); bulk.updateToleranceStatusOnUnsavedNominations(); String tolStatus = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_CSD_TOLERANCE_STATUS); OConsole.oprint("Tolerance status after update: " + tolStatus); } } }

### `addCargoDocument`

```java
public int addCargoDocument(int cargo_id, java.lang.String doc_link) throws OException
```

This method attaches a document link to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com"); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addCargoDocument`

```java
public int addCargoDocument(int cargo_id, java.lang.String doc_link, int doc_type) throws OException
```

This method attaches a document link to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addCargoDocument`

```java
public int addCargoDocument(int cargo_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name) throws OException
```

This method attaches a document link to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name 3", "My Comment 1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addCargoDocument`

```java
public int addCargoDocument(int cargo_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name, java.lang.String doc_comment) throws OException
```

This method attaches a document link to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.
- doc_comment - The user supplied comment to associate with the linked document. The default is an empty string.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name 3", "My Comment 1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addCargoDocument`

```java
public int addCargoDocument(int cargo_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name, java.lang.String doc_comment, FILE_OBJECT_LINK_TYPE link_type) throws OException
```

This method attaches a document link to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.
- doc_comment - The user supplied comment to associate with the linked document. The default is an empty string.
- link_type - The type of document being linked. The supported values are FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE and FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL. Defaults to FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_UNKNOWN which results in link_type being defaulted based on the doc_link string provided.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addNominationDocument`

```java
public int addNominationDocument(int delivery_id, java.lang.String doc_link) throws OException
```

This method attaches a document link to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addNominationDocument`

```java
public int addNominationDocument(int delivery_id, java.lang.String doc_link, int doc_type) throws OException
```

This method attaches a document link to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addNominationDocument`

```java
public int addNominationDocument(int delivery_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name) throws OException
```

This method attaches a document link to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addNominationDocument`

```java
public int addNominationDocument(int delivery_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name, java.lang.String doc_comment) throws OException
```

This method attaches a document link to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.
- doc_comment - The user supplied comment to associate with the linked document. The default is an empty string.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "Comment_3", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `addNominationDocument`

```java
public int addNominationDocument(int delivery_id, java.lang.String doc_link, int doc_type, java.lang.String doc_name, java.lang.String doc_comment, FILE_OBJECT_LINK_TYPE link_type) throws OException
```

This method attaches a document link to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to add the document to.
- doc_link - The URL or fully qualified path to the document that we want to link to.
- doc_type - The type of document. It should be one of the types from file_object_type table. The default value is 1 (General)
- doc_name - The name to assign to the document. The default name is either the URL or the file name supplied via the doc_link argument.
- doc_comment - The user supplied comment to associate with the linked document. The default is an empty string.
- link_type - The type of document being linked. The supported values are FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE and FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL. Defaults to FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_UNKNOWN which results in link_type being defaulted based on the doc_link string provided.

**Returns:** A temporary non zero document ID on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_AddDocumentToNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `deleteCargoDocument`

```java
public OLF_RETURN_CODE deleteCargoDocument(int cargo_id, int doc_id) throws OException
```

This method deletes a document from a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to remove the document from.
- doc_id - The ID of the document to delete.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteDocumentFromCargoByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetCargoDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); int docId = docTableCopy.getInt("doc_id", 1); bulk.deleteCargoDocument(cargoId, docId); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) { bulk.save(); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); } } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `deleteNominationDocument`

```java
public OLF_RETURN_CODE deleteNominationDocument(int delivery_id, int doc_id) throws OException
```

This method deletes a document from a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to remove the document from.
- doc_id - The ID of the document to delete.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_DeleteDocumentFromNomByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetNomDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); int docId = docTableCopy.getInt("doc_id", 1); bulk.deleteNominationDocument(deliveryId, docId); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) { bulk.save(); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); } } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateCargoDocument`

```java
public OLF_RETURN_CODE updateCargoDocument(int cargo_id, int doc_id, java.lang.String doc_name) throws OException
```

This method updates a document that is attached to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateCargoDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateCargoDocument`

```java
public OLF_RETURN_CODE updateCargoDocument(int cargo_id, int doc_id, java.lang.String doc_name, int doc_type) throws OException
```

This method updates a document that is attached to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateCargoDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int contractDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "Contract"); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", contractDocType); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateCargoDocument`

```java
public OLF_RETURN_CODE updateCargoDocument(int cargo_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment) throws OException
```

This method updates a document that is attached to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateCargoDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My Doc Name 2", genDocType, "My Comment 2"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateCargoDocument`

```java
public OLF_RETURN_CODE updateCargoDocument(int cargo_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment, java.lang.String doc_link) throws OException
```

This method updates a document that is attached to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.
- doc_link - The URL or fully qualified path to the document that we want to link to. A value of 'null' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateCargoDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // if the URL does not begin with http or www, then this is required to mark the document as a URL: bulk.updateCargoDocument(cargoId, docId, "My Doc Name 2", genDocType, "My Comment 2", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateCargoDocument`

```java
public OLF_RETURN_CODE updateCargoDocument(int cargo_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment, java.lang.String doc_link, FILE_OBJECT_LINK_TYPE link_type) throws OException
```

This method updates a document that is attached to a cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.
- doc_link - The URL or fully qualified path to the document that we want to link to. A value of 'null' can be supplied to skip updating this field.
- link_type - The type of document being linked. The supported values are FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE and FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL. A value of FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_UNKNOWN can be supplied to either re-default from the supplied doc_link or skip updating this field when 'null' is supplied for doc_link.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateCargoDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateNominationDocument`

```java
public OLF_RETURN_CODE updateNominationDocument(int delivery_id, int doc_id, java.lang.String doc_name) throws OException
```

This method updates a document that is attached to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateNomDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateNominationDocument`

```java
public OLF_RETURN_CODE updateNominationDocument(int delivery_id, int doc_id, java.lang.String doc_name, int doc_type) throws OException
```

This method updates a document that is attached to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateNomDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int invoiceDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "Invoice"); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", invoiceDocType); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateNominationDocument`

```java
public OLF_RETURN_CODE updateNominationDocument(int delivery_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment) throws OException
```

This method updates a document that is attached to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateNomDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "The New Comment"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateNominationDocument`

```java
public OLF_RETURN_CODE updateNominationDocument(int delivery_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment, java.lang.String doc_link) throws OException
```

This method updates a document that is attached to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.
- doc_link - The URL or fully qualified path to the document that we want to link to. A value of 'null' can be supplied to skip updating this field.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateNomDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", 1, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: bulk.updateNominationDocument(deliveryId, docId, "My Doc Name 2", genDocType, "My Comment 2", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `updateNominationDocument`

```java
public OLF_RETURN_CODE updateNominationDocument(int delivery_id, int doc_id, java.lang.String doc_name, int doc_type, java.lang.String doc_comment, java.lang.String doc_link, FILE_OBJECT_LINK_TYPE link_type) throws OException
```

This method updates a document that is attached to a nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination holding the document to be updated.
- doc_id - The ID of the document to update.
- doc_name - The name to assign to the document.
- doc_type - The type of document. It should be one of the types from file_object_type table. A value of '-1' can be supplied to skip updating this field.
- doc_comment - The user supplied comment to associate with the linked document. A value of 'null' can be supplied to skip updating this field.
- doc_link - The URL or fully qualified path to the document that we want to link to. A value of 'null' can be supplied to skip updating this field.
- link_type - The type of document being linked. The supported values are FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE and FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL. A value of FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_UNKNOWN can be supplied to either re-default from the supplied doc_link or skip updating this field when 'null' is supplied for doc_link.

**Returns:** OLF_RETURN_SUCCEED on success. OException on failure.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_UpdateNomDocumentByDocID

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "The Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "My Comment", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `getCargoDocumentTable`

```java
public Table getCargoDocumentTable(int cargo_id) throws OException
```

This function retrieves a copy of the cargo's document table. Since this is a copy, it must be destroyed and modifying this table will not modify the actual table on the cargo. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- cargo_id - The ID of the cargo to retrieve the documents from.

**Returns:** Returns a Table, or throws OException.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetDocumentTableForCargo

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetCargoDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `getNominationDocumentTable`

```java
public Table getNominationDocumentTable(int delivery_id) throws OException
```

This function retrieves a copy of the nomination's document table. Since this is a copy, it must be destroyed and modifying this table will not modify the actual table on the nomination. MINIMUM_SYSTEM_VERSION: V25

**Parameters**
- delivery_id - The ID of the nomination to retrieve the documents from.

**Returns:** Returns a Table, or throws OException.

**Throws**
- OException - OException if the parameters are invalid or an error occurs.

**AvsFunction:** SCRIPT_BulkNomManager_GetDocumentTableForNom

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetNomDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }

### `Destroy`

```java
public static void Destroy( BulkNomManager bulk_jvsgiveupownership)
```

destroy frees all privately allocated memory structures in the object. This function gets called automatically when java vm decides to dispose unreferenced objects (usually way too late). Its recomended to call the inherited dispose() function to force the destroy when the object is no longer needed. MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- bulk_jvsgiveupownership -

**AvsFunction:** SCRIPT_BulkNomManager_Destroy

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); // use it BulkNomManager.Destroy( bulk ) ; } }

### `create`

```java
public static BulkNomManager create()
```

Creates BulkNomManager object Tries to allow it to use the tables passed in argt. If tables in argt are not sufficient, falls back to an 'owned' mode. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns new object, or null when object cannot be created.

**AvsFunction:** SCRIPT_BulkNomManager_Create

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { // try to use the argt from the environment BulkNomManager bulk = BulkNomManager.create(); if( bulk == null ) throw new OException("yikes"); if( bulk.isOwned() == 1 ) throw new OException("did not find script environment" ); } };

### `createOwn`

```java
public static BulkNomManager createOwn()
```

Create a BulkNomManager object without taking any objects from the script argt table. This version of the BulkNomManager maintains its own nominations and transactions, and requires an explicit Save at the end of operations. MINIMUM_SYSTEM_VERSION: V10

**Returns:** Returns object on success or null on failure.

**AvsFunction:** SCRIPT_BulkNomManager_CreateNoArgt

**Example:** package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { // enforce using own structures only BulkNomManager bulk = BulkNomManager.createOwn(); if( bulk == null ) throw new OException("could not create BNM using local storage"); // do stuff .... if( bulk.isOwned() == 1 ) bulk.save(); // ensure all local structures are freed NOW - not when script engine exits BulkNomManager.Destroy(bulk); } };

### `isReceiptOnNom`

```java
public static int isReceiptOnNom( Transaction tran, int side) throws OException
```

Checks if given side can be used as the receipt side on a cMotion nomination. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This function can be used to detemine the side before calling createNomForDeals or createNomForDealsAtLocation to create a cMotion nomination. Supported base instrument types: comm_physical, comm_efp, comm_efp_ml, comm_exchange, comm_process, comm_storage, comm_storage_balance, comm_transit and comm_blend.

**Parameters**
- tran - Transaction to check.
- side - The side on the transaction to check.

**Returns:** TRUE if given side can be used as the receipt side on a cMotion nomination, else FALSE.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_IsReceiptOnNom

**Example:** import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isReceiptOnNom(tran, i) == 1) { OConsole.print("\nSide " + i + " can be used as the receipt side on a cMotion nomination."); } } tran.destroy(); } }

### `isReceiptOnNom`

```java
public static int isReceiptOnNom( Transaction tran, int side, int is_gain_loss_nom) throws OException
```

Checks if given side can be used as the receipt side on a cMotion nomination. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This function can be used to detemine the side before calling createNomForDeals or createNomForDealsAtLocation to create a cMotion nomination. Supported base instrument types: comm_physical, comm_efp, comm_efp_ml, comm_exchange, comm_process, comm_storage, comm_storage_balance, comm_transit and comm_blend.

**Parameters**
- tran - Transaction to check.
- side - The side on the transaction to check.
- is_gain_loss_nom - True if the deal side check is for a Gain/Loss nomination, else false. Defaults to false.

**Returns:** TRUE if given side can be used as the receipt side on a cMotion nomination, else FALSE.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_IsReceiptOnNom

**Example:** import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isReceiptOnNom(tran, i, 1) == 1) { OConsole.print("\nSide " + i + " can be used as the receipt side on a cMotion nomination."); } } tran.destroy(); } }

### `isDeliveryOnNom`

```java
public static int isDeliveryOnNom( Transaction tran, int side) throws OException
```

Checks if given side can be used as the delivery side on a cMotion nomination. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This function can be used to detemine the side before calling createNomForDeals or createNomForDealsAtLocation to create a cMotion nomination. Supported base instrument types: comm_physical, comm_efp, comm_efp_ml, comm_exchange, comm_process, comm_storage, comm_storage_balance, comm_transit and comm_blend.

**Parameters**
- tran - Transaction to check.
- side - The side on the transaction to check.

**Returns:** TRUE if given side can be used as the delivery side on a cMotion nomination, else FALSE.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_IsDeliveryOnNom

**Example:** import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isDeliveryOnNom(tran, i) == 1) { OConsole.print("\nSide " + i + " can be used as the delivery side on a cMotion nomination."); } } tran.destroy(); } }

### `isDeliveryOnNom`

```java
public static int isDeliveryOnNom( Transaction tran, int side, int is_gain_loss_nom) throws OException
```

Checks if given side can be used as the delivery side on a cMotion nomination. MINIMUM_SYSTEM_VERSION: V11 SPECIFIC_CONTEXT: This function can be used to detemine the side before calling createNomForDeals or createNomForDealsAtLocation to create a cMotion nomination. Supported base instrument types: comm_physical, comm_efp, comm_efp_ml, comm_exchange, comm_process, comm_storage, comm_storage_balance, comm_transit and comm_blend.

**Parameters**
- tran - Transaction to check.
- side - The side on the transaction to check.
- is_gain_loss_nom - True if the deal side check is for a Gain/Loss nomination, else false. Defaults to false.

**Returns:** TRUE if given side can be used as the delivery side on a cMotion nomination, else FALSE.

**Throws**
- OException

**AvsFunction:** SCRIPT_BulkNom_Manager_IsDeliveryOnNom

**Example:** import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isDeliveryOnNom(tran, i, 1) == 1) { OConsole.print("\nSide " + i + " can be used as the delivery side on a cMotion nomination."); } } tran.destroy(); } }

## Source examples

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; Transaction tran = bulk.getReceiptTransaction( 20976 ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); OConsole.print( "Running BNM in " + (bulk.isOwned() == 1 ? "LOCAL" : "SHARED") + " mode" ); // call functions to change stuff in the owned tables // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() ) bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; Table nomtable = bulk.getNominationTable(); nomtable.viewTable(); // this should work, because 20976 is a nom linked to 20975, so it should be // accessible } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Nomination nom = bulk.getNomination( 20976 ) ; // this should work, because 20976 is a nom linked to 20975, so it should be // accessible } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Transaction tran = bulk.getReceiptTransaction( 20976 ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Transaction tran = bulk.getDeliveryTransaction( 20964 ); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; Transaction tran = bulk.getSPTransaction( 20976 ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = new BulkNomManager() ; if( bulk.isAllowedXFGroup( TRANF_GROUP_DELIVERY_TICKET.toInt() ) ) { // work with delivery ticket } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, 20975); //some particular delivery_id of nom we want to load qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); ids.destroy(); bulk.loadNominationsByQueryId(qid); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { try { BulkNomManager m = BulkNomManager.create(); int sn ; // if not owned we are provided with the noms from the argt if( m.isOwned() ) { loadOwnedNoms( m ) ; } // create delivery event on nom sn = m.addGroup( 20975 , TRANF_GROUP.TRANF_GROUP_DELIVERY_EVENT.toInt() , TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt() ,0 // receipt deal , -1 , -1 // no ticket id -> make event nom based , -1 ) ; // returned sn of created slot if( sn >= 0 ) { // an event needs to have at least the type set m.setField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, "B/L" , 0 // receipt , -1 , sn // newly created slot , -1); } // To add a ticket based delivery event you would use this version : // this would add an event on receipt, tsd, ticket sn = 0 sn = m.addGroup( 20975, TRANF_GROUP.TRANF_GROUP_DELIVERY_EVENT.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, 0, -1 ) ; // add a fee based on ticket at seqnum = 2 sn = m.addGroup(20975, TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, 2, -1, -1 ) ; // add a fee on nom sn = m.addGroup(20975, TRANF_GROUP.TRANF_GROUP_FEE_PARM.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 0, -1, -1, -1 ) ; // calling in non owned mode will throw exception if( m.isOwned() == 1 ) m.save(); BulkNomManager.Destroy(m); } catch( OException x ) { OConsole.print( "Failed due to" + x.toString() ) ; // usually set field fails because each event type can only be set 1 time } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { int sn; BulkNomManager bulk = BulkNomManager.createOwned(); // set a value on the observed measure nr 1 under ticket nr 2 on receipt side TSD BAV bulk.setField( 20999, TRANF_FIELD.TRANF_OBSERVED_MEASURE_VALUE.toInt(), null, "123.45", 0, 2,1,-1 ) ; // set the event type 'Transfer' on a delivery event at sn=3 for receipt side (ticket seq num is not needed) sn=3; bulk.setField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, "Transfer", 0, -1, sn, -1 ) ; bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); // read delivery event type field from receipt deal TSD, residing at event seqnum = 2 String val = bulk.getField( 20975, TRANF_FIELD.TRANF_DELIVERY_EVENT_TYPE.toInt(), null, 0, -1, 2, -1 ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); if( bulk.isOwned() ) { // .create() can create a BulkNomManager that uses the passed in environment // when called in nom booking scripts, otherwise it creates its own nom and tran cache } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 20985 ; // the observed measures under ticket number 1 will be counted int num = bulk.getGroupNumRows( delivery_id, TRANF_GROUP.TRANF_GROUP_OBSERVED_MEASURE.toInt(), 0, // receipt 1, // ticket seq num 1 -1, -1 ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.DBase; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.FCPDeliveryStatement; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.FCPDELIVSTMTF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; import com.olf.openjvs.enums.OLF_RETURN_CODE; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.FCPDELIVSTMT_OPER; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext arg0) throws OException { Table ids = Table.tableNew(); ids.addCol("link_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(2); ids.setInt(1, 1, 72251); ids.setInt(1, 2, 72252); int qid = Query.tableQueryInsert(ids,"link_id"); BulkNomManager bulk = BulkNomManager.create(); bulk.loadStatementsByQueryId(qid); Query.clear(qid); FCPDeliveryStatement fds = bulk.getStatement(72251); if (fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "12345") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); FCPDeliveryStatement fds2 = bulk.getStatement(72252); if (fds2.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 1, "", "678910") != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) throw new OException("setfield failed"); bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.DBase; import com.olf.openjvs.DBaseTable; import com.olf.openjvs.FCPDeliveryStatement; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.Nomination; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Ref; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; import com.olf.openjvs.enums.DELIVERY_TICKET_SOURCE; import com.olf.openjvs.enums.FCPDELIVSTMTF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; import com.olf.openjvs.enums.OLF_RETURN_CODE; import com.olf.openjvs.enums.SHM_USR_TABLES_ENUM; import com.olf.openjvs.enums.VOLUME_TYPE; import com.olf.openjvs.enums.FCPDELIVSTMT_OPER; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext arg0) throws OException { Table ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(2); ids.setInt(1, 1, 368317); ids.setInt(1, 2, 368319); int qid = Query.tableQueryInsert(ids,"delivery_id"); BulkNomManager bulk = BulkNomManager.create(); bulk.loadNominationsByQueryId(qid); Query.clear(qid); FCPDeliveryStatement fds = bulk.createStatement(368317); int retval; retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_SOURCE_ID, 0, "", Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TICKET_SOURCE_TABLE, DELIVERY_TICKET_SOURCE.DELIVERY_TICKET_SOURCE_REC.toInt())); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set source."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_STMT_NAME, 0, "", "bulk test 1"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set name."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 0, "", "668"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set total net qty."); fds = bulk.createStatement(368319); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_SOURCE_ID, 0, "", Ref.getName(SHM_USR_TABLES_ENUM.DELIVERY_TICKET_SOURCE_TABLE, DELIVERY_TICKET_SOURCE.DELIVERY_TICKET_SOURCE_REC.toInt())); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set source."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_STMT_NAME, 0, "", "bulk test 2"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set name."); retval = fds.setField(FCPDELIVSTMTF_FIELD.FCPDELIVSTMTF_TOTAL_NET_QTY, 0, "", "998"); if( retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt() ) throw new OException("Could not set total net qty."); bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Scheduling") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomForDeals(25982, 1, 0, 90046, 25984, 1, 0, 90055); bulk.createNomForDeals(25984, 1, 0, 90055, 25983, 1, 0, 90053); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }
```

```java
import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination nom = bulk.getTemplateNom(); if(nom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Confirmed") <= 0) { OConsole.oprint("\nSet Nom Status Type Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Cargo") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(nom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "preview nom") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } bulk.createNomToCargo(20109, 25985, 1, 0, 90075); bulk.createNomFromCargo(20109, 25986, 1, 0, 90078); bulk.save(); BulkNomManager.Destroy( bulk ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomForDealsAtLocation(28036, -1, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomFromCargoAtLocation(20004, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNomAPITest implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Nomination templateNom = bulk.getTemplateNom(), nom; if(templateNom.setField(NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TRANSPORT_CLASS.toInt(), 0, "", "Vessel") <= 0) { OConsole.oprint("\nSet Transport Class Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_TO_DELIVERY_STATUS.toInt(), 0, "", "to Scheduled") <= 0) { OConsole.oprint("\nSet Nom Status Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NSTEP_NOM_ACTION.toInt(), 0, "", "Marine Operations") <= 0) { OConsole.oprint("\nSet Nom Action Failed."); Util.exitFail(); } if(templateNom.setField(NOMF_FIELD.NOMF_NOMINATION_NOM_GROUP.toInt(), 0, "", "ST Test") <= 0) { OConsole.oprint("\nSet Nom Group Failed."); Util.exitFail(); } nom = bulk.createNomToCargoAtLocation(20004, 28039, -1, 26523, 39947, 39947); bulk.save(); BulkNomManager.Destroy(bulk); } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); boolean create_nom = true; int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(create_nom, transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CancelCargo implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; Table allNomIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); boolean load_cargo_only = true; int cargo_id = 20434; cargoIds = bulk.loadCargo(load_cargo_only, cargo_id); bulk.cancelCargo(cargo_id); allNomIds = bulk.getNomIdsForManagedCargo(cargo_id); allNomIds.viewTable(); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } if(Table.isTableValid(allNomIds) == 1) { allNomIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class LoadAndCopyNom implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table deliveryIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int deliveryId = 21397; deliveryIds = bulk.loadNom(deliveryId); bulk.copyNom(deliveryId); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(deliveryIds) == 1) { deliveryIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 123456; int deal_num = 654321; int parcel_id = 111111; Table nom_ids = Table.tableNew(); nom_ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); nom_ids.addNumRows(1); nom_ids.setInt(1, 1, delivery_id); int qid = Query.tableQueryInsert(nom_ids, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); try { bulk.setDealForNom(delivery_id, TRANSPORT_TYPE_ENUM.RECEIPT, deal_num, parcel_id); } catch (Exception e) { OConsole.oprint("bulk.setDealForNom: Exception " + e.getMessage() + "\n"); } BulkNomManager.Destroy(bulk); nom_ids.destroy(); Query.clear(qid); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 24969; double new_noms_unit_volume = 500.0; int new_noms_number_of_units = 2; boolean new_noms_prorate_dates = true; int new_noms_available_delivery_days = 127; int new_noms_discharge_lag = 0; Table deliveryIds = Util.NULL_TABLE; int retval = OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt(); deliveryIds = bulk.loadNom(delivery_id); try { retval = bulk.splitNom(delivery_id, new_noms_unit_volume, new_noms_number_of_units, new_noms_prorate_dates, new_noms_available_delivery_days, new_noms_discharge_lag); } catch (Exception e) { OConsole.oprint("bulk.splitNom: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Script_GetManagedIDForNomination implements IScript { public void execute(IContainerContext context) throws OException { int transitTemplateDeal = 451874; try ( BulkNomManager bulk = BulkNomManager.create(); Table newCargo = bulk.createCargo(transitTemplateDeal); ) { int cargoId = newCargo.getInt("cargo_id", newCargo.getNumRows()); Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT); int manageId = bulk.getManagedIDForNomination(nom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_TITLE_TRANSFER_LOCATION, "Rotterdam GO"); OConsole.oprint("Managed delivery ID: " + manageId); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.Util; public class SplitBPSNomWithOffset implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 37138; String nom_group = "20096"; int cycle_id = 20378; int offset = 1; double current_qty = 8000.0; double split_qty = 1000.0; Table deliveryIds = Util.NULL_TABLE; try { deliveryIds = bulk.loadNom(delivery_id); bulk.splitBPSNomWithOffset(delivery_id, nom_group, cycle_id, offset, current_qty, split_qty); bulk.save(); } catch (Exception e) { OConsole.oprint("bulk.SplitBPSNomWithOffset: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.Util; public class SplitBPSNomWithMoveDate implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int delivery_id = 37138; String nom_group = "20096"; int cycle_id = 20378; int move_date = 42015; double current_qty = 9000.0; double split_qty = 1000.0; Table deliveryIds = Util.NULL_TABLE; try { deliveryIds = bulk.loadNom(delivery_id); bulk.splitBPSNomWithMoveDate(delivery_id, nom_group, cycle_id, move_date, current_qty, split_qty); bulk.save(); } catch (Exception e) { OConsole.oprint("bulk.splitBPSNomWithMoveDate: Exception " + e.getMessage() + "\n"); } if (bulk != null) BulkNomManager.Destroy(bulk); if (Table.isTableValid(deliveryIds) == 1) deliveryIds.destroy(); } }
```

```java
package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.unlinkNoms(selectedNomsTable); BulkNomManager.Destroy(bulk); } }
```

```java
package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.splitAndlinkNoms(selectedNomsTable, 0); BulkNomManager.Destroy(bulk); } }
```

```java
package com.olf.testplugins.cmotion; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.OException; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.enums.COL_TYPE_ENUM; public class example { private Table createEmptyDeliveryIdTable() throws OException{ Table tbl = Table.tableNew(); tbl.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); return tbl; } private Table buildTableFromArray(int[] delivery_ids) throws OException{ Table tbl = createEmptyDeliveryIdTable(); int num_delivery_ids = delivery_ids.length; for (int i=0;i<num_delivery_ids; i++){ tbl.addRow(); tbl.setInt("delivery_id", i+1, delivery_ids[i]); } return tbl; } public void execute(IContainerContext context) throws OException { int[] allNoms = {20239, 20240, 20241, 20242, 20243, 20244}; int[] selectedNoms = {20239, 20240}; BulkNomManager bulk = BulkNomManager.create(); Table allNomsTable = buildTableFromArray(allNoms); int qid = Query.tableQueryInsert(allNomsTable, "delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); Table selectedNomsTable = buildTableFromArray(selectedNoms); bulk.linkNoms(selectedNomsTable, 0); BulkNomManager.Destroy(bulk); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0, 0); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; public class CreateCargoByCopy implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoIds = Util.NULL_TABLE; boolean success = true; try { bulk = BulkNomManager.create(); int cargo_id = 20425; cargoIds = bulk.createCargoByCopy(cargo_id, 0, 0, ""); bulk.save(); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(cargoIds) == 1) { cargoIds.destroy(); } } if(!success) { Util.exitFail(); } } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int business_unit = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num, business_unit); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }
```

```java
package com.customer.cargodrivers; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Query; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; import com.olf.openjvs.enums.NOMF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { int cargoIdQid = -1; Table temp_cargo_id = Util.NULL_TABLE; Table nomination_ids = Util.NULL_TABLE; try { BulkNomManager bulk = BulkNomManager.create(); int transit_template_deal_num = 37653; int business_unit = -1; int portfolio = -1; int cargo_id = 0; int delivery_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num, business_unit, portfolio); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_PRODUCT.toInt(), "", "HSVGO", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUALITY.toInt(), "", "DTS22", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_DISCHARGE_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_END.toInt(), "", "02/28/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_LOAD_RANGE_START.toInt(), "", "02/01/2007", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_LOAD_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_NOM_DISCHARGE_PORT.toInt(), "", "Gretna", -1, -1, -1, -1); bulk.setField(cargo_id, CARGOF_FIELD.CARGOF_QUANTITY.toInt(), "", "1000.0", -1, -1, -1, -1); //get nominations that were created nomination_ids = bulk.getNomIdsForManagedCargo(cargo_id); for (int row= 1; row <= nomination_ids.getNumRows(); row++) { delivery_id = nomination_ids.getInt("delivery_id", row); bulk.setField(delivery_id, NOMF_FIELD.NOMF_NOMINATION_TOTAL_QUANTITY.toInt(), "", "500.00", -1, -1, -1, -1); } bulk.save(); temp_cargo_id.destroy(); //new cargo id should've been generated after saving temp_cargo_id = bulk.getManagedCargoIds(); BulkNomManager.Destroy(bulk); //put the cargos into a query id and cancel it cargoIdQid = Query.tableQueryInsert(temp_cargo_id, "cargo_id"); CancelCargoByQid(cargoIdQid); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(cargoIdQid > 0) { Query.clear(cargoIdQid); } if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } if(Table.isTableValid(nomination_ids) == 1) { nomination_ids.destroy(); } } if(!success) { Util.exitFail(); } } private void CancelCargoByQid(int queryId) throws OException { BulkNomManager bulk = null; Table bookedCargos = Util.NULL_TABLE; try { bulk = BulkNomManager.create(); bookedCargos = bulk.loadCargoByQueryId(queryId); int colNum = bookedCargos.getColNum("cargo_id"); for(int i = 1; i <= bookedCargos.getNumRows(); i++) { int cargoId = bookedCargos.getInt(colNum, i); bulk.cancelCargo(cargoId); } bulk.save(); } finally { if(bulk != null) { BulkNomManager.Destroy(bulk); } if(Table.isTableValid(bookedCargos) == 1) { bookedCargos.destroy(); } } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); Nomination nom = bulk.createEmptyNonTransitNom(cargoId); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }
```

```java
import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.Table; import com.olf.openjvs.Util; import com.olf.openjvs.enums.CARGOF_FIELD; public class BulkNomManagerCargoExample implements IScript { private boolean success = true; @Override public void execute(IContainerContext context) throws OException { Table temp_cargo_id = Util.NULL_TABLE; BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); int transit_template_deal_num = 20007; int cargo_id = 0; //this table will store the temporary cargo ids before saving so we can reference the cargo in memory temp_cargo_id = bulk.createCargo(transit_template_deal_num); cargo_id = temp_cargo_id.getInt("cargo_id", temp_cargo_id.getNumRows()); bulk.setCycleOnCargoByDateSequence(cargo_id,"01-14","colLSDPda"); } catch(OException ex) { OConsole.oprint(ex.getMessage()); success = false; } finally { if(Table.isTableValid(temp_cargo_id) == 1) { temp_cargo_id.destroy(); } BulkNomManager.Destroy(bulk); } if(!success) { Util.exitFail(); } } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2, int sn3) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2, sn3 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsNotAppl, String infoName, int sn1, int sn2, int sn3, int sn4) throws OException { String isNotApplResult = "Fail"; int isNotAppl = bulk.isFieldNotAppl ( deliveryId, fieldId, infoName, sn1, sn2, sn3, sn4 ) ; if (isNotAppl == expectedIsNotAppl) isNotApplResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", isNotAppl: " + isNotAppl + " - " + isNotApplResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2, int sn3) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2, sn3 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.olf.test; import java.util.*; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class BulkNomManagerFieldIsNotApplTest implements IScript { private int deliveryId1 = 13504218; private int deliveryId2 = 13504219; private int cargoId = 13502199; private BulkNomManager bulk; public void execute(IContainerContext context) throws OException { try { int deliveryId = deliveryId1; bulk = BulkNomManager.create(); bulk.loadCargo(false, cargoId); OConsole.oprint("\n Nomf Fields\n"); testField(deliveryId, NOMF_FIELD.NOMF_NOM_CMOTION_CSD_CARGO_REF.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt(), 0, null, 0, -1, -1, -1); testField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_TOTAL_RECEIPT_GROSS_QUANTITY.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Cargof Fields\n"); testField(cargoId, CARGOF_FIELD.CARGOF_CARGO_ID.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_COMPLETE.toInt(), 0, null, 0, -1, -1, -1); testField(cargoId, CARGOF_FIELD.CARGOF_TRANSIT_DEAL_NUM.toInt(), 0, null, 0, -1, -1, -1); OConsole.oprint("\n Tranf Fields\n"); if (bulk.getGroupNumRows(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), 0, -1, -1, -1) > 0) { testField(deliveryId, TRANF_FIELD.TRANF_DELIVERY_TICKET_DELIVERY_DATE.toInt(), 0, null, 0, 0, -1, -1); } else OConsole.oprint("No Delivery ticket found\n"); } catch(OException oe) { OConsole.oprint(oe.getMessage()); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); } } private void testField(int deliveryId, int fieldId, int expectedIsReadOnly, String infoName, int sn1, int sn2, int sn3, int sn4) throws OException { String isReadOnlyResult = "Fail"; int isReadOnly = bulk.isFieldReadOnly ( deliveryId, fieldId, infoName, sn1, sn2, sn3, sn4 ) ; if (isReadOnly == expectedIsReadOnly) isReadOnlyResult = "Success"; OConsole.oprint("DeliveryId: " + deliveryId + ", Field: " + fieldId + ", ReadOnly: " + isReadOnly + " - " + isReadOnlyResult + ", \n"); } }
```

```java
package com.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleCircularNoms implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; DealData buyDealData = null; DealData sellDealData = null; Table cargoTable = null; try { bulk = BulkNomManager.create(); cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt("cargo_id", 1); buyDealData = DealData.createReceiptDealData(20001, 1, 146676); sellDealData = DealData.createDeliveryDealData(20002, 1, 146678); Nomination nom = bulk.createCircularBookoutNom(cargoId, buyDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); if(cargoTable != null) cargoTable.destroy(); if(buyDealData != null) DealData.destroy(buyDealData); if(sellDealData != null) DealData.destroy(sellDealData); } } }
```

```java
package com.test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleConvertCircularNom implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; DealData buyDealData = null; DealData sellDealData = null; Table cargoTable = null; try { bulk = BulkNomManager.create(); cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt("cargo_id", 1); buyDealData = DealData.createReceiptDealData(20001, 1, 146676); sellDealData = DealData.createDeliveryDealData(20002, 1, 146678); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.convertNominationIntoCircularBookout(manageId); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); } finally { if(bulk != null) BulkNomManager.Destroy(bulk); if(cargoTable != null) cargoTable.destroy(); if(buyDealData != null) DealData.destroy(buyDealData); if(sellDealData != null) DealData.destroy(sellDealData); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class ViewBulkContentExample implements IScript { int deliveryId = 89592; public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; Table cargoTable = null; Table nomTable = null; Table dealTable = null; try { bulk = BulkNomManager.create(); if (bulk.isOwned() == 1) { loadOwnedNoms(bulk); bulk.addGroup(deliveryId, TRANF_GROUP.TRANF_GROUP_DELIVERY_TICKET.toInt(), TRANF_GROUP_ACTION.TRANF_GROUP_ADD_ACTION_ADD_DEFAULT.toInt(), 1, -1, -1, -1); cargoTable = bulk.getManagedCargoIds(); nomTable = bulk.getManagedNominations(); dealTable = bulk.getManagedDeals(); cargoTable.viewTable(); nomTable.viewTable(); dealTable.viewTable(); } } finally { if (bulk != null) bulk.dispose(); if (cargoTable != null) cargoTable.dispose(); if (nomTable != null) nomTable.dispose(); if (dealTable != null) dealTable.dispose(); } } public void loadOwnedNoms(BulkNomManager bulk) throws OException { Table deliveryIds = null; int qid = 0; try { if (bulk.isOwned() == 1) { deliveryIds = Table.tableNew(); deliveryIds.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIds.addNumRows(1); deliveryIds.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(deliveryIds, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); } } finally { if (deliveryIds != null) deliveryIds.destroy(); if (qid > 0) Query.clear(qid); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class OriginalValue implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); int deliveryId = 15800908; bulk.loadNom(deliveryId); String value = bulk.getField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, 0, 0, -1, -1); bulk.setField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, "222", 0, -1, -1, -1); String oldvalue = bulk.getOriginalFieldValue(deliveryId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), null, 0, 0, -1, -1); bulk.save(); bulk.dispose(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { static final int deliveryId = 20975; static final int deliveryId2 = 20976; public void loadOwnedNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.loadNominationsByQueryId(qid); ids.destroy(); Query.clear(qid); } } public void loadAdditionalNoms(BulkNomManager bulk ) throws OException { if( bulk.isOwned() == 1 ) { int qid; Table ids ; ids = Table.tableNew(); ids.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); ids.addNumRows(1); ids.setInt(1, 1, deliveryId2); qid = Query.tableQueryInsert(ids,"delivery_id", "query_result" ); bulk.addNominationsByQueryId(qid); ids.destroy(); Query.clear(qid); } } public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms( bulk ) ; loadAdditionalNoms( bulk ) ; Nomination nom = bulk.getNomination( deliveryId2 ) ; Transaction tran = bulk.getReceiptTransaction( deliveryId2 ) ; } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { static final int deliveryId = 20975; public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.createOwn(); loadOwnedNoms(bulk); Table offsetDeliveryNoms = bulk.getOffsetDeliveryChainNomIdsForManagedNom(deliveryId); offsetDeliveryNoms.viewTable(); offsetDeliveryNoms.destroy(); } public void loadOwnedNoms(BulkNomManager bulk) throws OException { Table deliveryIds = null; int qid = 0; try { if (bulk.isOwned() == 1) { deliveryIds = Table.tableNew(); deliveryIds.addCol("delivery_id", COL_TYPE_ENUM.COL_INT); deliveryIds.addNumRows(1); deliveryIds.setInt(1, 1, deliveryId); qid = Query.tableQueryInsert(deliveryIds, "delivery_id", "query_result"); bulk.loadNominationsByQueryId(qid); } } finally { if (deliveryIds != null) deliveryIds.destroy(); if (qid > 0) Query.clear(qid); } } }
```

```java
package com.olf.sample; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Sample implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; int deliveryId = 30006960; try { bulk = BulkNomManager.create(); bulk.loadNom(deliveryId); String fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); bulk.setCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE, "2.0"); fixedPrice = bulk.getCircleBookoutFeeField(deliveryId, TRANF_FIELD.TRANF_PRICE_FIXED_PRICE); OConsole.oprint("Fixed price value is: " + fixedPrice); } finally { if(bulk != null) bulk.dispose(); } } }
```

```java
package com.olf.sample; import com.olf.openjvs.*; public class CheckUserAccess implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); bulk.loadNom(239953); if(bulk.isNomVisible(239953)) { OConsole.oprint("Can access."); } else { OConsole.oprint("Can not access."); } } finally { if(bulk != null) bulk.dispose(); } } }
```

```java
package com.custom.test; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OException; import com.olf.openjvs.enums.VESSEL_MANAGEMENT_STATUS_ENUM; public class TestApi implements IScript { @Override public void execute(IContainerContext context) throws OException { BulkNomManager bulk = null; try { bulk = BulkNomManager.create(); bulk.loadCargoByQueryId(1135); bulk.updateVesselManagementStatus(12354, VESSEL_MANAGEMENT_STATUS_ENUM.VESSEL_REQUEST_SENT, "Sending vessel"); } finally { if (bulk != null) { bulk.dispose(); } } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM, "GAL"); String unit = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM); OConsole.oprint("Original Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int startDate = bulk.getNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Start Date: " + OCalendar.formatJd(startDate)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE, "07/25/2011 Mo"); int startDate = bulk.getNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Start Date: " + OCalendar.formatJd(startDate)); startDate = bulk.getOriginalNominationFieldInt(deliveryId, NOMF_FIELD.NOMF_NOMINATION_START_DATE); OConsole.oprint("Original Start Date: " + OCalendar.formatJd(startDate)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY, "5000"); double bav = bulk.getNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalNominationFieldDouble(deliveryId, NOMF_FIELD.NOMF_BAV_QTY); OConsole.oprint("Original BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationInfoField(deliveryId, "Load Number", "11-20"); String loadNum = bulk.getNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalNominationInfoField(deliveryId, "Load Number"); OConsole.oprint("Original Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_UOM, "BBL"); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.BulkNomManager; import com.olf.openjvs.IContainerContext; import com.olf.openjvs.IScript; import com.olf.openjvs.OCalendar; import com.olf.openjvs.OConsole; import com.olf.openjvs.OException; import com.olf.openjvs.enums.NOMF_FIELD; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationInfoField(deliveryId, "Load Number", "11-20"); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0); String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Original Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String unit = bulk.getTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit: " + unit); unit = bulk.getOriginalTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Unit: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit Id: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit Id: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0); int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Unit Id: " + unit); unit = bulk.getOriginalTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0); OConsole.oprint("Original Unit Id: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, "BBL", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int unit = bulk.getTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Unit Id: " + unit); unit = bulk.getOriginalTicketFieldInt(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME_UNIT, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Unit Id: " + unit); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "5000", 0); double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0); OConsole.oprint("Original BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "5000", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double bav = bulk.getTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("BAV: " + bav); bav = bulk.getOriginalTicketFieldDouble(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original BAV: " + bav); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0); String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalTicketInfoField(deliveryId, "Load Number", 0); OConsole.oprint("Original Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String loadNum = bulk.getTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Load Number: " + loadNum); loadNum = bulk.getOriginalTicketInfoField(deliveryId, "Load Number", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Load Number: " + loadNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "1000", 0); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketField(deliveryId, DELIVERY_TICKET_FIELD.DELIVERY_TICKET_VOLUME, "1000", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setTicketInfoField(deliveryId, "Load Number", "11-20", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); bulk.deleteTicket(deliveryId, ticketSeqNum); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteTicket(deliveryId, ticketSeqNum, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId); int ticketCount = bulk.getTicketCount(deliveryId); OConsole.oprint("Ticket count: " + ticketCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketSeqNum = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int ticketCount = bulk.getTicketCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Ticket count: " + ticketCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); bulk.deleteNominationMeasure(deliveryId, measureIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteNominationMeasure(deliveryId, measureIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId); int measureCount = bulk.getNominationMeasureCount(deliveryId); OConsole.oprint("Measure count: " + measureCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureIndex = bulk.addNominationMeasure(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureCount = bulk.getNominationMeasureCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure count: " + measureCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String measureType = bulk.getNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int measureType = bulk.getNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalNominationMeasureFieldInt(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, "100.0", 0); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Value: " + value); value = bulk.getOriginalNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0); OConsole.oprint("Original Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, "100.0", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); value = bulk.getOriginalNominationMeasureFieldDouble(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_VALUE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationMeasureField(deliveryId, NOMINATION_MEASURE_FIELD.NOMINATION_MEASURE_MEASUREMENT_TYPE, "Volume", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); bulk.deleteObservedMeasure(deliveryId, ticketIndex, measureIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteObservedMeasure(deliveryId, ticketIndex, measureIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex); int measureCount = bulk.getObservedMeasureCount(deliveryId, ticketIndex); OConsole.oprint("Measure count: " + measureCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int measureIndex = bulk.addObservedMeasure(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int measureCount = bulk.getObservedMeasureCount(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure count: " + measureCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); String measureType = bulk.getObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); int measureType = bulk.getObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Measure Type: " + measureType); measureType = bulk.getOriginalObservedMeasureFieldInt(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Measure Type: " + measureType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, "100.0", 0, 0); double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Value: " + value); value = bulk.getOriginalObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0); OConsole.oprint("Original Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, "100.0", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); double value = bulk.getObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Value: " + value); value = bulk.getOriginalObservedMeasureFieldDouble(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_LOWER_VALUE, 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Value: " + value); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ){ bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setObservedMeasureField(deliveryId, OBSERVED_MEASURE_FIELD.OBSERVED_OBSERVED_MEASURE_MEASUREMENT_TYPE, "Volume", 0, 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME, "Updated Cargo Name"); String cargoName = bulk.getCargoField(cargoId,CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Cargo Name: " + cargoName); String originalCargoName = bulk.getOriginalCargoField(cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME); OConsole.oprint("Original Cargo Name: " + originalCargoName); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY, "cMotion Test"); int strategy = bulk.getCargoFieldInt(cargoId,CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Strategy: " + strategy); int originalStrategy = bulk.getOriginalCargoFieldInt(cargoId, CARGOF_FIELD.CARGOF_INT_TRADING_STRATEGY); OConsole.oprint("Original Strategy: " + originalStrategy); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_LAYTIME, "321.123"); double laytime = bulk.getCargoFieldDouble(cargoId,CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Laytime: " + laytime); double originalLaytime = bulk.getOriginalCargoFieldDouble(cargoId, CARGOF_FIELD.CARGOF_LAYTIME); OConsole.oprint("Original Laytime: " + originalLaytime); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { String infoField = "Test Info"; bulk.setCargoInfoField(cargoId, infoField, "ABC"); String infoFieldString = bulk.getCargoInfoField(cargoId, infoField); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalCargoInfoField(cargoId, infoField); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 94970; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Transaction tran = bulk.getTransitTransactionForCargo(cargoId); OConsole.oprint("Cargo Transit Deal: " + tran.getInsFromTran().getDealNum()); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { boolean actualValue = bulk.isTransitLoadNom(deliveryId); compareBoolean("transit load", true, actualValue); actualValue = bulk.isTransitDischargeNom(deliveryId); compareBoolean("transit discharge", false, actualValue); actualValue = bulk.isStorageInjectionNom(deliveryId); compareBoolean("storage injection", false, actualValue); actualValue = bulk.isStorageWithdrawalNom(deliveryId); compareBoolean("storage withdrawal", false, actualValue); actualValue = bulk.isTransitGainNom(deliveryId); compareBoolean("transit gain", false, actualValue); actualValue = bulk.isTransitLossNom(deliveryId); compareBoolean("transit loss", false, actualValue); actualValue = bulk.isStorageGainNom(deliveryId); compareBoolean("storage gain", false, actualValue); actualValue = bulk.isStorageLossNom(deliveryId); compareBoolean("storage loss", false, actualValue); } } private void compareBoolean(String action, boolean expected, boolean actual) throws OException { if (expected != actual) { throw new OException(String.format("Wrong nom action for '%s', expected '%s', received '%s'", action, expected, actual)); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String eventType = bulk.getDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int sourceId = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 0); OConsole.oprint("Source Id: " + sourceId); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int sourceId = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_SOURCE_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Source Id: " + sourceId); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); int eventType = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int eventType = bulk.getDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldInt(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { // note, there are currently no double fields for delivery events double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { // note, there are currently no double fields for delivery events double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); // Note there are currently no double delivery event fields double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); // Note there are currently no double delivery event fields double eventType = bulk.getDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Event Type: " + eventType); eventType = bulk.getOriginalDeliveryEventFieldDouble(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Event Type: " + eventType); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setDeliveryEventField(deliveryId, DELIVERY_EVENT_FIELD.DE_TYPE, "COD", 0, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); bulk.deleteDeliveryEvent(deliveryId, eventIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteDeliveryEvent(deliveryId, eventIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId); int eventCount = bulk.getDeliveryEventCount(deliveryId); OConsole.oprint("Delivery event count: " + eventCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int eventIndex = bulk.addNominationDeliveryEvent(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int eventCount = bulk.getDeliveryEventCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Delivery event count: " + eventCount); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId); int ticketEventIndex = bulk.addTicketDeliveryEvent(deliveryId, ticketIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int ticketEventIndex = bulk.addTicketDeliveryEvent(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT, "1som"); String offset = bulk.getParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Pymt Date Offset: " + offset); String originalOffset = bulk.getOriginalParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PYMT_DATE_OFFSET, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Pymt Date Offset: " + originalOffset); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT, "5"); int rounding = bulk.getParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Price Rounding: " + rounding); int originalRounding = bulk.getOriginalParcelFieldInt(deliveryId, PARCELF_FIELD.PARCELF_FEE_PARM_PRICE_ROUNDING, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Price Rounding: " + originalRounding); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setParcelField(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT, "500.0"); double quantity = bulk.getParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Quantity: " + quantity); double originalQuantity = bulk.getOriginalParcelFieldDouble(deliveryId, PARCELF_FIELD.PARCELF_INT_VOLUME, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Quantity: " + originalQuantity); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252994; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { String infoField = "ParcelF"; bulk.setParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT, "11-20"); String infoFieldString = bulk.getParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Info Field: " + infoFieldString); String originalInfoFieldString = bulk.getOriginalParcelInfoField(deliveryId, infoField, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Info Field: " + originalInfoFieldString); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination gainNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.GAIN, OCalendar.parseString("07/12/2011")); Nomination lossNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.LOSS, OCalendar.parseString("07/12/2011")); bulk.save(); OConsole.oprint("Created gain with delivery ID: " + gainNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created loss with delivery ID: " + lossNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int transitTemplateDeal = 451874; try ( BulkNomManager bulk = BulkNomManager.create(); Table newCargo = bulk.createCargo(transitTemplateDeal); ) { int cargoId = newCargo.getInt("cargo_id", newCargo.getNumRows()); Nomination gainNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.GAIN, OCalendar.parseString("07/12/2011"), 46472); Nomination lossNom = bulk.createTransitGainLossNom(cargoId, GAIN_LOSS_ENUM.LOSS, OCalendar.parseString("07/12/2011"), 46472); bulk.save(); OConsole.oprint("Created gain with delivery ID: " + gainNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created loss with delivery ID: " + lossNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeDef = bulk.getFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def: " + feeDef); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", 0, TRANSPORT_TYPE_ENUM.RECEIPT); String feeDef = bulk.getFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def: " + feeDef); feeDef = bulk.getOriginalFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Def: " + feeDef); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int feeDefInt = bulk.getFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def Integer: " + feeDefInt); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", 0, TRANSPORT_TYPE_ENUM.RECEIPT); int feeDefInt = bulk.getFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Def Int: " + feeDefInt); feeDefInt = bulk.getOriginalFeeFieldInt(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Def Int: " + feeDefInt); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, "50.50", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); double fee = bulk.getFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee: " + fee); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, "50.50", 0, TRANSPORT_TYPE_ENUM.RECEIPT); double fee = bulk.getFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee: " + fee); fee = bulk.getOriginalFeeFieldDouble(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE, 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee: " + fee); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeInfo = bulk.getFeeInfoField(deliveryId, "Bulk_Fee_Info", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Info: " + feeInfo); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); String feeInfo = bulk.getFeeInfoField(deliveryId, "Bulk_Fee_Info", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee Info: " + feeInfo); feeInfo = bulk.getOriginalFeeInfoField(deliveryId, "Bulk_Fee_Info", 0, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Original Fee Info: " + feeInfo); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeField(deliveryId, FEE_PARM_FIELD.FEE_PARM_FEE_DEF_ID, "Fuel", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.setFeeInfoField(deliveryId, "Bulk_Fee_Info", "Info Field Value", feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int anotherFeeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT, feeIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int ticketIndex = bulk.addTicket(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT); int anotherFeeIndex = bulk.addTicketFee(deliveryId, ticketIndex, TRANSPORT_TYPE_ENUM.RECEIPT, feeIndex); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.deleteFee(deliveryId, feeIndex, TRANSPORT_TYPE_ENUM.RECEIPT); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 253000; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int feeIndex = bulk.addNominationFee(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); int feeCount = bulk.getFeeCount(deliveryId, TRANSPORT_TYPE_ENUM.RECEIPT); OConsole.oprint("Fee count: " + feeCount); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); DealData buyDealData = DealData.createReceiptDealData(452480, 1, 1310931); DealData sellDealData = DealData.createDeliveryDealData(452481, 1, 1310932); ) { int cargoId = cargoTable.getInt(1, 1); bulk.setCargoField(cargoId, CARGOF_FIELD.CARGOF_PIPELINE, "Waterborne Products"); Nomination buyPlannedNom = bulk.createOneSidedPlannedNonTransitNom(cargoId, buyDealData); Nomination sellPlannedNom = bulk.createOneSidedPlannedNonTransitNom(cargoId, sellDealData); int manageId = bulk.getManagedIDForNomination(buyPlannedNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(sellPlannedNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created planned buy nom with delivery ID: " + buyPlannedNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created planned sell nom with delivery ID: " + sellPlannedNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT, OCalendar.parseString("07/12/2011")); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.jvs; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class TestApi implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); ) { Nomination nom = bulk.createOneSidedPlannedTransitNom(cargoId, TRANSPORT_TYPE_ENUM.RECEIPT, OCalendar.parseString("07/12/2011"), 46472); bulk.save(); OConsole.oprint("Created planned nom with delivery ID: " + nom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95486; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData buyDealData = DealData.createReceiptDealData(452480, 1, 1310931); DealData sellDealData = DealData.createDeliveryDealData(452481, 1, 1310932); ) { Nomination loadNom = bulk.createTransitNom(cargoId, buyDealData); Nomination dischargeNom = bulk.createTransitNom(cargoId, sellDealData); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95864; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData receiptDealData = DealData.createReceiptDealData(452576, 1); DealData deliveryDealData = DealData.createDeliveryDealData(452575, 1); ) { Nomination loadNom = bulk.createTransitNom(cargoId, receiptDealData, OCalendar.parseString("07/12/2011")); Nomination dischargeNom = bulk.createTransitNom(cargoId, deliveryDealData, OCalendar.parseString("07/12/2011")); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 95864; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(false, cargoId); DealData receiptDealData = DealData.createReceiptDealData(452576, 1); DealData deliveryDealData = DealData.createDeliveryDealData(452575, 1); ) { Nomination loadNom = bulk.createTransitNom(cargoId, receiptDealData, OCalendar.parseString("07/12/2011"), 46536); Nomination dischargeNom = bulk.createTransitNom(cargoId, deliveryDealData, OCalendar.parseString("07/12/2011"), 46536); int manageId = bulk.getManagedIDForNomination(loadNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "1.0"); manageId = bulk.getManagedIDForNomination(dischargeNom); bulk.setNominationField(manageId, NOMF_FIELD.NOMF_BAV_QTY, "2.0"); bulk.save(); OConsole.oprint("Created load nom with delivery ID: " + loadNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); OConsole.oprint("Created discharge nom with delivery ID: " + dischargeNom.getFieldInt(NOMF_FIELD.NOMF_NOMINATION_DELIVERY_ID.toInt())); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class CheckTolerance implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { bulk.setNominationField(deliveryId, NOMF_FIELD.NOMF_BAV_QTY, "10001.0"); bulk.updateToleranceStatusOnUnsavedNominations(); String tolStatus = bulk.getNominationField(deliveryId, NOMF_FIELD.NOMF_NOMINATION_CSD_TOLERANCE_STATUS); OConsole.oprint("Tolerance status after update: " + tolStatus); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com"); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name 3", "My Comment 1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1"); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addCargoDocument(cargoId, "olf.com", genDocType, "My Doc Name 3", "My Comment 1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId1, docId2; docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // add URL docId2 = bulk.addCargoDocument(cargoId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2, docId3; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1"); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: docId3 = bulk.addNominationDocument(deliveryId, "olf.com", genDocType, "My Doc Name 3", "Comment_3", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToNomination implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId1, docId2; docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // add file link docId1 = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "Comment_1", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // add URL docId2 = bulk.addNominationDocument(deliveryId, "www.olf.com", genDocType, "My Doc Name 2", "Comment_2", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetCargoDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); int docId = docTableCopy.getInt("doc_id", 1); bulk.deleteCargoDocument(cargoId, docId); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) { bulk.save(); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); } } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetNomDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); int docId = docTableCopy.getInt("doc_id", 1); bulk.deleteNominationDocument(deliveryId, docId); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) { bulk.save(); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); } } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int contractDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "Contract"); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", contractDocType); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My Doc Name 2", genDocType, "My Comment 2"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); // if the URL does not begin with http or www, then this is required to mark the document as a URL: bulk.updateCargoDocument(cargoId, docId, "My Doc Name 2", genDocType, "My Comment 2", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com"); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addCargoDocument(cargoId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateCargoDocument(cargoId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int invoiceDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "Invoice"); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", invoiceDocType); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "The New Comment"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", 1, "My Doc Name 1", "My Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); // if the URL does not begin with http or www, then this is required to mark the document as a URL: bulk.updateNominationDocument(deliveryId, docId, "My Doc Name 2", genDocType, "My Comment 2", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "The New Comment", "www.olf.com"); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class AddDocToCargo implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { int docId; int genDocType = Ref.getValue(SHM_USR_TABLES_ENUM.FILE_OBJECT_TYPE_TABLE, "General"); docId = bulk.addNominationDocument(deliveryId, "c:\\file.txt", genDocType, "My Doc Name 1", "The Comment", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_FILE); bulk.updateNominationDocument(deliveryId, docId, "My New Doc Name", genDocType, "My Comment", "olf.com", FILE_OBJECT_LINK_TYPE.FILE_OBJECT_LINK_TYPE_URL); docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); // it only makes sense to save if we own - otherwise we are just modifying the data // owned by the core system passed to us from the script caller if( bulk.isOwned() == 1 ) bulk.save(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetCargoDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int cargoId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.loadCargo(true, cargoId); ) { docTableCopy = bulk.getCargoDocumentTable(cargoId); docTableCopy.viewTable(); docTableCopy.destroy(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class GetNomDocumentTable implements IScript { public void execute(IContainerContext context) throws OException { int deliveryId = 252699; Table docTableCopy = null; try ( BulkNomManager bulk = BulkNomManager.create(); Table nomTable = bulk.loadNom(deliveryId); ) { docTableCopy = bulk.getNominationDocumentTable(deliveryId); docTableCopy.viewTable(); docTableCopy.destroy(); } finally { if (docTableCopy != null) docTableCopy.destroy(); } } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); // use it BulkNomManager.Destroy( bulk ) ; } }
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { // try to use the argt from the environment BulkNomManager bulk = BulkNomManager.create(); if( bulk == null ) throw new OException("yikes"); if( bulk.isOwned() == 1 ) throw new OException("did not find script environment" ); } };
```

```java
package com.customer.nombookingmanager; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class NomBookingManagerScript implements IScript { public void execute(IContainerContext context) throws OException { // enforce using own structures only BulkNomManager bulk = BulkNomManager.createOwn(); if( bulk == null ) throw new OException("could not create BNM using local storage"); // do stuff .... if( bulk.isOwned() == 1 ) bulk.save(); // ensure all local structures are freed NOW - not when script engine exits BulkNomManager.Destroy(bulk); } };
```

```java
import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isReceiptOnNom(tran, i) == 1) { OConsole.print("\nSide " + i + " can be used as the receipt side on a cMotion nomination."); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isReceiptOnNom(tran, i, 1) == 1) { OConsole.print("\nSide " + i + " can be used as the receipt side on a cMotion nomination."); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isDeliveryOnNom(tran, i) == 1) { OConsole.print("\nSide " + i + " can be used as the delivery side on a cMotion nomination."); } } tran.destroy(); } }
```

```java
import com.olf.openjvs.*; public class DealCheck implements IScript { public void execute(IContainerContext context) throws OException { Transaction tran = Transaction.retrieve(26336); int numSides = tran.getNumParams(); for (int i = 0; i < numSides; i++) { if (BulkNomManager.isDeliveryOnNom(tran, i, 1) == 1) { OConsole.print("\nSide " + i + " can be used as the delivery side on a cMotion nomination."); } } tran.destroy(); } }
```

## Provenance

Embedded pages: `BulkNomManager.html`, `BulkNomManager_1.html`
