# DealData

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class DealData extends OIntPtr implements java.lang.AutoCloseable`

DealData is used to capture deal level information to be used for cMotion nom creation.

## Constructors

None documented.

## Methods

### `wrapCPtr`

```java
public static DealData wrapCPtr(long cPtr, boolean ownPtr)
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

### `getDealNum`

```java
public int getDealNum() throws OException
```

Returns the deal number of the DealData. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The deal number of the deal data on success. OException on failure

**Throws**
- OException - OException when the deal number cannot be retrived given the DealData.

**AvsFunction:** SCRIPT_DealData_GetDealNum

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `getSide`

```java
public int getSide() throws OException
```

Returns the side of the DealData. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The side of the deal data on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_DealData_GetSide

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `getParcelId`

```java
public int getParcelId() throws OException
```

Returns the parcel id of the DealData. MINIMUM_SYSTEM_VERSION: V14

**Returns:** The parcel of the deal data on success.

**Throws**
- OException

**AvsFunction:** SCRIPT_DealData_GetParcelId

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `getRecDel`

```java
public TRANSPORT_TYPE_ENUM getRecDel() throws OException
```

Returns the receipt or delivery flag of the DealData. MINIMUM_SYSTEM_VERSION: V14

**Returns:** TRANSPORT_TYPE_ENUM of the deal data on success. OException on failure.

**Throws**
- OException - OException when the receipt or delivery flag cannot be retrieved given the DealData or if receipt or delivery flag is uninitialized.

**AvsFunction:** SCRIPT_DealData_GetRecDel

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676 || buyDealData.getRecDel() != TRANSPORT_TYPE_ENUM.RECEIPT) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `createReceiptDealData`

```java
public static DealData createReceiptDealData(int deal_num, int side, int parcel_id) throws OException
```

Creates a receipt deal data to be used for nom creation. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - Deal number of the deal.
- side - Side number of the deal.
- parcel_id - Parcel id of the deal parcel record.

**Returns:** DealData on success. OException on failure..

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided

**AvsFunction:** SCRIPT_DealData_CreateReceiptDealByParcel

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `createReceiptDealData`

```java
public static DealData createReceiptDealData(int deal_num) throws OException
```

Creates a receipt deal data to be used for nom creation. This method should only be used for storage or transit based deals. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - Deal number of the logistic deal.

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateReceiptLogisticDealByDeal

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData sellDealData = DealData.createDeliveryDealData(20001, 1, 146676); DealData storageDealData = DealData.createReceiptDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDealData); DealData.destroy(storageDealData); } }

### `createReceiptDealData`

```java
public static DealData createReceiptDealData(int deal_num, int side) throws OException
```

Creates a receipt deal data to be used for nom creation. This method should only be used for storage or transit based deals. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal
- side - side of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided

**AvsFunction:** SCRIPT_DealData_CreateReceiptLogisticDealByDealSide

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData sellDealData = DealData.createDeliveryDealData(20001, 1, 146676); DealData storageDealData = DealData.createReceiptDealData(20002, 1); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDealData); DealData.destroy(storageDealData); } }

### `createDeliveryDealData`

```java
public static DealData createDeliveryDealData(int deal_num, int side, int parcel_id) throws OException
```

Creates a delivery deal data to be used for nom creation. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal
- side - side number of the deal
- parcel_id - parcel id of the deal parcel record

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateDeliveryDealByParcel

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createReceiptDealData(20002); DealData sellDeal = DealData.createDeliveryDealData(20001, 1, 146676); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDeal); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDeal); DealData.destroy(storageDealData); } }

### `createDeliveryDealData`

```java
public static DealData createDeliveryDealData(int deal_num) throws OException
```

Creates a delivery deal data to be used for nom creation. This method should only be used for storage or transit based deals. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateDeliveryLogisticDealByDeal

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `createDeliveryDealData`

```java
public static DealData createDeliveryDealData(int deal_num, int side) throws OException
```

Creates a delivery deal data to be used for nom creation. This method should only be used for storage or transit based deals. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - Deal number of the deal.
- side - Side number of the deal.

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateDeliveryLogisticDealByDealSide

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002, 1); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

### `createGainDealData`

```java
public static DealData createGainDealData(int deal_num) throws OException
```

