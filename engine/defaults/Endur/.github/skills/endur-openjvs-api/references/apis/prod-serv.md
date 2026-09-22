# ProdServ

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ProdServ extends java.lang.Object`

This class provides functionality for dealing with producer services

## Constructors

### `ProdServ`

```java
public ProdServ()
```

No description documented.

## Methods

### `setLocationVolumeAdjustment`

```java
public static int setLocationVolumeAdjustment(int location_id, int owner_id, java.lang.String equity_adjustment_name, int start_date, int end_date, double amount, Table status_table) throws OException
```

Added additional API function to work in conjunction with addRow API function. This new function must be linked to the addRow , since the location_volume_adj rows are linked to the prod_detail table through a unique id. Ensure that all fields in the location_volume_adj are accessible/updatable from the new function. Also, ensure that all fields in the prod_detail table are accessible/updatable from the addRow function. Applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt > Location Volume Adj

**Parameters**
- location_id - int , location
- owner_id - int , upstream legal entity
- equity_adjustment_name - string *, equity instrument for this adjustment
- start_date - int , date range for the adjustment
- end_date - int , date range for the adjustment
- amount - double , value of the adjustment (quanity or percent), as dfined by the equity instrument
- status_table - Table , pointer to table to hold return value and errors

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED if successful

**Throws**
- OException

**AvsFunction:** PRODSERV_SetLocationVolumeAdjustment

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, owner_id, start_date, end_date; double value; String equity_adjustment_name; Table status_table; location_id = 40092; owner_id = 20036; start_date = 38722; //1/7/6 end_date = start_date + 10; //1/7/16 equity_adjustment_name = "comm-ex"; status_table = Table.tableNew("status"); value = 100.2; ProdServ.setLocationVolumeAdjustment(location_id, owner_id, equity_adjustment_name, start_date, end_date, value, status_table); status_table.viewTable(); status_table.destroy(); } }

### `psWellheadImportTableCreate`

```java
public static Table psWellheadImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellheads into the system, creating the column names and types that are expected by the system when importing Wellhead data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellheads.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadImportTableCreate(); row = table.addRow(); table.setString("wellhead_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); retval = ProdServ.psWellheadImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadStatusImportTableCreate`

```java
public static Table psWellheadStatusImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Status records into the system, creating the column names and types that are expected by the system when importing Wellhead Status data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by a script to import Wellhead Status data.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadStatusImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt = ODateTime.dtNew(); table = ProdServ.psWellheadStatusImportTableCreate(); dt = ODateTime.strToDateTime("25-oct-2007 12:00am"); row = table.addRow(); table.setString("wellhead_id_name", row, "TESTWELL-PGAS"); table.setString("status_id_name", row, "Active"); table.setDateTime("effective_date", row, dt); retval = ProdServ.psWellheadStatusImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadCtpImportTableCreate`

```java
public static Table psWellheadCtpImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead CTPs into the system, creating the column names and types that are expected by the system when importing Wellhead CTP data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellhead CTPs.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadCtpImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadCtpImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "Permian"); table.setString("location_id_name", row, "ANG"); table.setDouble("wellhead_ctp_pct", row, .20); retval = ProdServ.psWellheadCtpImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeImportTableCreate`

```java
public static Table psWellheadVolumeImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Volumes into the system, creating the column names and types that are expected by the system when importing Wellhead Volume data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellheads.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("accepted_energy_amt", row, 10000.0); retval = ProdServ.psWellheadVolumeImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeAdjImportTableCreate`

```java
public static Table psWellheadVolumeAdjImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Volume Adjustments into the system, creating the column names and types that are expected by the system when importing Wellhead Volume Adjustment data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellhead Volume Adjustments.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeAdjImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psWellheadVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psCtpVolumeAdjImportTableCreate`

```java
public static Table psCtpVolumeAdjImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsCtpVolumeAdjImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psCtpVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("location_id_name", row, "MyLocationName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psCtpVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadComponentImportTableCreate`

```java
public static Table psWellheadComponentImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Components into the system, creating the column names and types that are expected by the system when importing Wellhead Component data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellheads Components.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadComponentImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadComponentImportTableCreate(); row = table.addRow(); table.setString("component_id_name", row, "Wet Gas"); table.setString("component_source_id_name", row, "wellhead"); table.setDouble("component_value", row, 10000.0); retval = ProdServ.psWellheadComponentImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadReservesImportTableCreate`

```java
public static Table psWellheadReservesImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Reserve data into the system, creating the column names and types that are expected by the system when importing Wellhead Reserve data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellhead Reserves.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadReservesImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadReservesImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("reserve_value", row, 1000.0); table.setString("reserve_uom_name", row, "MMBTU"); retval = ProdServ.psWellheadReservesImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementImportTableCreate`

```java
public static Table psWellheadEntitlementImportTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services Wellhead Entitlements into the system, creating the column names and types that are expected by the system when importing Wellhead Enetitlement data. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to import Wellhead Entitlements.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setDouble("gri_percent", row, .40); retval = ProdServ.psWellheadEntitlementImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psOwnerImbalanceImportTableCreate`

```java
public static Table psOwnerImbalanceImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsOwnerImbalanceImportTable_Create

### `psQualityHeaderImportTableCreate`

```java
public static Table psQualityHeaderImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityHeaderImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psQualityHeaderImportTableCreate(); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); row = table.addRow(); table.setString("ref_source_name", row, "wellhead"); table.setString("ref_id_name", row, "BAKER 1-6"); table.setString("sample_source_name", row, "wellhead"); table.setString("sample_id_name", row, "BAKER 1-6"); retval = ProdServ.psQualityHeaderImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psQualityDetailImportTableCreate`

```java
public static Table psQualityDetailImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityDetailImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psQualityDetailImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Methane"); table.setDouble("est_percent", row, .123); table.setDouble("actual_percent", row, .234); table.setDouble("est_value", row, 123.0); table.setDouble("actual_value", row, 234.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Propane"); table.setDouble("est_percent", row, .246); table.setDouble("actual_percent", row, .243); table.setDouble("est_value", row, 155.0); table.setDouble("actual_value", row, 166.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); retval = ProdServ.psQualityDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadImportTableImport`

```java
public static int psWellheadImportTableImport( Table ps_wellhead_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadImportTableCreate(); row = table.addRow(); table.setString("wellhead_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); retval = ProdServ.psWellheadImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadImportTableImport`

```java
public static int psWellheadImportTableImport( Table ps_wellhead_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadImportTableCreate for importing Producer Services Wellhead data into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_import_table - Table , table created by psWellheadImportTableCreate , filled in by script for use with import.
- ext_system_name - string , (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadImportTableCreate(); row = table.addRow(); table.setString("wellhead_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); retval = ProdServ.psWellheadImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadStatusImportTableImport`

```java
public static int psWellheadStatusImportTableImport( Table ps_wellhead_status_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_status_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadStatusImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt = ODateTime.dtNew(); table = ProdServ.psWellheadStatusImportTableCreate(); dt = ODateTime.strToDateTime("25-oct-2007 12:00am"); row = table.addRow(); table.setString("wellhead_id_name", row, "TESTWELL-PGAS"); table.setString("status_id_name", row, "Active"); table.setDateTime("effective_date", row, dt); retval = ProdServ.psWellheadStatusImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadStatusImportTableImport`

```java
public static int psWellheadStatusImportTableImport( Table ps_wellhead_status_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadStatusImportTableCreate for importing Producer Services Wellhead Status data into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_status_import_table - table created by psWellheadStatusImportTableCreate , filled in by script for use with import.
- ext_system_name - (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadStatusImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt = ODateTime.dtNew(); table = ProdServ.psWellheadStatusImportTableCreate(); dt = ODateTime.strToDateTime("25-oct-2007 12:00am"); row = table.addRow(); table.setString("wellhead_id_name", row, "TESTWELL-PGAS"); table.setString("status_id_name", row, "Active"); table.setDateTime("effective_date", row, dt); retval = ProdServ.psWellheadStatusImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadCtpImportTableImport`

```java
public static int psWellheadCtpImportTableImport( Table ps_wellhead_ctp_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_ctp_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadCtpImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadCtpImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "Permian"); table.setString("location_id_name", row, "ANG"); table.setDouble("wellhead_ctp_pct", row, .20); retval = ProdServ.psWellheadCtpImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadCtpImportTableImport`

```java
public static int psWellheadCtpImportTableImport( Table ps_wellhead_ctp_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_ctp_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadCtpImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadCtpImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "Permian"); table.setString("location_id_name", row, "ANG"); table.setDouble("wellhead_ctp_pct", row, .20); retval = ProdServ.psWellheadCtpImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeImportTableImport`

```java
public static int psWellheadVolumeImportTableImport( Table ps_wellhead_volume_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_volume_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("accepted_energy_amt", row, 10000.0); retval = ProdServ.psWellheadVolumeImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeImportTableImport`

```java
public static int psWellheadVolumeImportTableImport( Table ps_wellhead_volume_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadVolumeImportTableCreate for importing Producer Services Wellhead Volumes into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_volume_import_table - Table , table created by psWellheadVolumeImportTableCreate , filled in by script for use with import.
- ext_system_name - string , (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("accepted_energy_amt", row, 10000.0); retval = ProdServ.psWellheadVolumeImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeAdjImportTableImport`

```java
public static int psWellheadVolumeAdjImportTableImport( Table ps_wellhead_volume_adj_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_volume_adj_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeAdjImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psWellheadVolumeAdjImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadVolumeAdjImportTableImport`

```java
public static int psWellheadVolumeAdjImportTableImport( Table ps_wellhead_volume_adj_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadVolumeAdjImportTableCreate for importing Producer Services Wellhead Volume Adjustments into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_volume_adj_import_table - Table , table created by psWellheadVolumeAdjImportTableCreate , filled in by script for use with import.
- ext_system_name - string , (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadVolumeAdjImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psWellheadVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psCtpVolumeAdjImportTableImport`

```java
public static int psCtpVolumeAdjImportTableImport( Table ps_wellhead_volume_adj_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_volume_adj_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsCtpVolumeAdjImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psCtpVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("location_id_name", row, "MyLocationName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psCtpVolumeAdjImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psCtpVolumeAdjImportTableImport`

```java
public static int psCtpVolumeAdjImportTableImport( Table ps_wellhead_volume_adj_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_volume_adj_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsCtpVolumeAdjImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psCtpVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("location_id_name", row, "MyLocationName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psCtpVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadComponentImportTableImport`

```java
public static int psWellheadComponentImportTableImport( Table ps_wellhead_component_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_component_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadComponentImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadComponentImportTableCreate(); row = table.addRow(); table.setString("component_id_name", row, "Wet Gas"); table.setString("component_source_id_name", row, "wellhead"); table.setDouble("component_value", row, 10000.0); retval = ProdServ.psWellheadComponentImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadComponentImportTableImport`

```java
public static int psWellheadComponentImportTableImport( Table ps_wellhead_component_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadComponentImportTableCreate for importing Producer Services Wellhead Components into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_component_import_table - Table , table created by psWellheadComponentImportTableCreate , filled in by script for use with import.
- ext_system_name - string , (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadComponentImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadComponentImportTableCreate(); row = table.addRow(); table.setString("component_id_name", row, "Wet Gas"); table.setString("component_source_id_name", row, "wellhead"); table.setDouble("component_value", row, 10000.0); retval = ProdServ.psWellheadComponentImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadReservesImportTableImport`

```java
public static int psWellheadReservesImportTableImport( Table ps_wellhead_reserves_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_reserves_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadReservesImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadReservesImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("reserve_value", row, 1000.0); table.setString("reserve_uom_name", row, "MMBTU"); retval = ProdServ.psWellheadReservesImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadReservesImportTableImport`

```java
public static int psWellheadReservesImportTableImport( Table ps_wellhead_reserves_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadReservesImportTableCreate for importing Producer Services Wellhead Reserve data into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_reserves_import_table - table created by psWellheadEntitlementImportTableCreate , filled in by script for use with import.
- ext_system_name - (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadReservesImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadReservesImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("reserve_value", row, 1000.0); table.setString("reserve_uom_name", row, "MMBTU"); retval = ProdServ.psWellheadReservesImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementImportTableImport`

```java
public static int psWellheadEntitlementImportTableImport( Table ps_wellhead_entitlement_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_entitlement_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setDouble("gri_percent", row, .40); retval = ProdServ.psWellheadEntitlementImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementImportTableImport`

```java
public static int psWellheadEntitlementImportTableImport( Table ps_wellhead_entitlement_import_table, java.lang.String ext_system_name) throws OException
```

Imports table created with psWellheadVolumeImportTableCreate for importing Producer Services Wellhead Entitlements into the system. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- ps_wellhead_entitlement_import_table - Table , table created by psWellheadEntitlementImportTableCreate , filled in by script for use with import.
- ext_system_name - string , (optional) specifies which external system wellhead names should be checked against before determining that a new record should be created.

**Returns:** If table was imported successfully, then OLF_RETURN_CODE.OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setDouble("gri_percent", row, .40); retval = ProdServ.psWellheadEntitlementImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psOwnerImbalanceImportTableImport`

```java
public static int psOwnerImbalanceImportTableImport( Table ps_owner_imbalance_import_table) throws OException
```

No description documented.

**Parameters**
- ps_owner_imbalance_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsOwnerImbalanceImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psOwnerImbalanceImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("wellhead_id_name", row, "BAKER 1-6"); table.setString("owner_id_name", row, "EL PASO - LE"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setDateTime("actual_date", row, dtDate); table.setDouble("actual_volume", row, 12300); table.setString("volume_uom_name", row, "MCF"); table.setDouble("actual_energy", row, 13400); table.setString("energy_uom_name", row, "MMBTU"); retval = ProdServ.psOwnerImbalanceImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psOwnerImbalanceImportTableImport`

```java
public static int psOwnerImbalanceImportTableImport( Table ps_owner_imbalance_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_owner_imbalance_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsOwnerImbalanceImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psOwnerImbalanceImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("wellhead_id_name", row, "BAKER 1-6"); table.setString("owner_id_name", row, "EL PASO - LE"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setDateTime("actual_date", row, dtDate); table.setDouble("actual_volume", row, 12300); table.setString("volume_uom_name", row, "MCF"); table.setDouble("actual_energy", row, 13400); table.setString("energy_uom_name", row, "MMBTU"); retval = ProdServ.psOwnerImbalanceImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psQualityHeaderImportTableImport`

```java
public static int psQualityHeaderImportTableImport( Table ps_quality_header_import_table) throws OException
```

No description documented.

**Parameters**
- ps_quality_header_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityHeaderImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psQualityHeaderImportTableCreate(); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); row = table.addRow(); table.setString("ref_source_name", row, "wellhead"); table.setString("ref_id_name", row, "BAKER 1-6"); table.setString("sample_source_name", row, "wellhead"); table.setString("sample_id_name", row, "BAKER 1-6"); retval = ProdServ.psQualityHeaderImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psQualityHeaderImportTableImport`

```java
public static int psQualityHeaderImportTableImport( Table ps_quality_header_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_quality_header_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityHeaderImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psQualityHeaderImportTableCreate(); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); row = table.addRow(); table.setString("ref_source_name", row, "wellhead"); table.setString("ref_id_name", row, "BAKER 1-6"); table.setString("sample_source_name", row, "wellhead"); table.setString("sample_id_name", row, "BAKER 1-6"); retval = ProdServ.psQualityHeaderImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psQualityDetailImportTableImport`

```java
public static int psQualityDetailImportTableImport( Table ps_quality_detail_import_table) throws OException
```

No description documented.

**Parameters**
- ps_quality_detail_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityDetailImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psQualityDetailImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Methane"); table.setDouble("est_percent", row, .123); table.setDouble("actual_percent", row, .234); table.setDouble("est_value", row, 123.0); table.setDouble("actual_value", row, 234.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Propane"); table.setDouble("est_percent", row, .246); table.setDouble("actual_percent", row, .243); table.setDouble("est_value", row, 155.0); table.setDouble("actual_value", row, 166.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); retval = ProdServ.psQualityDetailImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psQualityDetailImportTableImport`

```java
public static int psQualityDetailImportTableImport( Table ps_quality_detail_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_quality_detail_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsQualityDetailImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psQualityDetailImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Methane"); table.setDouble("est_percent", row, .123); table.setDouble("actual_percent", row, .234); table.setDouble("est_value", row, 123.0); table.setDouble("actual_value", row, 234.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Propane"); table.setDouble("est_percent", row, .246); table.setDouble("actual_percent", row, .243); table.setDouble("est_value", row, 155.0); table.setDouble("actual_value", row, 166.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); retval = ProdServ.psQualityDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableCreate`

```java
public static Table productionMatrixQueryTableCreate() throws OException
```

Creates a table suitable for use when querying for records to be updated for the Producer Services Production Matrix and Production Setup table. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Returns:** Returns a table that can be filled in by script to load Producer Services Production Matrix and Production Setup data.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableSetProdMonth`

```java
public static int productionMatrixQueryTableSetProdMonth( Table query_table, int prod_month_date) throws OException
```

Sets the Prod Month in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate . int prod_month_date
- prod_month_date -

**Returns:** Returns TRUE if prod_month_date was successfully added to query_table, FALSE if not able to add prod_month_date.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_SetProdMonth

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableAddWellheadId`

```java
public static int productionMatrixQueryTableAddWellheadId( Table query_table, int wellhead_id) throws OException
```

Adds an additional Wellhead in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate .
- wellhead_id - int , one of zero or more wellheads to query production_matrix data for.

**Returns:** Returns TRUE if wellhead_id was successfully added to query_table, FALSE if not able to add wellhead_id.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_AddWellheadId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableAddOwnerId`

```java
public static int productionMatrixQueryTableAddOwnerId( Table query_table, int owner_id) throws OException
```

Adds an additional Owner in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate .
- owner_id - int , one of zero or more owners to query production_matrix data for.

**Returns:** Returns TRUE if owner_id was successfully added to query_table, FALSE if not able to add owner_id.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_AddOwnerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableAddSellerId`

```java
public static int productionMatrixQueryTableAddSellerId( Table query_table, int seller_id) throws OException
```

Adds an additional Seller in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate .
- seller_id - int , one of zero or more sellers to query production_matrix data for.

**Returns:** Returns TRUE if seller_id was successfully added to query_table, FALSE if not able to add seller_id.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_AddSellerId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableAddFieldId`

```java
public static int productionMatrixQueryTableAddFieldId( Table query_table, int field_id) throws OException
```

Adds an additional Field in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate .
- field_id - int , one of zero or more fields to query production_matrix data for.

**Returns:** Returns TRUE if field_id was successfully added to query_table, FALSE if not able to add field_id.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_AddFieldId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixQueryTableSetExtSystemId`

```java
public static int productionMatrixQueryTableSetExtSystemId( Table query_table, int ext_system_id) throws OException
```

Sets the External System ID in the table created with productionMatrixQueryTableCreate . Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- query_table - Table , table created by productionMatrixQueryTableCreate .
- ext_system_id - int , external system id to query production_matrix data for.

**Returns:** Table query_table - table created by productionMatrixQueryTableCreate . int ext_system_id - external system id to query production_matrix data for.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_QueryTable_SetExtSystemId

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixProdMatrixTableLoadMatrixAndSetup`

```java
public static int productionMatrixProdMatrixTableLoadMatrixAndSetup( Table prod_matrix_table, Table prod_setup_table, Table query_table) throws OException
```

Performs the actual loading of the Producer Services Production Matrix and Production Setup Tables. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- prod_matrix_table - Table , table that had tableNew () called on it, this will hold the loaded production matrix data.
- prod_setup_table - Table , table that had tableNew () called on it, this will hold the loaded production setup data.
- query_table - Table , table created by productionMatrixQueryTableCreate , and filled by PRODSERV_ProductionMatrix_QueryTable_Set... or PRODSERV_ProductionMatrix_QueryTable_Add... Functions

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if tables are loaded successfully, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_ProdMatrixTable_LoadMatrixAndSetup

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixProdMatrixTableSave`

```java
public static int productionMatrixProdMatrixTableSave( Table prod_matrix_table, int prod_month_date) throws OException
```

Saves the updated data in the provided production matrix table. Note that all records are saved, whether they are modified or not, so only truly modified records should exist in this table when this function is called. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- prod_matrix_table - Table , production patrix table loaded with productionMatrixProdMatrixTableLoadMatrixAndSetup
- prod_month_date - int , julian date of production month that records should be saved for.

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if tables are loaded successfully, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_ProdMatrixTable_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixProdSetupTableSave`

```java
public static int productionMatrixProdSetupTableSave( Table prod_matrix_table, Table prod_setup_table, int prod_month_date) throws OException
```

Saves the updated data in the provided production setup table. Note that all records are saved, whether they are modified or not, so only truly modified records should exist in this table when this function is called. Security: Requires Producer Services License GUI: Trading Manager | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import

**Parameters**
- prod_matrix_table - Table , production matrix table loaded with productionMatrixProdMatrixTableLoadMatrixAndSetup
- prod_setup_table - Table , production setup table loaded with productionMatrixProdMatrixTableLoadMatrixAndSetup
- prod_month_date - int , julian date of production month that records should be saved for.

**Returns:** Returns: Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if tables are loaded successfully, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_ProdSetupTable_Save

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `productionMatrixProdSetupTableAutoLink`

```java
public static int productionMatrixProdSetupTableAutoLink( Table prod_matrix_table, Table prod_setup_table, int prod_month_date) throws OException
```

For each CTP in the setup table, finds an appropriate purchase template, tlink template, and sales template, and sets the corresponding fields in prod_setup_table. GUI: AutoLink button on the Production Setup screen

**Parameters**
- prod_matrix_table - Table , production matrix table loaded with productionMatrixProdMatrixTableLoadMatrixAndSetup
- prod_setup_table - Table , production setup table loaded with productionMatrixProdMatrixTableLoadMatrixAndSetup
- prod_month_date - int , julian date of production month that records should be saved for

**Returns:** Returns OLF_RETURN_CODE.OLF_RETURN_SUCCEED if tables are loaded successfully, otherwise OLF_RETURN_CODE.OLF_RETURN_APP_FAILURE is returned

**Throws**
- OException

**AvsFunction:** PRODSERV_ProductionMatrix_ProdSetupTable_AutoLink

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // set the purchase, tlink, and sales templates on the prod_setup_table retval = ProdServ.productionMatrixProdSetupTableAutoLink (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadOperatorImportTableCreate`

```java
public static Table psWellheadOperatorImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadOperatorImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadOperatorImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("operator_id_name", row, "Test #1 LE"); retval = ProdServ.psWellheadOperatorImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadProductImportTableCreate`

```java
public static Table psWellheadProductImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadProductImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadProductImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("idx_group_id_name", row, "Natural Gas"); retval = ProdServ.psWellheadProductImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadOperatorImportTableImport`

```java
public static int psWellheadOperatorImportTableImport( Table ps_wellhead_operator_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_operator_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadOperatorImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadOperatorImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("operator_id_name", row, "Test #1 LE"); retval = ProdServ.psWellheadOperatorImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadOperatorImportTableImport`

```java
public static int psWellheadOperatorImportTableImport( Table ps_wellhead_operator_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_operator_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadOperatorImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadOperatorImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("operator_id_name", row, "Test #1 LE"); retval = ProdServ.psWellheadOperatorImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadProductImportTableImport`

```java
public static int psWellheadProductImportTableImport( Table ps_wellhead_product_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_product_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadProductImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadProductImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("idx_group_id_name", row, "Natural Gas"); retval = ProdServ.psWellheadProductImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadProductImportTableImport`

```java
public static int psWellheadProductImportTableImport( Table ps_wellhead_product_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_product_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadProductImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadProductImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("idx_group_id_name", row, "Natural Gas"); retval = ProdServ.psWellheadProductImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadTableValidation`

```java
public static int psWellheadTableValidation( Table error_table) throws OException
```

No description documented.

**Parameters**
- error_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadTable_Validation

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table error_table; int retval; error_table = Table.tableNew(); retval = ProdServ.psWellheadTableValidation(error_table); error_table.viewTable(); error_table.destroy(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementDetailImportTableCreate`

```java
public static Table psWellheadEntitlementDetailImportTableCreate() throws OException
```

No description documented.

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementDetailImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementDetailImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "STX"); table.setString("location_id_name", row, "Storage South Texas"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setString("idx_subgroup_id_name", row, "Natural Gas"); table.setString("seller_id", row, "OLF-LE"); table.setDouble("split_percent", row, 0.20); // 20% retval = ProdServ.psWellheadEntitlementDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementDetailImportTableImport`

```java
public static int psWellheadEntitlementDetailImportTableImport( Table ps_wellhead_entitlement_detail_import_table) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_entitlement_detail_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementDetailImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementDetailImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "STX"); table.setString("location_id_name", row, "Storage South Texas"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setString("idx_subgroup_id_name", row, "Natural Gas"); table.setString("seller_id", row, "OLF-LE"); table.setDouble("split_percent", row, 0.20); // 20% retval = ProdServ.psWellheadEntitlementDetailImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `psWellheadEntitlementDetailImportTableImport`

```java
public static int psWellheadEntitlementDetailImportTableImport( Table ps_wellhead_entitlement_detail_import_table, java.lang.String ext_system_name) throws OException
```

No description documented.

**Parameters**
- ps_wellhead_entitlement_detail_import_table -
- ext_system_name -

**Throws**
- OException

**AvsFunction:** PRODSERV_PsWellheadEntitlementDetailImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementDetailImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "STX"); table.setString("location_id_name", row, "Storage South Texas"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setString("idx_subgroup_id_name", row, "Natural Gas"); table.setString("seller_id", row, "OLF-LE"); table.setDouble("split_percent", row, 0.20); // 20% retval = ProdServ.psWellheadEntitlementDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `plantStatementImportTableCreate`

```java
public static Table plantStatementImportTableCreate() throws OException
```

Creates a table which can be used to import Plant Statement Adjustment data into the system.

**Throws**
- OException

**AvsFunction:** PRODSERV_PlantStatementImportTable_Create

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, adj_table; int row; table = ProdServ.plantStatementImportTableCreate(); adj_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("adjustment_table", row, adj_table); } }

### `plantStatementImportTableImport`

```java
public static int plantStatementImportTableImport( Table plant_statement_import_table) throws OException
```

Imports table created using PRODSERV_PlantStatementImportTable_Create function for importing Plant Statement data into the system.

**Parameters**
- plant_statement_import_table -

**Throws**
- OException

**AvsFunction:** PRODSERV_PlantStatementImportTable_Import

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, comp_table; int row; table = ProdServ.plantStatementImportTableCreate(); comp_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("component_table", row, comp_table); ProdServ.plantStatementImportTableImport(table); } }

### `plantStatementComponentImportTableCreate`

```java
public static Table plantStatementComponentImportTableCreate() throws OException
```

Create Component table for importing.

**Throws**
- OException

**AvsFunction:** PRODSERV_PlantStatementComponentImportTable_Create

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, comp_table; int row; table = ProdServ.plantStatementImportTableCreate(); comp_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("component_table", row, comp_table); } }

### `plantStatementAdjustmentImportTableCreate`

```java
public static Table plantStatementAdjustmentImportTableCreate() throws OException
```

Create Adjustment table for importing.

**Throws**
- OException

**AvsFunction:** PRODSERV_PlantStatementAdjustmentImportTable_Create

**Example:** import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, adj_table; int row; table = ProdServ.plantStatementImportTableCreate(); adj_table = ProdServ.plantStatementAdjustmentImportTableCreate(); row = table.addRow(); table.setTable("adjustment_table", row, adj_table); } }

### `calcRepWellVolume`

```java
public static int calcRepWellVolume(int prod_month, int gas_day, int election_type, int idx_group, int save_ent, int save_volume) throws OException
```

Calculate Representative Wellhead Volume and save results to Producer Service Wellhead Entitlement and Volume tables MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- prod_month - int, Julian date of the first day of the production month
- gas_day - int, Julian date of gas day
- election_type - int, volume type
- idx_group - int, product type
- save_ent - int, save wellhead entitlement records after calculation if save_ent = 1, no save if save_ent = 0
- save_volume - int, save wellhead volume records after calculation if save_volume = 1, no save if save_volume = 0

**Returns:** Calculation was performed successfully, then OLF_RETURN_SUCCEED is returned, otherwise OLF_RETURN_APP_FAILURE is returned.

**Throws**
- OException

**AvsFunction:** PRODSERV_CalcRepWellVolume

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ProdServ.calcRepWellVolume(39446, 39446, 1, 1, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `ctpPipelineAllocationImportTableImport`

```java
public static int ctpPipelineAllocationImportTableImport( Table import_table) throws OException
```

Imports data from a table into the ctp pipeline allocation table. This function is not intended to import from other databases. Location IDs, Seller IDs, and ins_type must match the database where the function is called. Import_table (an empty table can be created using ctpPipelineAllocationImportTableCreate()) contains all the data that will be imported, any rows that fail to be imported will be discarded. Location IDs, Seller IDs and ins_type must be valid ids on the current database, not from other another database. PREREQUISITES: Import_table must have the proper column names and type. ctpPipelineAllocationImportTableCreate() provides an empty table with the columns to be used for this function. ASSOCIATED_GUI_PROCESS: Producer Services --> CTP Pipeline Allocation MINIMUM_SYSTEM_VERSION: V91R2

**Parameters**
- import_table - Imports data from a table into the ctp pipeline allocation table.

**Returns:** OLF_RETURN_SUCCEED if partial or complete import is done and OLF_RETURN_APP_FAILURE if no rows were saved

**Throws**
- OException - throws OException if import fails.

**AvsFunction:** PRODSERV_CtpPipelineAllocationImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { @Override public void execute(IContainerContext context) throws OException { com.olf.openjvs.Table table = ProdServ.ctpPipelineAllocationImportTableCreate(); int row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); int retval = ProdServ.ctpPipelineAllocationImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ System.out.println("successful!!!"); } else { System.out.println("Failed!!!"); } table.destroy(); } } }

### `ctpPipelineAllocationImportTableCreate`

```java
public static Table ctpPipelineAllocationImportTableCreate() throws OException
```

Creates a table with the column values needed for importing to the ctp pipeline allocation function. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Return the table with the column : "location_id" INT "seller_id" INT "ins_type" INT "volume_type" INT "btu_factor" DOUBLE "quantity" DOUBLE "uom" INT "alloc_date" DATE_TIME

**Throws**
- OException

**AvsFunction:** PRODSERV_CtpPipelineAllocationImportTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { @Override public void execute(IContainerContext context) throws OException { com.olf.openjvs.Table table = ProdServ.ctpPipelineAllocationImportTableCreate(); int row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); int retval = ProdServ.ctpPipelineAllocationImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ System.out.println("successful!!!"); } else { System.out.println("Failed!!!"); } table.destroy(); } } }

### `nglVolumeSumTableCreate`

```java
public static Table nglVolumeSumTableCreate() throws OException
```

Creates a table suitable for use when importing Producer Services NGL Volume Sum records into the system, creating the column names and types that are expected by the system when importing NGL Volume Sum data using the function PRODSERV_NglVolumeSumImportTable_Import ASSOCIATED_GUI_PROCESS: Trading Manager menu | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: This function is only useful if the user has a NGL Midstream license. Otherwise the imported data will not be used by the system.

**Returns:** Returns a table that can be filled in by script to import NGL Volume Sum records. The columns are: prod_month - DATE_TIME - required party_agreement_id - int - ignored party_agreement_id_name - string - required, formatted to PARTY_AGREEMENT_TABLE pa_ngl_kopt_id - int - ignored pa_ngl_kopt_id_name - string - required, formatted to PARTY_AGREEMENT_NGL_KOPT_TABLE volume_sum - double - required user_id - int - ignored user_id_name - string - ignored last_update - DATE_TIME - ignored

**Throws**
- OException

**AvsFunction:** PRODSERV_NglVolumeSumTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt_prod_month; table = ProdServ.nglVolumeSumTableCreate(); dt_prod_month = ODateTime.dtNew(); row = table.addRow(); table.setDateTime("prod_month", row, dt_prod_month); table.setString("party_agreement_id_name", row, "C&O YSCLOSKEY - DEDICATED"); table.setString("pa_ngl_kopt_id_name", row, "C&O YSCLOSKEY"); table.setDouble("volume_sum", row, 21000.0); retval = ProdServ.nglVolumeSumImportTableImport(table); dt_prod_month.destroy(); table.destroy(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `nglVolumeSumImportTableImport`

```java
public static int nglVolumeSumImportTableImport( Table ngl_volume_sum_import_table) throws OException
```

Imports Producer Services NGL Volume Sum records into the system using a table created with the function PRODSERV_NglVolumeSumTable_Create. ASSOCIATED_GUI_PROCESS: Trading Manager menu | Blotters | Prod Services | Prod Wellhead Mgmt | File | Import MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: This function is only useful if the user has an NGL Midstream license. Otherwise the imported data will not be used by the system.

**Parameters**
- ngl_volume_sum_import_table - This table must be created by the function NglVolumeSumTable_Create. The columns are: prod_month - DATE_TIME - required party_agreement_id - int - ignored party_agreement_id_name - string - required, formatted to PARTY_AGREEMENT_TABLE pa_ngl_kopt_id - int - ignored pa_ngl_kopt_id_name - string - required, formatted to PARTY_AGREEMENT_NGL_KOPT_TABLE volume_sum - double - required user_id - int - ignored user_id_name - string - ignored last_update - DATE_TIME - ignored

**Returns:** Returns an int that contains the database or application return code after importing the NGL Volume Sum data. This will contain the value OLF_RETURN_SUCCEED on success or OLF_RETURN_APP_FAILURE if there is an error where, typically, one of the names provided is not found in the system. Lastly, if there is a database error, then the error code returned from the database is returned from this function. In all cases, the error info should be inspected for the reason why the error occurred.

**Throws**
- OException

**AvsFunction:** PRODSERV_NglVolumeSumImportTable_Import

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt_prod_month; table = ProdServ.nglVolumeSumTableCreate(); dt_prod_month = ODateTime.dtNew(); row = table.addRow(); table.setDateTime("prod_month", row, dt_prod_month); table.setString("party_agreement_id_name", row, "C&O YSCLOSKEY - DEDICATED"); table.setString("pa_ngl_kopt_id_name", row, "C&O YSCLOSKEY"); table.setDouble("volume_sum", row, 21000.0); retval = ProdServ.nglVolumeSumImportTableImport(table); dt_prod_month.destroy(); table.destroy(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }

### `unwindErrorTableCreate`

```java
public static Table unwindErrorTableCreate() throws OException
```

Adds the appropriate columns to the provided location_id_table and error_table to be used by the unwindTableCommit function. MINIMUM_SYSTEM_VERSION: V91R2

**Returns:** Returns a pointer to error table

**Throws**
- OException - This method throws an OException

**AvsFunction:** PRODSERV_UnwindErrorTable_Create

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id, row; Table location_id_table, error_table = Util.NULL_TABLE; source_id = 1; location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try { if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_PROD_SERV.toInt()){ error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_MPVE.toInt()){ error_table = ProcessingModel.unwindErrorTableCreate(); ProcessingModel.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e){ error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); } }

### `unwindCommit`

```java
public static int unwindCommit( Table location_id_table, Table error_table, int prod_month, java.lang.String comment) throws OException
```

Performs an unwind process on Deals and Nominations that were booked with the Source ID PROD_SERV and associated with the list of CTPs provided in the location_id_table. PREREQUISITES: UnwindTable_Create should have run successfully, as that function creates the table columns used by this function. MINIMUM_SYSTEM_VERSION: V91R2 SECURITY: The Producer Services license and the security object 52066, "Producer Services Unwind" are both required.

**Parameters**
- location_id_table - This table must contain an integer column called "location_id" as created by unwindTableCreate which must hold the set of CTP id numbers that will be used to unwind Deals and Nominations.
- error_table - This table must contain the columns added by the unwindTableCreate function. If any errors are encountered in the unwind process, they are logged in this table.
- prod_month - This should be the first day of the production month for which the unwind process should be performed.
- comment - This string will be used as the unwind comment and will be stored in the ps_unwind_history database table. This string cannot be blank.

**Returns:** OLF_RETURN_SUCCEED/OLF_RETURN_APP_FAILURE

**Throws**
- OException - Throws an Oexception

**AvsFunction:** PRODSERV_Unwind_Commit

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id, row; Table location_id_table, error_table = Util.NULL_TABLE; source_id = 1; location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try { if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_PROD_SERV.toInt()){ error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_MPVE.toInt()){ error_table = ProcessingModel.unwindErrorTableCreate(); ProcessingModel.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e){ error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id, owner_id, start_date, end_date; double value; String equity_adjustment_name; Table status_table; location_id = 40092; owner_id = 20036; start_date = 38722; //1/7/6 end_date = start_date + 10; //1/7/16 equity_adjustment_name = "comm-ex"; status_table = Table.tableNew("status"); value = 100.2; ProdServ.setLocationVolumeAdjustment(location_id, owner_id, equity_adjustment_name, start_date, end_date, value, status_table); status_table.viewTable(); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadImportTableCreate(); row = table.addRow(); table.setString("wellhead_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); retval = ProdServ.psWellheadImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt = ODateTime.dtNew(); table = ProdServ.psWellheadStatusImportTableCreate(); dt = ODateTime.strToDateTime("25-oct-2007 12:00am"); row = table.addRow(); table.setString("wellhead_id_name", row, "TESTWELL-PGAS"); table.setString("status_id_name", row, "Active"); table.setDateTime("effective_date", row, dt); retval = ProdServ.psWellheadStatusImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadCtpImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "Permian"); table.setString("location_id_name", row, "ANG"); table.setDouble("wellhead_ctp_pct", row, .20); retval = ProdServ.psWellheadCtpImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("accepted_energy_amt", row, 10000.0); retval = ProdServ.psWellheadVolumeImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psWellheadVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psCtpVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("location_id_name", row, "MyLocationName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psCtpVolumeAdjImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadComponentImportTableCreate(); row = table.addRow(); table.setString("component_id_name", row, "Wet Gas"); table.setString("component_source_id_name", row, "wellhead"); table.setDouble("component_value", row, 10000.0); retval = ProdServ.psWellheadComponentImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadReservesImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("reserve_value", row, 1000.0); table.setString("reserve_uom_name", row, "MMBTU"); retval = ProdServ.psWellheadReservesImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setDouble("gri_percent", row, .40); retval = ProdServ.psWellheadEntitlementImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psQualityHeaderImportTableCreate(); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); row = table.addRow(); table.setString("ref_source_name", row, "wellhead"); table.setString("ref_id_name", row, "BAKER 1-6"); table.setString("sample_source_name", row, "wellhead"); table.setString("sample_id_name", row, "BAKER 1-6"); retval = ProdServ.psQualityHeaderImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psQualityDetailImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Methane"); table.setDouble("est_percent", row, .123); table.setDouble("actual_percent", row, .234); table.setDouble("est_value", row, 123.0); table.setDouble("actual_value", row, 234.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Propane"); table.setDouble("est_percent", row, .246); table.setDouble("actual_percent", row, .243); table.setDouble("est_value", row, 155.0); table.setDouble("actual_value", row, 166.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); retval = ProdServ.psQualityDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadImportTableCreate(); row = table.addRow(); table.setString("wellhead_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); retval = ProdServ.psWellheadImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt = ODateTime.dtNew(); table = ProdServ.psWellheadStatusImportTableCreate(); dt = ODateTime.strToDateTime("25-oct-2007 12:00am"); row = table.addRow(); table.setString("wellhead_id_name", row, "TESTWELL-PGAS"); table.setString("status_id_name", row, "Active"); table.setDateTime("effective_date", row, dt); retval = ProdServ.psWellheadStatusImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadCtpImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("idx_group_name", row, "Natural Gas"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "Permian"); table.setString("location_id_name", row, "ANG"); table.setDouble("wellhead_ctp_pct", row, .20); retval = ProdServ.psWellheadCtpImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("accepted_energy_amt", row, 10000.0); retval = ProdServ.psWellheadVolumeImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psWellheadVolumeAdjImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psCtpVolumeAdjImportTableCreate(); row = table.addRow(); table.setString("location_id_name", row, "MyLocationName"); table.setString("seller_id_name", row, "OLF-LE"); table.setDouble("adjustment_value", row, 500.0); retval = ProdServ.psCtpVolumeAdjImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadComponentImportTableCreate(); row = table.addRow(); table.setString("component_id_name", row, "Wet Gas"); table.setString("component_source_id_name", row, "wellhead"); table.setDouble("component_value", row, 10000.0); retval = ProdServ.psWellheadComponentImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadReservesImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setDouble("reserve_value", row, 1000.0); table.setString("reserve_uom_name", row, "MMBTU"); retval = ProdServ.psWellheadReservesImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setDouble("gri_percent", row, .40); retval = ProdServ.psWellheadEntitlementImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psOwnerImbalanceImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("wellhead_id_name", row, "BAKER 1-6"); table.setString("owner_id_name", row, "EL PASO - LE"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setDateTime("actual_date", row, dtDate); table.setDouble("actual_volume", row, 12300); table.setString("volume_uom_name", row, "MCF"); table.setDouble("actual_energy", row, 13400); table.setString("energy_uom_name", row, "MMBTU"); retval = ProdServ.psOwnerImbalanceImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psOwnerImbalanceImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("wellhead_id_name", row, "BAKER 1-6"); table.setString("owner_id_name", row, "EL PASO - LE"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setDateTime("actual_date", row, dtDate); table.setDouble("actual_volume", row, 12300); table.setString("volume_uom_name", row, "MCF"); table.setDouble("actual_energy", row, 13400); table.setString("energy_uom_name", row, "MMBTU"); retval = ProdServ.psOwnerImbalanceImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psQualityHeaderImportTableCreate(); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); row = table.addRow(); table.setString("ref_source_name", row, "wellhead"); table.setString("ref_id_name", row, "BAKER 1-6"); table.setString("sample_source_name", row, "wellhead"); table.setString("sample_id_name", row, "BAKER 1-6"); retval = ProdServ.psQualityHeaderImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dtDate; table = ProdServ.psQualityDetailImportTableCreate(); dtDate = ODateTime.dtNew(); dtDate = ODateTime.strToDateTime("10/01/2006 00:00:01am"); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Methane"); table.setDouble("est_percent", row, .123); table.setDouble("actual_percent", row, .234); table.setDouble("est_value", row, 123.0); table.setDouble("actual_value", row, 234.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); row = table.addRow(); table.setString("ref_source_name", row, "pipeline"); table.setString("ref_id_source_name", row, "ANR"); table.setString("ref_id_name", row, "Maryville"); table.setString("sample_source_name", row, "pipeline"); table.setString("sample_id_source_name", row, "ANR"); table.setString("sample_id_name", row, "Middletown"); table.setString("component_id_name", row, "Propane"); table.setDouble("est_percent", row, .246); table.setDouble("actual_percent", row, .243); table.setDouble("est_value", row, 155.0); table.setDouble("actual_value", row, 166.0); table.setString("value_uom_name", row, "MMBTU"); table.setDateTime("effective_date", row, dtDate); table.setDateTime("sample_date", row, dtDate); retval = ProdServ.psQualityDetailImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ retval = ProdServ.productionMatrixProdSetupTableSave (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table query_table, prod_matrix_table, prod_setup_table; int prod_month_date, wellhead_id, owner_id, seller_id, field_id, ext_system_id, retval; query_table = ProdServ.productionMatrixQueryTableCreate(); prod_month_date = 0; wellhead_id = 0; owner_id = 0; seller_id = 0; field_id = 0; ext_system_id = 0; // get data for query_table ProdServ.productionMatrixQueryTableSetProdMonth(query_table, prod_month_date); ProdServ.productionMatrixQueryTableAddWellheadId(query_table, wellhead_id); ProdServ.productionMatrixQueryTableAddOwnerId(query_table, owner_id); ProdServ.productionMatrixQueryTableAddSellerId(query_table, seller_id); ProdServ.productionMatrixQueryTableAddFieldId(query_table, field_id); ProdServ.productionMatrixQueryTableSetExtSystemId(query_table, ext_system_id); prod_matrix_table = Table.tableNew("prod_matrix_table"); prod_setup_table = Table.tableNew("prod_setup_table"); retval = ProdServ.productionMatrixProdMatrixTableLoadMatrixAndSetup (prod_matrix_table, prod_setup_table, query_table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // make updates to prod_matrix_table and prod_setup_table retval = ProdServ.productionMatrixProdMatrixTableSave (prod_matrix_table, prod_month_date); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ // set the purchase, tlink, and sales templates on the prod_setup_table retval = ProdServ.productionMatrixProdSetupTableAutoLink (prod_matrix_table, prod_setup_table, prod_month_date); } } if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadOperatorImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("operator_id_name", row, "Test #1 LE"); retval = ProdServ.psWellheadOperatorImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadProductImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("idx_group_id_name", row, "Natural Gas"); retval = ProdServ.psWellheadProductImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadOperatorImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("operator_id_name", row, "Test #1 LE"); retval = ProdServ.psWellheadOperatorImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadProductImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "TEST WELL #1"); table.setString("idx_group_id_name", row, "Natural Gas"); retval = ProdServ.psWellheadProductImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table error_table; int retval; error_table = Table.tableNew(); retval = ProdServ.psWellheadTableValidation(error_table); error_table.viewTable(); error_table.destroy(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementDetailImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "STX"); table.setString("location_id_name", row, "Storage South Texas"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setString("idx_subgroup_id_name", row, "Natural Gas"); table.setString("seller_id", row, "OLF-LE"); table.setDouble("split_percent", row, 0.20); // 20% retval = ProdServ.psWellheadEntitlementDetailImportTableImport(table, "PGAS"); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; table = ProdServ.psWellheadEntitlementDetailImportTableCreate(); row = table.addRow(); table.setString("wellhead_id_name", row, "MyWellheadName"); table.setString("owner_id_name", row, "OLF-LE"); table.setString("pipeline_id_name", row, "NGPL"); table.setString("zone_id_name", row, "STX"); table.setString("location_id_name", row, "Storage South Texas"); table.setString("idx_group_id_name", row, "Natural Gas"); table.setString("idx_subgroup_id_name", row, "Natural Gas"); table.setString("seller_id", row, "OLF-LE"); table.setDouble("split_percent", row, 0.20); // 20% retval = ProdServ.psWellheadEntitlementDetailImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, adj_table; int row; table = ProdServ.plantStatementImportTableCreate(); adj_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("adjustment_table", row, adj_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, comp_table; int row; table = ProdServ.plantStatementImportTableCreate(); comp_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("component_table", row, comp_table); ProdServ.plantStatementImportTableImport(table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, comp_table; int row; table = ProdServ.plantStatementImportTableCreate(); comp_table = ProdServ.plantStatementComponentImportTableCreate(); row = table.addRow(); table.setTable("component_table", row, comp_table); } }
```

```java
import com.olf.openjvs.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table, adj_table; int row; table = ProdServ.plantStatementImportTableCreate(); adj_table = ProdServ.plantStatementAdjustmentImportTableCreate(); row = table.addRow(); table.setTable("adjustment_table", row, adj_table); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int retval; retval = ProdServ.calcRepWellVolume(39446, 39446, 1, 1, 0, 0); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class Example implements IScript { @Override public void execute(IContainerContext context) throws OException { com.olf.openjvs.Table table = ProdServ.ctpPipelineAllocationImportTableCreate(); int row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); row = table.addRow(); table.setInt("location_id", row, 13); table.setInt("seller_id", row, 156); table.setInt("ins_type", row, 13); table.setInt("volume_type", row, 156); table.setDouble("btu_factor", row, 1.201); table.setDouble("quantity", row, 10.0); table.setInt("uom", row, 14); table.setDateTimeByParts("alloc_date", row, 39812, 0); int retval = ProdServ.ctpPipelineAllocationImportTableImport(table); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ System.out.println("successful!!!"); } else { System.out.println("Failed!!!"); } table.destroy(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { Table table; int row, retval; ODateTime dt_prod_month; table = ProdServ.nglVolumeSumTableCreate(); dt_prod_month = ODateTime.dtNew(); row = table.addRow(); table.setDateTime("prod_month", row, dt_prod_month); table.setString("party_agreement_id_name", row, "C&O YSCLOSKEY - DEDICATED"); table.setString("pa_ngl_kopt_id_name", row, "C&O YSCLOSKEY"); table.setDouble("volume_sum", row, 21000.0); retval = ProdServ.nglVolumeSumImportTableImport(table); dt_prod_month.destroy(); table.destroy(); if (retval == OLF_RETURN_CODE.OLF_RETURN_SUCCEED.toInt()){ Util.exitSucceed(); } else { Util.exitFail(); } } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int source_id, row; Table location_id_table, error_table = Util.NULL_TABLE; source_id = 1; location_id_table = Table.tableNew("location_id_table"); location_id_table.addCol("location_id", COL_TYPE_ENUM.COL_INT); row = location_id_table.addRow(); location_id_table.setInt("location_id", row, 12345); try { if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_PROD_SERV.toInt()){ error_table = ProdServ.unwindErrorTableCreate(); ProdServ.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } else if (source_id == SCHED_SOURCE_ID_TYPE.SCHED_SOURCE_ID_MPVE.toInt()){ error_table = ProcessingModel.unwindErrorTableCreate(); ProcessingModel.unwindCommit(location_id_table, error_table, 0, "put unwind comment here"); } } catch(Exception e){ error_table.viewTable(); e.printStackTrace(); } location_id_table.destroy(); } }
```

## Provenance

Embedded pages: `ProdServ.html`, `ProdServ_1.html`
