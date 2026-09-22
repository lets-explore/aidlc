# QtyMgmt

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class QtyMgmt extends java.lang.Object`

This class contains methods related to Quantity Management.

## Constructors

### `QtyMgmt`

```java
public QtyMgmt()
```

No description documented.

## Methods

### `allocateDeliveryQty`

```java
public static int allocateDeliveryQty( Table qm, double delivery_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Allocates the given quantity over the delivery quantity results of a executeQuery () call. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_AllocateDeliveryQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `allocateReceiptQty`

```java
public static int allocateReceiptQty( Table qm, double receipt_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Allocates the given quantity over the receipt quantity results of a executeQuery () call. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- receipt_qty - The amount to be allocated.
- force_ftb_on - Consider each nomination~s force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_AllocateReceiptQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `createAccessData`

```java
public static Table createAccessData() throws OException
```

This function creates the necessary control structures for subsequent calls to QTYMGMT functions. It must be called before any other QTYMGMT function is called. When finished, free the allocated resources with a call to destroyAccessData (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** QTYMGMT_CreateAccessData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr)) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `destroyAccessData`

```java
public static int destroyAccessData( Table qm) throws OException
```

This function reclaims the resources allocated during the createAccessData () and other QTYMGMT calls. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_DestroyAccessData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `executeQuery`

```java
public static int executeQuery( Table qm) throws OException
```

Retrieves data that matches the query arguments specified in previous QTYMGMT_SetQueryXXX() calls. The data retrieved can then be manipulated by other QTYMGMT calls. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_ExecuteQuery

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `save`

```java
public static int save( Table qm) throws OException
```

Processes and saves any changes made to Quantity Management. Prerequisites- createAccessData () must be used first. Security: GAS_SCHED_MANAGE_QUANTITIES_SAVE (43015) GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; Table commSchedEdiQuantity = Table.tableNew("schedQty"); int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } QtyMgmt.allocateReceiptQty (qm, 3001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.allocateDeliveryQty(qm, 2001.0, 0, "Daily Update with Scheduled Qty"); try { QtyMgmt.save(qm, commSchedEdiQuantity); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); commSchedEdiQuantity.destroy(); OConsole.oprint("QM Test End\n"); } }

### `save`

```java
public static int save( Table qm, Table edi_quantity_table) throws OException
```

Processes and saves any changes made to Quantity Management. Prerequisites- createAccessData () must be used first. Security: GAS_SCHED_MANAGE_QUANTITIES_SAVE (43015) GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. PREREQUISITES: User must load qm table using other QtyMgmt APIs. MINIMUM_SYSTEM_VERSION: V23 SECURITY: 43015, 'Save Qty Mgmt'

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- edi_quantity_table - If set to NULL, no change to save. If set to a scheduled qty table (matching database table comm_sched_edi_quantity), will update the process_flag in that database table.

**Returns:** Returns 1 on success and others on failure

**Throws**
- OException - Exceptions can take place for invalid inputs (such as empty or malformed tables) and for any failure while updating the scheduled quantities and processing the associated transactions.

**AvsFunction:** QTYMGMT_Save

**Example:** package com.customer.t1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = null; Table qm = null; Table commSchedEdiQuantity = Table.tableNew("schedQty"); int ret; OConsole.oprint("QM Test Begin\n"); try { qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); QtyMgmt.save(qm); QtyMgmt.allocateReceiptQty (qm, 3001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.allocateDeliveryQty(qm, 2001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.save(qm, commSchedEdiQuantity); } } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); commSchedEdiQuantity.destroy(); } OConsole.oprint("QM Test End\n"); } }

### `setDeliveryQty`

```java
public static int setDeliveryQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given quantity as the delivery quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setDeliveryQty(qm, 92045, set_dt, 100.0, 0, "Delivery Update"); } catch (OException exception) { OConsole.oprint("QM Set Delivery Quantity Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setDeliveryQty`

```java
public static int setDeliveryQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the delivery quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setDeliveryQty(qm, 92045, set_dt, 0.0, 0, "Delivery Update", 1); } catch (OException exception) { OConsole.oprint("QM Remove Delivery Quantity Record Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setDeliveryDealQty`

```java
public static int setDeliveryDealQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given quantity as the delivery quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryDealQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setDeliveryDealQty`

```java
public static int setDeliveryDealQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the delivery quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryDealQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setDeliveryEDIQty`

```java
public static int setDeliveryEDIQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, java.lang.String comments) throws OException
```

Set the given quantity as the EDI delivery quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryEDIQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID ; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryID = 20033; double quantity = 1000.0; QtyMgmt.setDeliveryEDIQty(qm, deliveryID, set_dt, quantity, "Delivery Update"); QtyMgmt.save(qm); finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }

### `setFuelQty`

```java
public static int setFuelQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_qty, int force_ftb_on, java.lang.String comments) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm -
- delivery_id -
- delivery_dt -
- fuel_qty -
- force_ftb_on -
- comments -

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setFuelQty`

```java
public static int setFuelQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_qty, int force_ftb_on, java.lang.String comments, int fuel_receipt_delivery) throws OException
```

MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm -
- delivery_id -
- delivery_dt -
- fuel_qty -
- force_ftb_on -
- comments -
- fuel_receipt_delivery -

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update", 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setFuelQty`

```java
public static int setFuelQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_qty, int force_ftb_on, java.lang.String comments, int fuel_receipt_delivery, int omit_imbalance) throws OException
```

Sets the given fuel quantity for given delivery_id and date if that delivery_id and date exist in the results of a executeQuery () call. Prerequisites: executeQuery () needs to be run to obtain nomination data to work on. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery_id of the nomination to be changed.
- delivery_dt - The nomination date of the nomination to be changed.
- fuel_qty - The amount to be set.
- force_ftb_on - Consider the nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- fuel_receipt_delivery -
- omit_imbalance -

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update", 0, 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setReceiptQty`

```java
public static int setReceiptQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given quantity as the receipt quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setReceiptQty(qm, 92045, set_dt, 100.0, 0, "Receipt Update"); } catch (OException exception) { OConsole.oprint("QM Set Receipt Quantity Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setReceiptQty`

```java
public static int setReceiptQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the receipt quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V10R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets receipt volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setReceiptQty(qm, 92045, set_dt, 0.0, 0, "Receipt Update", 1); } catch (OException exception) { OConsole.oprint("QM Remove Receipt Quantity Record Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setReceiptDealQty`

```java
public static int setReceiptDealQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given quantity as the delivery quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptDealQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setReceiptDealQty`

```java
public static int setReceiptDealQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the delivery quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptDealQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setReceiptEDIQty`

```java
public static int setReceiptEDIQty( Table qm, int delivery_id, ODateTime delivery_dt, double qty, java.lang.String comments) throws OException
```

Set the given quantity as the EDI receipt quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- qty - The amount to be allocated.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptEDIQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID ; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryID = 20033; double quantity = 1000.0; QtyMgmt.setReceiptEDIQty(qm, deliveryID, set_dt, quantity, "Receipt Update"); QtyMgmt.save(qm); finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }

