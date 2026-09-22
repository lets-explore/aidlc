# ProdVolumeMgmt

**Package:** `com.olf.openjvs`  
**Kind:** class  
**Declaration:** `public class ProdVolumeMgmt extends java.lang.Object`

This class contains methods related to Production Volume Management.

## Constructors

### `ProdVolumeMgmt`

```java
public ProdVolumeMgmt()
```

No description documented.

## Methods

### `createQueryData`

```java
public static Table createQueryData() throws OException
```

Instantiates a table for use in querying ProdVolumeMgmt data. The table has the following columns: int election_type from election_type int prod_month int gas_day int pipeline_id int zone_id int location_id string gas_region string gas_controller int upstream_legal from party_table int prod_detail_status from prod_detail_status Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** ProdVolumeMgmt_CreateQueryData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `queryData`

```java
public static Table queryData( Table prod_volume_mgmt_table, Table prod_volume_mgmt_query_table) throws OException
```

Fills the PVM table using the query data in PVM_Query_table Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prod_volume_mgmt_table - table created by createData prod_volume_mgmt_query_table - table created by createQueryData
- prod_volume_mgmt_query_table -

**Throws**
- OException

**AvsFunction:** ProdVolumeMgmt_QueryData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process(PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `createData`

```java
public static Table createData() throws OException
```

Instantiates a table for ProdVolumeMgmt data . The table has the following columns: int prod_detail_id int prod_month int pipeline_id int zone_id int location_id int start_date int end_date int prod_detail_status from prod_detail_status int election_type from election_type int owner from party_table int marketing_rep - TBD int purchase_agreement - TBD double original_volume double new_volume double total_volume double volume_change int volume_uom from idx_unit int update_volume_type from volume_type int user_id ODateTime last_update int version_number string gas_region string gas_controller Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Throws**
- OException

**AvsFunction:** ProdVolumeMgmt_CreateData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `destroyQueryData`

```java
public static void destroyQueryData( Table prod_volume_mgmt_query_table) throws OException
```

Destroys a table used to query ProdVolumeMgmt data Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prod_volume_mgmt_query_table - table created by createData

**Throws**
- OException

**AvsFunction:** ProdVolumeMgmt_DestroyQueryData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `addRow`

```java
public static int addRow( Table prod_volume_mgmt_table, int location_id, int prod_month, int start_date, int end_date, int election_type, int owner_id, int marketing_rep, double new_volume, int update_volume_type, int version_number, java.lang.String comment) throws OException
```

Instantiates a table for ProdVolumeMgmt data Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prod_volume_mgmt_table - table created by createData
- location_id - location in gas_phys_location
- prod_month - start date of production month
- start_date - start date of volume update
- end_date - end date of volume update
- election_type - from ELECTION_TYPE reference table
- owner_id - party of if the equity owner
- marketing_rep -
- new_volume - new quantity at the well
- update_volume_type - volume type of update
- version_number - not used currently, should be 0
- comment - prod_detail_comment - use NULL if you want to leave unchanged, use space (" ") to remove existing comment

**Throws**
- OException - Throws an OException

**AvsFunction:** ProdVolumeMgmt_AddRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `saveRow`

```java
public static int saveRow( Table prod_volume_mgmt_table, int location_id, int prod_month, int start_date, int end_date, int election_type, int owner_id, int marketing_rep, double new_volume, int update_volume_type, int version_number, java.lang.String comment) throws OException
```

If no matching row exists, creates it, if one exists, just updates volume quantity Function applies to versions 82R1+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prod_volume_mgmt_table - table created by createData
- location_id - location in gas_phys_location
- prod_month - start date of production month
- start_date - start date of volume update
- end_date - end date of volume update
- election_type - from ELECTION_TYPE reference table
- owner_id - party of if the equity owner
- marketing_rep -
- new_volume - new quantity at the well
- update_volume_type - volume type of update
- version_number - not used currently, should be 0
- comment - prod_detail_comment - use NULL if you want to leave unchanged, use space (" ") to remove existing comment

**Throws**
- OException - Throws an OException

**AvsFunction:** ProdVolumeMgmt_SaveRow

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); // update the just added row ProdVolumeMgmt.saveRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 120.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `destroyData`

