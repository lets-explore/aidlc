# Services

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class Services extends ServicesBase`

This class provides different service functionality such as real time position, pre/post operation services and credit and risk definitions

## Constructors

### `Services`

```java
public Services()
```

No description documented.

## Methods

### `serviceApmPostProcessScript`

```java
public static int serviceApmPostProcessScript() throws OException
```

No description documented.

**Throws**
- OException

### `tranChangeUserInsType`

```java
@Deprecated public static int tranChangeUserInsType( Transaction tran, int ins_type) throws OException
```

Deprecated.

**Parameters**
- tran - Transaction* , The transaction whose instrument type is to be changed
- ins_type - int , the integer id value of the desired user defined instrument type

**Returns:** If the transaction instrument type was successfully changed to the desired instrument type, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned. If the instrument type could not be changed for any reason, then OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned. The instrument type will not change if either the chosen user defined instrument type does not exist, or has a different base instrument type than the transaction's current base instrument type.

**Throws**
- OException

**AvsFunction:** TRAN_ChangeUserInsTypeInt

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; int num_trans; int tran_num; Transaction tran; Instrument ins; num_trans = OpService.retrieveNumTrans(); for (i = 1; i <= num_trans; i++) { tran = OpService.retrieveOriginalTran(i); retval = ChangeUserInsType (tran, "My Comm Phys Ins Type"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { ins = tran.getInsFromTran(); tran_num = ins.getTranNum(); OpService.serviceFail ("Instrument Type for Tran Num " + tran_num + " could not be changed", 0); } } } }

### `tranChangeUserInsType`

```java
@Deprecated public static int tranChangeUserInsType( Transaction tran, java.lang.String ins_type_name) throws OException
```

Deprecated.

**Parameters**
- tran - Transaction* , The transaction whose instrument type is to be changed
- ins_type_name - String , the name of the user defined instrument type

**Returns:** If the transaction instrument type was successfully changed to the desired instrument type, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned. If the instrument type could not be changed for any reason, then OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned. The instrument type will not change if either the chosen user defined instrument type does not exist, or has a different base instrument type than the transaction's current base instrument type.

**Throws**
- OException

**AvsFunction:** TRAN_ChangeUserInsTypeString

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; int num_trans; int tran_num; Transaction tran; Instrument ins; num_trans = OpService.retrieveNumTrans(); for (i = 1; i <= num_trans; i++) { tran = OpService.retrieveOriginalTran(i); retval = ChangeUserInsType (tran, "My Comm Phys Ins Type"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { ins = tran.getInsFromTran(); tran_num = ins.getTranNum(); OpService.serviceFail ("Instrument Type for Tran Num " + tran_num + " could not be changed", 0); } } } }

### `subscribe`

```java
public static int subscribe( MSG_TYPE_ENUM msg_type, java.lang.String msg_subtype, ECOM_SCOPE msg_scope, INotifyUserMsgTableCallback callback, Table clientdata) throws OException
```

Subscribe to a message with a callback function.

**Parameters**
- msg_type - The category of the message
- msg_subtype - The subject of the message
- msg_scope - The scope of the message
- callback - callback function to be invoked when a message is received
- clientdata - data that is passed to the callback function

**Returns:** subscription_handle handle for the subscription

**Throws**
- OException - An exception will throw if called from a plugin.

**AvsFunction:** NTK_SCRIPT_NOTIFY_SubscribeTable

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table position_table; // page view for Real-Time Position Table position_table = Services.subscribeCreateTable(); // Subscriptions - All RTPE pages Services.subscribe(null, null, null, null, position_table); Positions.pageViewerStart(position_table, "RTP Display - ALL PAGES"); } }

### `serviceCreateDealProcessingServiceProcessParamsTable`

```java
public static Table serviceCreateDealProcessingServiceProcessParamsTable() throws OException
```

Creates the table used by the Deal Processing Service. This is a grid engine service that updates deals for Data Series changes. MINIMUM_SYSTEM_VERSION: V19

**Returns:** On success an empty table. On failure NULL

**Throws**
- OException

**AvsFunction:** DEAL_PROCESSING_SERVICE_CreateProcessParamsTable

**Example:** package com; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealProcessingTest implements IScript { public void execute(IContainerContext context) throws OException { // for simplicities sake, hard coded constans are used here. The Data Series should have data overlapping the deal int dsId = 51062; // needs to be replaced by a valid Data Series ID int dealNum = 60664; // needs to be replaced by a valid deal tracking number that can have a Data Series mapped to it. int dsVersionNum = 168; // needs to be replaced by the Data Series current version number Table process_params = Table.tableNew("process_params"); Table update_items = Table.tableNew("update_items"); try { process_params = Services.serviceCreateDealProcessingServiceProcessParamsTable(); update_items = Services.serviceCreateUpdateItemsTable(dealNum); int update_items_row = update_items.addRow(); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_UPDATE_ID_COL.toInt(), update_items_row, dsId); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_VERSION_NUM_COL.toInt(), update_items_row, dsVersionNum); int process_params_row = process_params.addRow(); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_DEAL_TRACKING_NUM_COL.toInt(), process_params_row, dealNum); process_params.setTable(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_ITEMS_COL.toInt(), process_params_row, update_items); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_TYPE_COL.toInt(), process_params_row, PROCESS_TABLE_UPDATE_TYPE.PROCESS_TABLE_UPDATE_TYPE_DATA_SERIES_QUANTITY_UPDATE.toInt()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_STATUS_COL.toInt(), process_params_row, GRID_SERVICE_UPDATE_STATUS_ENUM.GRID_SERVICE_UPDATE_STATUS_DEAL_PROCESS_PENDING.toInt()); process_params.setDateTime(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_LAST_UPDATE_COL.toInt(), process_params_row, ODateTime.getServerCurrentDateTime()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_USER_ID_COL.toInt(), process_params_row, Ref.getUserId()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_ROW_PROCESSED_COL.toInt(), process_params_row, 0); Services.processDealProcessingServiceProcessParamsTable(process_params); OConsole.oprint("Deal Processing worked\n"); } catch (Exception e) { OConsole.oprint("Deal Processing failed, " + e.toString() + "\n"); } finally { process_params.destroy(); update_items.destroy(); } } }

### `processDealProcessingServiceProcessParamsTable`

```java
public static OLF_RETURN_CODE processDealProcessingServiceProcessParamsTable( Table process_params) throws OException
```

Calls a grid engine service that updates deals for Data Series changes. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- process_params -

**Returns:** on success OLF_RETURN_SUCCEED,

**Throws**
- OException

**AvsFunction:** DEAL_PROCESSING_SERVICE_ProcessTable

**Example:** package com; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealProcessingTest implements IScript { public void execute(IContainerContext context) throws OException { // for simplicities sake, hard coded constans are used here. The Data Series should have data overlapping the deal int dsId = 51062; // needs to be replaced by a valid Data Series ID int dealNum = 60664; // needs to be replaced by a valid deal tracking number that can have a Data Series mapped to it. int dsVersionNum = 168; // needs to be replaced by the Data Series current version number Table process_params = Table.tableNew("process_params"); Table update_items = Table.tableNew("update_items"); try { process_params = Services.serviceCreateDealProcessingServiceProcessParamsTable(); update_items = Services.serviceCreateUpdateItemsTable(dealNum); int update_items_row = update_items.addRow(); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_UPDATE_ID_COL.toInt(), update_items_row, dsId); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_VERSION_NUM_COL.toInt(), update_items_row, dsVersionNum); int process_params_row = process_params.addRow(); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_DEAL_TRACKING_NUM_COL.toInt(), process_params_row, dealNum); process_params.setTable(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_ITEMS_COL.toInt(), process_params_row, update_items); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_TYPE_COL.toInt(), process_params_row, PROCESS_TABLE_UPDATE_TYPE.PROCESS_TABLE_UPDATE_TYPE_DATA_SERIES_QUANTITY_UPDATE.toInt()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_STATUS_COL.toInt(), process_params_row, GRID_SERVICE_UPDATE_STATUS_ENUM.GRID_SERVICE_UPDATE_STATUS_DEAL_PROCESS_PENDING.toInt()); process_params.setDateTime(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_LAST_UPDATE_COL.toInt(), process_params_row, ODateTime.getServerCurrentDateTime()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_USER_ID_COL.toInt(), process_params_row, Ref.getUserId()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_ROW_PROCESSED_COL.toInt(), process_params_row, 0); Services.processDealProcessingServiceProcessParamsTable(process_params); OConsole.oprint("Deal Processing worked\n"); } catch (Exception e) { OConsole.oprint("Deal Processing failed, " + e.toString() + "\n"); } finally { process_params.destroy(); update_items.destroy(); } } }

### `serviceCreateUpdateItemsTable`

```java
public static Table serviceCreateUpdateItemsTable(int deal_tracking_num) throws OException
```

Creates the table used by the Deal Processing Service. This is a grid engine service that updates deals for Data Series changes. MINIMUM_SYSTEM_VERSION: V19

**Parameters**
- deal_tracking_num -

**Returns:** On success an empty table. On failure NULL

**Throws**
- OException

**AvsFunction:** DATA_SERIES_CreateUpdateItemsTable

**Example:** package com; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealProcessingTest implements IScript { public void execute(IContainerContext context) throws OException { // for simplicities sake, hard coded constans are used here. The Data Series should have data overlapping the deal int dsId = 51062; // needs to be replaced by a valid Data Series ID int dealNum = 60664; // needs to be replaced by a valid deal tracking number that can have a Data Series mapped to it. int dsVersionNum = 168; // needs to be replaced by the Data Series current version number Table process_params = Table.tableNew("process_params"); Table update_items = Table.tableNew("update_items"); try { process_params = Services.serviceCreateDealProcessingServiceProcessParamsTable(); update_items = Services.serviceCreateUpdateItemsTable(dealNum); int update_items_row = update_items.addRow(); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_UPDATE_ID_COL.toInt(), update_items_row, dsId); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_VERSION_NUM_COL.toInt(), update_items_row, dsVersionNum); int process_params_row = process_params.addRow(); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_DEAL_TRACKING_NUM_COL.toInt(), process_params_row, dealNum); process_params.setTable(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_ITEMS_COL.toInt(), process_params_row, update_items); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_TYPE_COL.toInt(), process_params_row, PROCESS_TABLE_UPDATE_TYPE.PROCESS_TABLE_UPDATE_TYPE_DATA_SERIES_QUANTITY_UPDATE.toInt()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_STATUS_COL.toInt(), process_params_row, GRID_SERVICE_UPDATE_STATUS_ENUM.GRID_SERVICE_UPDATE_STATUS_DEAL_PROCESS_PENDING.toInt()); process_params.setDateTime(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_LAST_UPDATE_COL.toInt(), process_params_row, ODateTime.getServerCurrentDateTime()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_USER_ID_COL.toInt(), process_params_row, Ref.getUserId()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_ROW_PROCESSED_COL.toInt(), process_params_row, 0); Services.processDealProcessingServiceProcessParamsTable(process_params); OConsole.oprint("Deal Processing worked\n"); } catch (Exception e) { OConsole.oprint("Deal Processing failed, " + e.toString() + "\n"); } finally { process_params.destroy(); update_items.destroy(); } } }

### `getExternalSubjectHeaderEx`

```java
public static java.lang.String getExternalSubjectHeaderEx(java.lang.String dbname, java.lang.String server) throws OException
```

Builds valid ECOM subject string from database name and server name. MINIMUM_SYSTEM_VERSION: V22

**Parameters**
- dbname - Database name used to build ecom subject
- server - Server name used to build ecom subject

**Returns:** String containing a valid ECOM subject. Returns NULL (Exception) on failure.

**Throws**
- OException - Exceptions can be thrown if the passed in parameters are null.

**AvsFunction:** OTK_SCRIPT_NOTIFY_GetExternalSubjectHeaderEx

**Example:** String s1 = Services.getExternalSubjectHeaderEx( "db1", "server1" ) ; Services.subscribe(MSG_TYPE_ENUM.OMP_JMX_NOTIFICATION_MSG, s1, ECOM_SCOPE.EXTERNAL_MSG, this, null);

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; int num_trans; int tran_num; Transaction tran; Instrument ins; num_trans = OpService.retrieveNumTrans(); for (i = 1; i <= num_trans; i++) { tran = OpService.retrieveOriginalTran(i); retval = ChangeUserInsType (tran, "My Comm Phys Ins Type"); if (retval != OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()) { ins = tran.getInsFromTran(); tran_num = ins.getTranNum(); OpService.serviceFail ("Instrument Type for Tran Num " + tran_num + " could not be changed", 0); } } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table position_table; // page view for Real-Time Position Table position_table = Services.subscribeCreateTable(); // Subscriptions - All RTPE pages Services.subscribe(null, null, null, null, position_table); Positions.pageViewerStart(position_table, "RTP Display - ALL PAGES"); } }
```