### `setQueryCounterparty`

```java
public static int setQueryCounterparty( Table qm, int party_id) throws OException
```

For the next call to executeQuery (), only return data whose counterparty id matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- party_id - A business unit id as would be found in database table ab_tran's external_bunit column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryCounterParty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryCounterparty(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryDealNum`

```java
public static int setQueryDealNum( Table qm, int deal_num_id) throws OException
```

For the next call to executeQuery (), only return data whose deal number id matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- deal_num_id - A service provider deal number as would be found in database table comm_schedule_delivery's service_provider_deal_num column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryDealNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryDealNum(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryDeliveries`

```java
public static int setQueryDeliveries( Table qm, java.lang.String delivery_ids) throws OException
```

For the next call to executeQuery (), only return data whose delivery id matches one of the given values. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_ids - A comma-separated list of delivery id's (delivery_id"s as would be found in database table comm_schedule_delivery"s delivery_id column).

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryDeliveries

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryDeliveries(qm, ""); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryGasDayEnd`

```java
public static int setQueryGasDayEnd( Table qm, ODateTime gas_day_end_dt) throws OException
```

For the next call to executeQuery (), only return data whose gas day value is less than or equal to the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- gas_day_end_dt - A ODateTime structure where the time component is ignored (references database table comm_schedule_delivery's end_date_time column).

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryGasDayEnd

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryGasDayEnd(qm, dt); QtyMgmt.setQueryGasDayStart(qm, dt); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryGasDayStart`

```java
public static int setQueryGasDayStart( Table qm, ODateTime gas_day_start_dt) throws OException
```

For the next call to executeQuery (), only return data whose gas day value is greater than or equal to the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- gas_day_start_dt - A ODateTime structure where the time component is ignored (references database table comm_schedule_delivery's start_date_time column).

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryGasDayStart

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryGasDayEnd(qm, dt); QtyMgmt.setQueryGasDayStart(qm, dt); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr)) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryLocation`

```java
public static int setQueryLocation( Table qm, int location_id) throws OException
```

For the next call to executeQuery (), only return data whose receipt or delivery location matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- location_id - A location id as would be found in database table comm_schedule_delivery's receipt_location_id or delivery_location_id columns.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryLocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryProdMonth`

```java
public static int setQueryProdMonth( Table qm, ODateTime prod_month_dt) throws OException
```