```java
public static void destroyData( Table prod_volume_mgmt_table) throws OException
```

Destroys a table of ProdVolumeMgmt data Function applies to versions 70R6 and 80R2+ GUI: Trading Manager > Blotters > Prod Serv > Prod Volume Mgmt MINIMUM_SYSTEM_VERSION: V82R1

**Parameters**
- prod_volume_mgmt_table - table created by createData

**Throws**
- OException

**AvsFunction:** ProdVolumeMgmt_DestroyData

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

### `process`

```java
public static int process( Table prod_volume_mgmt_table, int prod_volume_mgt_process_action, Table status_table) throws OException
```

Processes PVM_table to the database PREREQUISITES: prod_volume_mgmt_table must be created by ProdVolumeMgmt.createData, and altered using ProdVolumeMgmt.addRow ASSOCIATED_GUI_PROCESS: Production Volume Management MINIMUM_SYSTEM_VERSION: V82R1 SECURITY: standard deal booking and incremental save security objects SPECIFIC_CONTEXT: No specific context, but typically used with the Production Volume Management module.

**Parameters**
- prod_volume_mgmt_table - table created by ProdVolumeMgmt.createData and altered using ProdVolumeMgmt.addRow
- prod_volume_mgt_process_action - desired action, based on PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM
- status_table - Table containing possible error info

**Returns:** OLF_RETURN_CODE.OLF_RETURN_SUCCEED on successful save, OException on failure.

**Throws**
- OException - OException upon unsuccessful save to the database or data validation failure.

**AvsFunction:** ProdVolumeMgmt_Process

**Example:** import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051; // julian date 1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }

## Source examples

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process(PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051;//1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); // update the just added row ProdVolumeMgmt.saveRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 120.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }
```

```java
import com.olf.openjvs.*; import com.olf.openjvs.enums.*; public class SampleScript implements IScript { public void execute(IContainerContext context) throws OException { int location_id = 40001; int pipeline_id = Location.getPipeline(location_id); int zone_id = Location.getZone(location_id); int date = 38051; // julian date 1-jan-05 int owner = 20003; int marketing_rep = 0; Table status_table = Table.tableNew(); Table PVM_table; Table PVM_Query_table; String comment = ""; // book a row to prod_detail table PVM_table = ProdVolumeMgmt.createData(); ProdVolumeMgmt.addRow (PVM_table, location_id, date, date, date, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt(), owner, marketing_rep, 100.0, VOLUME_TYPE.VOLUME_TYPE_DAILY_ELECTION.toInt(), 1, comment); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_IMPORT.toInt(), status_table); status_table.viewTable(); PVM_table.clearRows(); // build query to fill PVM_table PVM_Query_table = ProdVolumeMgmt.createQueryData(); PVM_Query_table.setInt("election_type", 1, ELECTION_TYPE_ENUM.ELECTION_TYPE_MONTHLY.toInt()); PVM_Query_table.setInt("prod_month", 1, date); PVM_Query_table.setInt("gas_day", 1, date); PVM_Query_table.setInt("pipeline_id", 1, pipeline_id); PVM_Query_table.setInt("zone_id", 1, zone_id); PVM_Query_table.setInt("location_id", 1, location_id); PVM_Query_table.setString("gas_region", 1, "NORTH"); PVM_Query_table.setString("gas_controller", 1, "Bobby"); PVM_Query_table.setInt("upstream_legal", 1, owner); PVM_Query_table.setInt("status", 1, PROD_DETAIL_STATUS_ENUM.PROD_DETAIL_STATUS_PENDING.toInt()); ProdVolumeMgmt.queryData(PVM_table, PVM_Query_table); PVM_Query_table.viewTable(); PVM_table.viewTable(); ProdVolumeMgmt.process (PVM_table, PROD_VOLUME_MGMT_PROCESS_ACTION_ENUM.PROD_VOLUME_MGMT_PROCESS_ACTION_POST.toInt(), status_table); status_table.viewTable(); ProdVolumeMgmt.destroyData(PVM_table); ProdVolumeMgmt.destroyQueryData(PVM_Query_table); status_table.destroy(); } }
```

## Provenance

Embedded pages: `ProdVolumeMgmt.html`, `ProdVolumeMgmt_1.html`