Creates a deal data to be used for gain nom creation. ASSOCIATED_GUI_PROCESS: This is the same process in cMotion Workbench Desktop, when users have selected valid deals in Receipt or Delivery blotter and a cargo in the Cargo Blotter to create cMotion gain nominations MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateGainDeal

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }

### `createGainDealData`

```java
public static DealData createGainDealData(int deal_num, int side) throws OException
```

Creates a deal data to be used for gain nom creation. ASSOCIATED_GUI_PROCESS: This is the same process in cMotion Workbench Desktop, when users have selected valid deals in Receipt or Delivery blotter and a cargo in the Cargo Blotter to create cMotion gain nominations MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal
- side - side number of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided.

**AvsFunction:** SCRIPT_DealData_CreateGainDealBySide

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002, 1); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }

### `createLossDealData`

```java
public static DealData createLossDealData(int deal_num) throws OException
```

Creates a deal data to be used for loss nom creation. ASSOCIATED_GUI_PROCESS: This is the same process in cMotion Workbench Desktop, when users have selected valid deals in Receipt or Delivery blotter and a cargo in the Cargo Blotter to create cMotion loss nominations MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided

**AvsFunction:** SCRIPT_DealData_CreateLossDeal

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createLossDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }

### `createLossDealData`

```java
public static DealData createLossDealData(int deal_num, int side) throws OException
```

Creates a deal data to be used for loss nom creation. ASSOCIATED_GUI_PROCESS: This is the same process in cMotion Workbench Desktop, when users have selected valid deals in Receipt or Delivery blotter and a cargo in the Cargo Blotter to create cMotion loss nominations MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_num - deal number of the deal
- side - side number of the deal

**Returns:** DealData on success. OException on failure.

**Throws**
- OException - OException when the system is unable to create the deal data due to the parameters provided

**AvsFunction:** SCRIPT_DealData_CreateLossDealBySide

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createLossDealData(20002, 1); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }

### `destroy`

```java
public static void destroy( DealData deal_data_jvsgiveupownership)
```

Free any native memory of DealData. MINIMUM_SYSTEM_VERSION: V14

**Parameters**
- deal_data_jvsgiveupownership -

**AvsFunction:** SCRIPT_DealData_Destroy

**Example:** package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }

## Source examples

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); if(buyDealData.getDealNum() != 20001 || buyDealData.getSide() != 1 || buyDealData.getParcelId() != 146676 || buyDealData.getRecDel() != TRANSPORT_TYPE_ENUM.RECEIPT) { OConsole.oprint("Deal data was not created correctly"); } DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData sellDealData = DealData.createDeliveryDealData(20001, 1, 146676); DealData storageDealData = DealData.createReceiptDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData sellDealData = DealData.createDeliveryDealData(20001, 1, 146676); DealData storageDealData = DealData.createReceiptDealData(20002, 1); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createReceiptDealData(20002); DealData sellDeal = DealData.createDeliveryDealData(20001, 1, 146676); Nomination nom = bulk.createNonTransitNom(cargoId, storageDealData, sellDeal); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(sellDeal); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData buyDealData = DealData.createReceiptDealData(20001, 1, 146676); DealData storageDealData = DealData.createDeliveryDealData(20002, 1); Nomination nom = bulk.createNonTransitNom(cargoId, buyDealData, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(buyDealData); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createGainDealData(20002, 1); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createLossDealData(20002); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }
```

```java
package test; import com.olf.openjvs.*; import com.olf.openjvs.enums.*; import com.olf.openjvs.Table; public class CreateNom implements IScript { public void execute(IContainerContext context) throws OException { BulkNomManager bulk = BulkNomManager.create(); Table cargoTable = bulk.createNonTransitCargo(TRANSPORT_CLASS_ENUM.TRANSPORT_CLASS_VESSEL); int cargoId = cargoTable.getInt(1, 1); DealData storageDealData = DealData.createLossDealData(20002, 1); Nomination nom = bulk.createNonTransitGainLossNom(cargoId, storageDealData); int manageId = bulk.getManagedIDForNomination(nom); bulk.setField(manageId, NOMF_FIELD.NOMF_BAV_QTY.toInt(), "", "1.0", -1, -1, -1, -1); bulk.save(); BulkNomManager.Destroy(bulk); cargoTable.destroy(); DealData.destroy(storageDealData); } }
```

## Provenance

Embedded pages: `DealData.html`, `DealData_1.html`