For the next call to executeQuery (), only return data whose gas day value is within the given month/year, inclusive. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- prod_month_dt - A ODateTime structure where the time component is ignored (references database table comm_schedule_delivery's start_date_time and end_data_time columns).

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryProdMonth

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryServiceProviderDeal`

```java
public static int setQueryServiceProviderDeal( Table qm, int service_provider_id) throws OException
```

For the next call to executeQuery (), only return data whose service provider matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- service_provider_id - A service provider id as would be found in database table comm_schedule_delivery's pipeline_id column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryServiceProvider

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryServiceProviderDealNum`

```java
public static int setQueryServiceProviderDealNum( Table qm, int service_provider_deal_num) throws OException
```

For the next call to executeQuery (), only return data whose service provider deal number matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- service_provider_deal_num - A service provider id as would be found in database table comm_schedule_delivery's service_provider_deal_num column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryServiceProviderDeal

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryServiceProviderDealNum(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setQueryVolumeType`

```java
public static int setQueryVolumeType( Table qm, int volume_type_id) throws OException
```

For the next call to executeQuery (), only return data whose volume type matches the given value. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- volume_type_id - A volume type id as would be found in database table comm_schedule_header's volume_type column. Only values VOLUME_TYPE.VOLUME_TYPE_SCHEDULED, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED, and VOLUME_TYPE.VOLUME_TYPE_ACTUAL are used in Quantity Management.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetQueryVolumeType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setSummaryGroupExternalLentityN`

```java
public static int setSummaryGroupExternalLentityN( Table qm, java.lang.String party_short_name) throws OException
```

For the next call to executeQuery (), summary data will be grouped by external_lentity. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed (). Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- party_short_name - A party name as would be found in database table party's short_name column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupExternalLentityN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupDeliveryContractN`

```java
public static int setSummaryGroupDeliveryContractN( Table qm, java.lang.String contract_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by delivery contract. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- contract_id - A contract id as would be found in database table comm_schedule_deliv_contracts' contract_id column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupDeliveryContractN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, delivery contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty(qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupDeliveryExternalLentityN`

```java
public static int setSummaryGroupDeliveryExternalLentityN( Table qm, java.lang.String party_short_name) throws OException
```

For the next call to executeQuery (), summary data will be grouped by delivery external_lentity. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- party_short_name - A party name as would be found in database table party's short_name column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupDeliveryExternalLentityN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupDeliveryLocation`

```java
public static int setSummaryGroupDeliveryLocation( Table qm, int del_location_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by location_id. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- del_location_id - A location id as would be found in database table comm_schedule_delivery's delivery_location_id column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupDeliveryLocationId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupLocation`

```java
public static int setSummaryGroupLocation( Table qm, int location_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by location_id. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- location_id - A location id as would be found in database table comm_schedule_delivery's delivery_location_id column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupLocationId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupPackageIdN`

```java
public static int setSummaryGroupPackageIdN( Table qm, java.lang.String package_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by package_id. This call will only have an affect if setSummaryOn () has been called. Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- package_id - A package id as would be found in database table comm_schedule_deliv_contracts' package_id column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupPackageIdN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, delivery contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty(qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupReceiptContractN`

```java
public static int setSummaryGroupReceiptContractN( Table qm, java.lang.String contract_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by contract_id. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- contract_id - A contract id as would be found in database table comm_schedule_deliv_contracts' contract_id column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupReceiptContractN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupReceiptExternalLentityN`

```java
public static int setSummaryGroupReceiptExternalLentityN( Table qm, java.lang.String party_short_name) throws OException
```

For the next call to executeQuery (), summary data will be grouped by receipt external lentity. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- party_short_name - A party name as would be found in database table party's short_name

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupReceiptExternalLentityN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupReceiptLocation`

```java
public static int setSummaryGroupReceiptLocation( Table qm, int rec_location_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by location_id. This call will only have an affect if setSummaryOn () has been called and a pathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- rec_location_id - A location id as would be found in database table comm_schedule_delivery's receipt_location_id column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupReceiptLocationId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptLocation(qm, 3247); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupServiceProviderDealNum`

```java
public static int setSummaryGroupServiceProviderDealNum( Table qm, int service_provider_deal_num) throws OException
```

For the next call to executeQuery (), summary data will be grouped by service_provider_deal_num. This call will only have an affect if setSummaryOn () has been called. Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. @param qm - The table pointer originally returned from createAccessData () service_provider_deal_num - A service provider deal as would be found in database table comm_schedule_delivery's service_provider_deal_num column. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm -
- service_provider_deal_num -

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupServiceProviderDealNum

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupServiceProviderDealNum(qm, 25724); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupServiceProvider`

```java
public static int setSummaryGroupServiceProvider( Table qm, int service_provider_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by service_provider_id. This call will only have an affect if setSummaryOn () has been called. Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- service_provider_id - A service provider id as would be found in database table comm_schedule_delivery's pipeline_id column.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupServiceProviderId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, delivery contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty(qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupNomTransactionType`

```java
public static int setSummaryGroupNomTransactionType( Table qm, int nom_tran_type_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by nom_tran_type_id. This call will only have an affect if setSummaryOn () has been called. Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- nom_tran_type_id - A nomination transaction type as would be found in database table xxx's nom_tran_type_id column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupNomTransactionType

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupNomTransactionType(qm, 20005); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryGroupUpDnContractN`

```java
public static int setSummaryGroupUpDnContractN( Table qm, java.lang.String contract_id) throws OException
```

For the next call to executeQuery (), summary data will be grouped by contract id. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed (). Subsequent calls to this api will only change the value used to find the correct summary row when updating receipt and delivery quantities. It will not cause grouping to be reordered among any other groups that may have been set. If another grouping order is desired, clearSummaryGroups () must be called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- contract_id - A contract id as would be found in database table comm_schedule_deliv_contracts' contract_id column. This value will be used by setSummaryDeliveryQty () and setSummaryReceiptQty () to locate the correct summary row to update.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryGroupUpDnContractN

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryOff`

```java
public static int setSummaryOff( Table qm) throws OException
```

For the next call to executeQuery (), disable summary data creation. NONE Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryOff

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `setSummaryOn`

```java
public static int setSummaryOn( Table qm) throws OException
```

For the next call to executeQuery (), enable summary data creation Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryOn

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `setSummaryPathed`

```java
public static int setSummaryPathed( Table qm, int on_off) throws OException
```

For the next call to executeQuery (), gather summary data in pathed format. This call will only have an affect if setSummaryOn () has been called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- on_off - 1 set turn feature on, 0 = turn feature off.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryPathed

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `setSummarySingleLocation`

```java
public static int setSummarySingleLocation( Table qm, int on_off) throws OException
```

For the next call to executeQuery (), filter out unpathed summary rows whose location_id does not equal the location_id specified by a prior setQueryLocation () call. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed (). Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- on_off - 1 set turn feature on, 0 = turn feature off.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummarySingleLocation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); QtyMgmt.setSummarySingleLocation(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `setSummaryFilterPoolRec`

```java
public static int setSummaryFilterPoolRec( Table qm, int on_off) throws OException
```

For the next call to executeQuery (), remove receipts at a pool from unpathed summary results. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed () Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- on_off - 1 set turn feature on, 0 = turn feature off.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryFilterPoolRec

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); num_rows = QtyMgmt.executeQuery(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `setSummaryFilterPoolDel`

```java
public static int setSummaryFilterPoolDel( Table qm, int on_off) throws OException
```

For the next call to executeQuery (), remove deliveries to a pool from unpathed summary results. This call will only have an affect if setSummaryOn () has been called and an unpathed summary has been selected with setSummaryPathed (). Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- on_off - 1 set turn feature on, 0 = turn feature off.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryFilterPoolDel

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); num_rows = QtyMgmt.executeQuery(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }

### `clearSummaryGroups`

```java
public static int clearSummaryGroups( Table qm) throws OException
```

This api removes any existing summary grouping created during the current session in order to setup a new summary grouping. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().

**Throws**
- OException

**AvsFunction:** QTYMGMT_ClearSummaryGroups

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0){ QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0){ QtyMgmt.setSummaryReceiptQty (qm, 2000.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliveryQty(qm, 1900.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryReceiptQty`

```java
public static int setSummaryReceiptQty( Table qm, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given quantity as the receipt quantity for the summary row identified by prior QTYMGMT_SetSummaryGroup calls. This call will only have an affect if setSummaryOn () has been called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryReceiptQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryDeliveryQty`

```java
public static int setSummaryDeliveryQty( Table qm, double qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given quantity as the delivery quantity for the summary row identified by prior QTYMGMT_SetSummaryGroup calls. This call will only have an affect if setSummaryOn () has been called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- qty - The amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryDeliveryQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 2000.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliveryQty(qm, 1900.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }

### `allocateDeliverySecQty`

```java
public static int allocateDeliverySecQty( Table qm, double delivery_sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Allocates the given secondary quantity over the delivery secondary quantity results of a executeQuery () call. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_sec_qty - The secondary quantity amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and 0 on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_AllocateDeliverySecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptSecQty (qm, 50.0, 0, "Daily Update"); QtyMgmt.allocateDeliverySecQty(qm, 50.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `allocateReceiptSecQty`

```java
public static int allocateReceiptSecQty( Table qm, double receipt_sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Allocates the given secondary quantity over the receipt secondary quantity results of a executeQuery () call. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- receipt_sec_qty - The secondary quantity amount to be allocated.
- force_ftb_on - Consider each nomination~s force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and 0 on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_AllocateReceiptSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptSecQty (qm, 50.0, 0, "Daily Update"); QtyMgmt.allocateDeliverySecQty(qm, 50.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setDeliverySecQty`

```java
public static int setDeliverySecQty( Table qm, int delivery_id, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given secondary quantity as the delivery secondary quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliverySecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0){ QtyMgmt.setDeliverySecQty(qm, 500, set_dt, 0.0, 0, "Delivery Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setDeliverySecQty`

```java
public static int setDeliverySecQty( Table qm, int delivery_id, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set the given secondary quantity as the delivery secondary quantity for the given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliverySecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0){ QtyMgmt.setDeliverySecQty(qm, 500, set_dt, 0.0, 0, "Delivery Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setDeliveryDealSecQty`

```java
public static int setDeliveryDealSecQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given quantity as the delivery secondary quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryDealSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setDeliveryDealSecQty`

```java
public static int setDeliveryDealSecQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the delivery secondary quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetDeliveryDealSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setReceiptSecQty`

```java
public static int setReceiptSecQty( Table qm, int delivery_id, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given secondary quantity as the receipt quantity for the given secondary delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setReceiptSecQty(qm, 500, set_dt, 0.0, 0, "Receipt Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setReceiptSecQty`

```java
public static int setReceiptSecQty( Table qm, int delivery_id, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given secondary quantity as the receipt quantity for the given secondary delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets receipt volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setReceiptSecQty(qm, 500, set_dt, 0.0, 0, "Receipt Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setReceiptDealSecQty`

```java
public static int setReceiptDealSecQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given quantity as the delivery secondary quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptDealSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setReceiptDealSecQty`

```java
public static int setReceiptDealSecQty( Table qm, int delivery_id, int deal_num, ODateTime delivery_dt, double sec_qty, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given quantity as the delivery secondary quantity for the given delivery id, deal number, and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V23

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- deal_num - The deal number on the nomination whose quantity is to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets delivery volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetReceiptDealSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }

### `setFuelSecQty`

```java
public static int setFuelSecQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Sets the given fuel secondary quantity for given delivery_id and date if that delivery_id and date exist in the results of a executeQuery () call. Prerequisites: executeQuery () needs to be run to obtain nomination data to work on. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery_id of the nomination to be changed.
- delivery_dt - The nomination date of the nomination to be changed.
- fuel_sec_qty - The amount in secondary unit to be set.
- force_ftb_on - Consider the nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setFuelSecQty`

```java
public static int setFuelSecQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_sec_qty, int force_ftb_on, java.lang.String comments, int fuel_receipt_delivery) throws OException
```

Sets the given fuel secondary quantity for given delivery_id and date if that delivery_id and date exist in the results of a executeQuery () call. Prerequisites: executeQuery () needs to be run to obtain nomination data to work on. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery_id of the nomination to be changed.
- delivery_dt - The nomination date of the nomination to be changed.
- fuel_sec_qty - The amount in secondary unit to be set.
- force_ftb_on - Consider the nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- fuel_receipt_delivery - Fuel receipt delivery

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update", 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setFuelSecQty`

```java
public static int setFuelSecQty( Table qm, int delivery_id, ODateTime delivery_dt, double fuel_sec_qty, int force_ftb_on, java.lang.String comments, int fuel_receipt_delivery, int omit_imbalance) throws OException
```

Sets the given fuel secondary quantity for given delivery_id and date if that delivery_id and date exist in the results of a executeQuery () call. Prerequisites: executeQuery () needs to be run to obtain nomination data to work on. GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery_id of the nomination to be changed.
- delivery_dt - The nomination date of the nomination to be changed.
- fuel_sec_qty - The amount in secondary unit to be set.
- force_ftb_on - Consider the nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- fuel_receipt_delivery - Fuel receipt delivery
- omit_imbalance - Omit imbalance option

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetFuelSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update", 0, 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setSummaryDeliverySecQty`

```java
public static int setSummaryDeliverySecQty( Table qm, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given secondary quantity as the delivery secondary quantity for the summary row identified by prior QTYMGMT_SetSummaryGroup calls. This call will only have an affect if setSummaryOn () has been called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- sec_qty - The secondary amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryDeliverySecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 25.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliverySecQty(qm, 25.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 50.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliverySecQty(qm, 50.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }

### `setSummaryReceiptSecQty`

```java
public static int setSummaryReceiptSecQty( Table qm, double sec_qty, int force_ftb_on, java.lang.String comments) throws OException
```

Set the given secondary quantity as the receipt secondary quantity for the summary row identified by prior QTYMGMT_SetSummaryGroup calls. This call will only have an affect if setSummaryOn () has been called. Prerequisites: createAccessData () must be called before any other QTYMGMT api can be called. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- sec_qty - The secondary quantity amount to be allocated.
- force_ftb_on - Consider each nomination's force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetSummaryReceiptSecQty

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 25.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliverySecQty (qm, 25.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }

### `setGrossHeatingValue`

```java
public static int setGrossHeatingValue( Table qm, int delivery_id, ODateTime delivery_dt, double gross_heating_value, int force_ftb_on, java.lang.String comments) throws OException
```

Set or remove the given gross heating value for given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V12

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- gross_heating_value - The gross heating value.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetGrossHeatingValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setGrossHeatingValue(qm, 35, set_dt, 0.0, 0, "Gross Heating Value Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setGrossHeatingValue`

```java
public static int setGrossHeatingValue( Table qm, int delivery_id, ODateTime delivery_dt, double gross_heating_value, int force_ftb_on, java.lang.String comments, int remove_record) throws OException
```

Set or remove the given gross heating value for given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- gross_heating_value - The gross heating value.
- force_ftb_on - Consider each nominations force-to-balance flag to be on.
- comments - Remarks to be saved with the new allocation when save () is called.
- remove_record - If set to 0, sets receipt volume. If set to 1, removes the volume record, which is equivalent to blanking out volume value in the GUI.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetGrossHeatingValue

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setGrossHeatingValue(qm, 35, set_dt, 0.0, 0, "Gross Heating Value Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setForceToBalance`

```java
public static int setForceToBalance( Table qm, int delivery_id, ODateTime delivery_dt, int force_to_balance) throws OException
```

No description documented.

**Throws**
- OException

### `setAutoCalculateGHV`

```java
public static int setAutoCalculateGHV( Table qm, int delivery_id, ODateTime delivery_dt, int auto_calculate_ghv) throws OException
```

Set the auto calculate gross heating value flag for given delivery id and delivery date if found in the executeQuery () results. Prerequisites: createAccessData () and executeQuery (). GUI: Trading Manager / Blotters -> Scheduling -> Gas Scheduling -> Quantity Management MINIMUM_SYSTEM_VERSION: V18

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The delivery date of the nomination to be changed.
- auto_calculate_ghv - The value for setting the auto calculate gross heating value flag, 1 is true, 0 is false.

**Returns:** Returns 1 on success, otherwise exception will be thrown

**Throws**
- OException

**AvsFunction:** QTYMGMT_SetAutoCalculateGHV

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { String strMsg = ""; try { strMsg = "Set Auto Calculate GHV"; QtyMgmt.setAutoCalculateGHV(qm, 2001, dt, 1); strMsg = "Set Receipt Quantity"; QtyMgmt.setReceiptQty(qm, 2001, dt, 1000, 0, "Receipt Qty Update"); strMsg = "save"; QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM " + strMsg + " Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }

### `setOverrideEDIReceiptFlag`

```java
public static int setOverrideEDIReceiptFlag( Table qm, int delivery_id, ODateTime delivery_dt, int overrideEDIReceipt, java.lang.String comments) throws OException
```

This method sets the overrideEDIReceiptFlag flag so that plugins can set the scheduled receipt quantity for the nomination, overriding the value provided by EDI. This is only for use with nominations that have been sent to EDI. PREREQUISITES: Prerequisites: createAccessData () and executeQuery (). ASSOCIATED_GUI_PROCESS: Gas Scheduling - Quantity Management->Nominations->Override EDI Scheduled/Estimated Receipt MINIMUM_SYSTEM_VERSION: V23 SPECIFIC_CONTEXT: For performing Quantity Management on pipelines and contracts that have EDI enabled.

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The date of the quantity to be overriden.
- overrideEDIReceipt - Flag to override quantity from EDI.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException - Method will throw OException if EDI is not licensed, or if inputs are invalid.

**AvsFunction:** QTYMGMT_SetOverrideEDIReceiptFlag

**Example:** package com.customer.t1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = null, set_dt; Table qm = null; int ret = 0; int deliveryID; OConsole.oprint("QM Test Begin\n"); try { qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); deliveryID = 20033; double quantity = 1000.0; if(ret > 0) { QtyMgmt.setOverrideEDIDeliveryFlag(qm, deliveryID, set_dt, 1, "comment"); QtyMgmt.setDeliveryQty(qm, deliveryID, set_dt, quantity, 0, "comment"); QtyMgmt.save(qm); } } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }

### `setOverrideEDIDeliveryFlag`

```java
public static int setOverrideEDIDeliveryFlag( Table qm, int delivery_id, ODateTime delivery_dt, int overrideEDIDelivery, java.lang.String comments) throws OException
```

This method sets the overrideEDIDeliveryFlag flag so that plugins can set the scheduled receipt quantity for the nomination, overriding the value provided by EDI. This is only for use with nominations that have been sent to EDI. PREREQUISITES: Prerequisites: createAccessData () and executeQuery (). ASSOCIATED_GUI_PROCESS: Gas Scheduling - Quantity Management->Nominations->Override EDI Scheduled/Estimated Receipt MINIMUM_SYSTEM_VERSION: V23 SPECIFIC_CONTEXT: For performing Quantity Management on pipelines and contracts that have EDI enabled.

**Parameters**
- qm - The table pointer originally returned from createAccessData ().
- delivery_id - The delivery id of the nomination to be changed.
- delivery_dt - The date of the quantity to be overriden.
- overrideEDIDelivery - Flag to override quantity from EDI.
- comments - Remarks to be saved with the new allocation when save () is called.

**Returns:** returns 1 on success and others on failure

**Throws**
- OException - Method will throw OException if EDI is not licensed, or if inputs are invalid.

**AvsFunction:** QTYMGMT_SetOverrideEDIDeliveryFlag

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); deliveryID = 20033; double quantity = 1000.0; if(ret > 0) { QtyMgmt.setOverrideEDIDeliveryFlag(qm, deliveryID, set_dt, 1, "comment"); QtyMgmt.setDeliveryQuantity(qm, deliveryID, set_dt, quantity, 0, "comment"); QtyMgmt.save(qm); } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr)) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; Table commSchedEdiQuantity = Table.tableNew("schedQty"); int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } QtyMgmt.allocateReceiptQty (qm, 3001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.allocateDeliveryQty(qm, 2001.0, 0, "Daily Update with Scheduled Qty"); try { QtyMgmt.save(qm, commSchedEdiQuantity); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); commSchedEdiQuantity.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
package com.customer.t1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = null; Table qm = null; Table commSchedEdiQuantity = Table.tableNew("schedQty"); int ret; OConsole.oprint("QM Test Begin\n"); try { qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); QtyMgmt.save(qm); QtyMgmt.allocateReceiptQty (qm, 3001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.allocateDeliveryQty(qm, 2001.0, 0, "Daily Update with Scheduled Qty"); QtyMgmt.save(qm, commSchedEdiQuantity); } } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); commSchedEdiQuantity.destroy(); } OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setDeliveryQty(qm, 92045, set_dt, 100.0, 0, "Delivery Update"); } catch (OException exception) { OConsole.oprint("QM Set Delivery Quantity Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setDeliveryQty(qm, 92045, set_dt, 0.0, 0, "Delivery Update", 1); } catch (OException exception) { OConsole.oprint("QM Remove Delivery Quantity Record Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID ; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryID = 20033; double quantity = 1000.0; QtyMgmt.setDeliveryEDIQty(qm, deliveryID, set_dt, quantity, "Delivery Update"); QtyMgmt.save(qm); finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update", 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelQty(qm, 92045, set_dt, 100.0, 0, "Fuel Update", 0, 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setReceiptQty(qm, 92045, set_dt, 100.0, 0, "Receipt Update"); } catch (OException exception) { OConsole.oprint("QM Set Receipt Quantity Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); try { ret = QtyMgmt.executeQuery(qm); } catch (OException exception) { OConsole.oprint("QM Execute Query Failed.\n"); Util.exitFail(); } OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); try { QtyMgmt.setReceiptQty(qm, 92045, set_dt, 0.0, 0, "Receipt Update", 1); } catch (OException exception) { OConsole.oprint("QM Remove Receipt Quantity Record Failed.\n"); Util.exitFail(); } try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); Util.exitFail(); } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID ; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryID = 20033; double quantity = 1000.0; QtyMgmt.setReceiptEDIQty(qm, deliveryID, set_dt, quantity, "Receipt Update"); QtyMgmt.save(qm); finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryCounterparty(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryDealNum(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryDeliveries(qm, ""); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryGasDayEnd(qm, dt); QtyMgmt.setQueryGasDayStart(qm, dt); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryGasDayEnd(qm, dt); QtyMgmt.setQueryGasDayStart(qm, dt); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr)) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); QtyMgmt.setQueryServiceProviderDealNum(qm, 0); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.allocateDeliveryQty(qm, 2000.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, delivery contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty(qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupReceiptLocation(qm, 3247); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupServiceProviderDealNum(qm, 25724); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupNomTransactionType(qm, 20005); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); QtyMgmt.setSummarySingleLocation(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty (qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); num_rows = QtyMgmt.executeQuery(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); QtyMgmt.setSummaryOff(qm); num_rows = QtyMgmt.executeQuery(qm); QtyMgmt.allocateReceiptQty (qm, 3000.0, 0, "Daily Update"); QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0){ QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0){ QtyMgmt.setSummaryReceiptQty (qm, 2000.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliveryQty(qm, 1900.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 1000.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliveryQty(qm, 950.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptQty (qm, 2000.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliveryQty(qm, 1900.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptSecQty (qm, 50.0, 0, "Daily Update"); QtyMgmt.allocateDeliverySecQty(qm, 50.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch (OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Aug-2003"); QtyMgmt.setQueryServiceProviderDeal(qm, 40121); QtyMgmt.setQueryLocation(qm, 41496); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ QtyMgmt.allocateReceiptSecQty (qm, 50.0, 0, "Daily Update"); QtyMgmt.allocateDeliverySecQty(qm, 50.0, 0, "Daily Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0){ QtyMgmt.setDeliverySecQty(qm, 500, set_dt, 0.0, 0, "Delivery Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0){ QtyMgmt.setDeliverySecQty(qm, 500, set_dt, 0.0, 0, "Delivery Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setDeliveryDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setReceiptSecQty(qm, 500, set_dt, 0.0, 0, "Receipt Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setReceiptSecQty(qm, 500, set_dt, 0.0, 0, "Receipt Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update"); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table qm = null; ODateTime dt = null, set_dt = null; int ret = 0; try { OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); int deliveryId = 20004; int dealNum = 20024; QtyMgmt.setReceiptDealSecQty(qm, deliveryId, dealNum, set_dt, 0.0, 0, "Delivery Update", 0); QtyMgmt.save(qm); } finally { if (Table.isValidTable(qm)) QtyMgmt.destroyAccessData(qm); if (dt != null) dt.destroy(); if (set_dt != null) set_dt.destroy(); OConsole.oprint("QM Test End\n"); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update"); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update", 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); if (ret > 0){ set_dt = ODateTime.strToDateTime("15-Oct-2006"); QtyMgmt.setFuelSecQty(qm, 92045, set_dt, 5.0, 0, "Fuel Update", 0, 0); try { QtyMgmt.save(qm); } catch(OException oerr) { OConsole.oprint("QM Save Failed with error code " + oerr.getMessage() + "\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryLocation(qm, 42516); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 0); // Group summary data by service provider, contract, and package_id. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); QtyMgmt.setSummaryGroupPackageIdN(qm, ""); QtyMgmt.setSummarySingleLocation(qm, 1); QtyMgmt.setSummaryFilterPoolRec(qm, 1); QtyMgmt.setSummaryFilterPoolDel(qm, 1); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 25.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliverySecQty(qm, 25.0, 0, "summary test 1b"); } QtyMgmt.setQueryServiceProviderDeal(qm, 40265); // ReGroup summary data by contract. QtyMgmt.clearSummaryGroups(qm); QtyMgmt.setSummaryGroupUpDnContractN(qm, "3247"); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 50.0, 0, "summary test 2a"); QtyMgmt.setSummaryDeliverySecQty(qm, 50.0, 0, "summary test 2b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = ODateTime.strToDateTime("01-Nov-2006"); int num_rows = -1; Table qm = QtyMgmt.createAccessData(); // Query for November Bay Gas data. QtyMgmt.setQueryServiceProviderDeal(qm, 40263); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); // Enable unpathed summary data creation. QtyMgmt.setSummaryOn(qm); QtyMgmt.setSummaryPathed(qm, 1); // Group summary data by service provider, delivery external_lentity, and location. QtyMgmt.setSummaryGroupServiceProvider(qm, 40263); QtyMgmt.setSummaryGroupDeliveryExternalLentityN(qm, "ALABAMAELECT - LE"); QtyMgmt.setSummaryGroupDeliveryLocation(qm, 59104); num_rows = QtyMgmt.executeQuery(qm); if (num_rows > 0) { QtyMgmt.setSummaryReceiptSecQty (qm, 25.0, 0, "summary test 1a"); QtyMgmt.setSummaryDeliverySecQty (qm, 25.0, 0, "summary test 1b"); } QtyMgmt.destroyAccessData(qm); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setGrossHeatingValue(qm, 35, set_dt, 0.0, 0, "Gross Heating Value Update"); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { QtyMgmt.setGrossHeatingValue(qm, 35, set_dt, 0.0, 0, "Gross Heating Value Update", 1); try { QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM Save Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_ALLOCATED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); if(ret > 0) { String strMsg = ""; try { strMsg = "Set Auto Calculate GHV"; QtyMgmt.setAutoCalculateGHV(qm, 2001, dt, 1); strMsg = "Set Receipt Quantity"; QtyMgmt.setReceiptQty(qm, 2001, dt, 1000, 0, "Receipt Qty Update"); strMsg = "save"; QtyMgmt.save(qm); } catch (OException exception) { OConsole.oprint("QM " + strMsg + " Failed.\n"); } } QtyMgmt.destroyAccessData(qm); dt.destroy(); OConsole.oprint("QM Test End\n"); } }
```

```java
package com.customer.t1; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt = null, set_dt; Table qm = null; int ret = 0; int deliveryID; OConsole.oprint("QM Test Begin\n"); try { qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); deliveryID = 20033; double quantity = 1000.0; if(ret > 0) { QtyMgmt.setOverrideEDIDeliveryFlag(qm, deliveryID, set_dt, 1, "comment"); QtyMgmt.setDeliveryQty(qm, deliveryID, set_dt, quantity, 0, "comment"); QtyMgmt.save(qm); } } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class sampleScript implements IScript { public void execute(IContainerContext context) throws OException { ODateTime dt, set_dt; Table qm; int ret = 0; int deliveryID; OConsole.oprint("QM Test Begin\n"); qm = QtyMgmt.createAccessData(); dt = ODateTime.strToDateTime("01-Oct-2006"); QtyMgmt.setQueryServiceProviderDeal(qm, 40124); QtyMgmt.setQueryProdMonth(qm, dt); QtyMgmt.setQueryVolumeType(qm, VOLUME_TYPE.VOLUME_TYPE_SCHEDULED.toInt()); ret = QtyMgmt.executeQuery(qm); OConsole.oprint("QM Query - Rows Fetched: " + ret + "\n"); set_dt = ODateTime.strToDateTime("15-Oct-2006"); deliveryID = 20033; double quantity = 1000.0; if(ret > 0) { QtyMgmt.setOverrideEDIDeliveryFlag(qm, deliveryID, set_dt, 1, "comment"); QtyMgmt.setDeliveryQuantity(qm, deliveryID, set_dt, quantity, 0, "comment"); QtyMgmt.save(qm); } finally { QtyMgmt.destroyAccessData(qm); dt.destroy(); } OConsole.oprint("QM Test End\n"); } }
```

## Provenance

Embedded pages: `QtyMgmt.html`, `QtyMgmt_1.html`
