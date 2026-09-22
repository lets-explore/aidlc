# StatBulkNomManager

**Package:** `com.olf.openjvs.scenario_testing.core`  
**Kind:** class  
**Declaration:** `public class StatBulkNomManager extends java.lang.Object`

StatBulkNomManager provides methods for internal Openlink use with the Scenario Test Automation Tool.

## Constructors

### `StatBulkNomManager`

```java
public StatBulkNomManager()
```

No description documented.

## Methods

### `getTranFieldData`

```java
public static TranFieldData getTranFieldData( BulkNomManager bulk, int object_id, int field_id, java.lang.String info_name, int rec_del_indicator, int seq_num_1, int seq_num_2) throws OException
```

Allocates memory for and builds a tranf function data structure for the supplied field. It is the callers responsibility to free the memory referenced by the tranf function data pointer returned by this method. Note: The TranFieldData object returned by this method is for read only use of the underlying core object (e.g., Nomination, Cargo, Transaction, or Parcel). The TranFieldData object returned must not be used for setting fields. The BulkNomManager class must be used when the intention is to set fields. MINIMUM_SYSTEM_VERSION: V23 SPECIFIC_CONTEXT: Intended for internal Openlink use with the Scenario Test Automation Tool. Not recommended for general use.

**Parameters**
- bulk - The instance of a BulkNomManager to be used.
- object_id - The id of the object. for cargo it would be cargo id, for nom it would be delivery id.
- field_id - Identifies the NOMF, CARGOF, TRANF or PARCELF field.
- info_name - For info fields, identifies the info field by name.
- rec_del_indicator - Deal selector: indicates receipt/delivery with values (0/1) respectively. Supply a value of -1 if it does not apply to the object.
- seq_num_1 - Identifies a ticket or intermediate measure seq num. For nomination fields such as 'Net Receipt Qty' supply the seq_num/side as the index into the object. A value of 0 should be supplied if this parameter does not apply.
- seq_num_2 - Seq num of entity such as observed measure, delivery event, fee.

**Returns:** This method returns a valid TranFieldData object on success, or an exception error.

**Throws**
- OException

**AvsFunction:** SCRIPT_STAT_BulkNom_Manager_GetTFDForField

**Example:** package com.customer.sample; import com.olf.openjvs.*; import com.olf.openjvs.scenario_test_bridge.ScenarioTestXF; import com.olf.openjvs.scenario_testing.core.StatBulkNomManager; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { boolean loadCargoOnly = true; int cargoId = 20434; BulkNomManager bulk = null; TranFieldData cargoTFD = null; try { bulk = BulkNomManager.create(); bulk.loadCargo(loadCargoOnly, cargoId); cargoTFD = StatBulkNomManager.getTranFieldData(bulk, cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME.toInt(), null, -1, 0, -1); OConsole.oprint("The Cargo short name is '" + ScenarioTestXF.getStringValueOrNA(cargoTFD) + "'\n"); } finally { if (cargoTFD != null) cargoTFD.destroy(); if (bulk != null) bulk.dispose(); } } }

## Source examples

```java
package com.customer.sample; import com.olf.openjvs.*; import com.olf.openjvs.scenario_test_bridge.ScenarioTestXF; import com.olf.openjvs.scenario_testing.core.StatBulkNomManager; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { boolean loadCargoOnly = true; int cargoId = 20434; BulkNomManager bulk = null; TranFieldData cargoTFD = null; try { bulk = BulkNomManager.create(); bulk.loadCargo(loadCargoOnly, cargoId); cargoTFD = StatBulkNomManager.getTranFieldData(bulk, cargoId, CARGOF_FIELD.CARGOF_CARGO_SHORT_NAME.toInt(), null, -1, 0, -1); OConsole.oprint("The Cargo short name is '" + ScenarioTestXF.getStringValueOrNA(cargoTFD) + "'\n"); } finally { if (cargoTFD != null) cargoTFD.destroy(); if (bulk != null) bulk.dispose(); } } }
```

## Provenance

Embedded pages: `StatBulkNomManager.html`, `StatBulkNomManager_1.html`