```java
package com; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class DealProcessingTest implements IScript { public void execute(IContainerContext context) throws OException { // for simplicities sake, hard coded constans are used here. The Data Series should have data overlapping the deal int dsId = 51062; // needs to be replaced by a valid Data Series ID int dealNum = 60664; // needs to be replaced by a valid deal tracking number that can have a Data Series mapped to it. int dsVersionNum = 168; // needs to be replaced by the Data Series current version number Table process_params = Table.tableNew("process_params"); Table update_items = Table.tableNew("update_items"); try { process_params = Services.serviceCreateDealProcessingServiceProcessParamsTable(); update_items = Services.serviceCreateUpdateItemsTable(dealNum); int update_items_row = update_items.addRow(); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_UPDATE_ID_COL.toInt(), update_items_row, dsId); update_items.setInt(DEAL_PROCESSING_SERVICE_UPDATE_ITEMS_COLUMNS.UPDATE_ITEMS_VERSION_NUM_COL.toInt(), update_items_row, dsVersionNum); int process_params_row = process_params.addRow(); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_DEAL_TRACKING_NUM_COL.toInt(), process_params_row, dealNum); process_params.setTable(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_ITEMS_COL.toInt(), process_params_row, update_items); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_TYPE_COL.toInt(), process_params_row, PROCESS_TABLE_UPDATE_TYPE.PROCESS_TABLE_UPDATE_TYPE_DATA_SERIES_QUANTITY_UPDATE.toInt()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_UPDATE_STATUS_COL.toInt(), process_params_row, GRID_SERVICE_UPDATE_STATUS_ENUM.GRID_SERVICE_UPDATE_STATUS_DEAL_PROCESS_PENDING.toInt()); process_params.setDateTime(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_LAST_UPDATE_COL.toInt(), process_params_row, ODateTime.getServerCurrentDateTime()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_USER_ID_COL.toInt(), process_params_row, Ref.getUserId()); process_params.setInt(DEAL_PROCESSING_SERVICE_PROCESS_TABLE_COLUMNS.PROCESS_TABLE_ROW_PROCESSED_COL.toInt(), process_params_row, 0); Services.processDealProcessingServiceProcessParamsTable(process_params); OConsole.oprint("Deal Processing worked\n"); } catch (Exception e) { OConsole.oprint("Deal Processing failed, " + e.toString() + "\n"); } finally { process_params.destroy(); update_items.destroy(); } } }
```

```java
String s1 = Services.getExternalSubjectHeaderEx( "db1", "server1" ) ; Services.subscribe(MSG_TYPE_ENUM.OMP_JMX_NOTIFICATION_MSG, s1, ECOM_SCOPE.EXTERNAL_MSG, this, null);
```

## Provenance

Embedded pages: `Services.html`, `Services_1.html`
